package main

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"
)

func TestParallelDeviceCommands(t *testing.T) {
	targets := []target{
		{Transport: usb, ID: t.TempDir()},
		{Transport: bt, ID: t.TempDir()},
	}
	arrived := make(chan target, len(targets))
	release := make(chan struct{})
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	for _, device := range targets {
		listener, err := listenDaemon(device)
		if err != nil {
			t.Fatal(err)
		}
		server := &http.Server{Handler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			var q request
			if err := json.NewDecoder(r.Body).Decode(&q); err != nil || q.Command != "stream" {
				http.Error(w, "invalid stream command", http.StatusBadRequest)
				return
			}
			arrived <- device
			select {
			case <-release:
				_ = json.NewEncoder(w).Encode(response{Target: device, Status: audioStatus{State: done}})
			case <-r.Context().Done():
			}
		})}
		go func() {
			if err := server.Serve(listener); !errors.Is(err, http.ErrServerClosed) {
				t.Error(err)
			}
		}()
		t.Cleanup(func() { _ = server.Close() })
	}
	finished := make(chan []deviceResult, 1)
	go func() { finished <- eachDevice(ctx, targets, request{Command: "stream"}) }()
	for range targets {
		select {
		case <-arrived:
		case <-ctx.Done():
			t.Fatal("both device commands must arrive before either device finishes")
		}
	}
	close(release)
	for i, r := range <-finished {
		if r.err != nil || r.reply.Target != targets[i] || r.reply.Status.State != done {
			t.Fatalf("device %d: %+v", i, r)
		}
	}
}

func TestFlashingUsesPackagedImages(t *testing.T) {
	if runtime.GOOS == "windows" {
		t.Skip("uses shell stubs for flashing tools")
	}
	source := filepath.Join("..", "web", "dist")
	if _, err := os.Stat(filepath.Join(source, "firmware-version.json")); errors.Is(err, os.ErrNotExist) {
		t.Skip("build firmware to test the packaged images")
	} else if err != nil {
		t.Fatal(err)
	}
	temp := t.TempDir()
	calls := filepath.Join(temp, "flash-log")
	t.Setenv("MICBRIDGE_QA_FLASH_LOG", calls)
	t.Setenv("PATH", temp+string(os.PathListSeparator)+os.Getenv("PATH"))
	stub := `#!/bin/sh
printf '%s %s\n' "${0##*/}" "$*" >> "$MICBRIDGE_QA_FLASH_LOG"
case "$*" in
  *"--port fixture-esp32 "*flash-id*) printf 'Chip type: ESP32-D0WD-V3\nDetected flash size: 4MB\n' ;;
  *"--port fixture-sticks3 "*flash-id*) printf 'ESP32-S3-PICO-1 (LGA56)\nEmbedded PSRAM 8MB\nDetected flash size: 8MB\n' ;;
  *"--port fixture-s31 "*flash-id*) printf 'Chip type: ESP32-S31 (revision v0.0)\nDetected flash size: 16MB\n' ;;
  *flash-id*) printf 'Embedded PSRAM 8MB\nDetected flash size: 16MB\n' ;;
esac
`
	for _, name := range []string{"esptool", "picotool"} {
		if err := os.WriteFile(filepath.Join(temp, name), []byte(stub), 0700); err != nil {
			t.Fatal(err)
		}
	}
	for _, args := range [][]string{
		{"esp32", "--port", "fixture-esp32"},
		{"esp32s3", "--port", "fixture-port", "--manual-boot"},
		{"esp32s31", "--port", "fixture-s31"},
		{"sticks3", "--port", "fixture-sticks3"},
		{"pico", "--boot-serial", "fixture-board"},
	} {
		cmd := flashCommand()
		cmd.SetOut(io.Discard)
		cmd.SetErr(io.Discard)
		cmd.SetArgs(append(args, "--source", source, "--erase-flash"))
		if err := cmd.Execute(); err != nil {
			t.Fatal(err)
		}
	}
	wrongBoard := flashCommand()
	wrongBoard.SetOut(io.Discard)
	wrongBoard.SetErr(io.Discard)
	wrongBoard.SetArgs([]string{"sticks3", "--port", "fixture-port", "--source", source})
	if err := wrongBoard.Execute(); err == nil || !strings.Contains(err.Error(), "expected a sticks3 board") {
		t.Fatalf("expected StickS3 to reject the 16 MB board, got %v", err)
	}
	wrongS31 := flashCommand()
	wrongS31.SetOut(io.Discard)
	wrongS31.SetErr(io.Discard)
	wrongS31.SetArgs([]string{"esp32s31", "--port", "fixture-port", "--source", source})
	if err := wrongS31.Execute(); err == nil || !strings.Contains(err.Error(), "expected an esp32s31 board") {
		t.Fatalf("expected ESP32-S31 to reject an ESP32-S3 board, got %v", err)
	}
	wrongESP32 := flashCommand()
	wrongESP32.SetOut(io.Discard)
	wrongESP32.SetErr(io.Discard)
	wrongESP32.SetArgs([]string{"esp32", "--port", "fixture-port", "--source", source})
	if err := wrongESP32.Execute(); err == nil || !strings.Contains(err.Error(), "expected an esp32 board with 4 MB flash") {
		t.Fatalf("expected classic ESP32 to reject a 16 MB board, got %v", err)
	}
	data, err := os.ReadFile(calls)
	if err != nil {
		t.Fatal(err)
	}
	commands := string(data)
	for _, want := range []string{"esptool --chip esp32s3 --port fixture-port --before no-reset --after no-reset flash-id",
		"esptool --chip esp32 --port fixture-esp32 --before default-reset --after hard-reset --baud 460800 write-flash --flash-size 4MB --flash-mode dio --flash-freq 40m --erase-all 0x1000",
		"write-flash --flash-size 16MB --flash-mode dio --flash-freq 80m --erase-all",
		"esptool --chip esp32s31 --port fixture-s31 --before default-reset --after no-reset flash-id",
		"esptool --chip esp32s31 --port fixture-s31 --before default-reset --after hard-reset --baud 460800 write-flash --flash-size 16MB --flash-mode dio --flash-freq 80m --erase-all 0x2000",
		"esptool --chip esp32s3 --port fixture-sticks3 --before usb-reset --after no-reset flash-id",
		"--port fixture-sticks3 --before usb-reset --after watchdog-reset --baud 115200 write-flash --flash-size 8MB --flash-mode dio --flash-freq 80m --erase-all",
		"picotool erase --all --vid 0x2e8a --pid 0x0003 --ser fixture-board",
		".uf2 -v -x --vid 0x2e8a --pid 0x0003 --ser fixture-board"} {
		if !strings.Contains(commands, want) {
			t.Fatalf("expected %q in %s", want, commands)
		}
	}
	if strings.Count(commands, "write-flash") != 4 {
		t.Fatalf("unexpected serial writes after rejecting the wrong board: %s", commands)
	}
}
