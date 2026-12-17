package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"
	"sync/atomic"
	"testing"
	"time"
)

type hidTestDevice struct {
	link
	value      []byte
	actions    []byte
	writeError error
}

func (l *hidTestDevice) readHID(buf []byte) (int, error) {
	copy(buf, l.value)
	return len(l.value), nil
}
func (l *hidTestDevice) writeHID(action byte) error {
	l.actions = append(l.actions, action)
	return l.writeError
}

func TestHIDHostStateAndControl(t *testing.T) {
	l := &hidTestDevice{value: []byte{1, 1, 0, 3, 0x3a, 0x30, 1, 0x40}}
	d := &daemon{link: l, streamActive: true}
	s, err := d.controlHID("status")
	if err != nil || !s.Ready || s.Ring || s.Mute || s.VID != 0x303a || s.PID != 0x4001 {
		t.Fatalf("status=%+v err=%v", s, err)
	}
	if _, err := d.controlHID("answer"); err == nil || len(l.actions) != 0 {
		t.Fatal("answer must require Ring")
	}
	s, err = d.controlHID("mute")
	if err != nil || s.Mute || len(l.actions) != 1 || l.actions[0] != 1 {
		t.Fatalf("host must confirm mute: %+v %v", s, err)
	}
	l.value[2] = 5
	s, err = d.controlHID("answer")
	if err != nil || !s.Ring || !s.Mute || s.OffHook || l.actions[1] != 2 {
		t.Fatalf("answer=%+v err=%v", s, err)
	}
	l.value[2] = 6
	s, err = d.controlHID("status")
	if err != nil || s.Ring || !s.OffHook || !s.Mute {
		t.Fatalf("in call=%+v err=%v", s, err)
	}
	if _, err := d.controlHID("reject"); err == nil {
		t.Fatal("reject must require incoming call")
	}
	l.value[2] = 1
	if _, err := d.controlHID("reject"); err != nil || l.actions[2] != 3 {
		t.Fatal("reject action was not sent", err)
	}
	l.writeError = errors.New("HID transfer failed")
	if _, err := d.controlHID("mute"); !errors.Is(err, l.writeError) {
		t.Fatal("write error was lost", err)
	}
	l.value[1] = 0
	if _, err := d.controlHID("mute"); err == nil {
		t.Fatal("unplugged USB HID must block actions")
	}
	l.value = nil
	if _, err := d.controlHID("status"); !errors.Is(err, errHIDUnsupported) {
		t.Fatal(err)
	}
	d.link = nil
	if _, err := d.controlHID("status"); !errors.Is(err, errNoConnection) {
		t.Fatal(err)
	}
}

func TestHIDRejectsMalformedState(t *testing.T) {
	for _, value := range [][]byte{{}, {1}, {2, 1, 0, 3, 0, 0, 0, 0}, {1, 4, 0, 3, 0, 0, 0, 0},
		{1, 1, 8, 3, 0, 0, 0, 0}, {1, 1, 0, 2, 0, 0, 0, 0}} {
		if _, err := decodeHID(value); err == nil {
			t.Fatalf("accepted invalid HID status %v", value)
		}
	}
}

func TestHIDCommandValidatesBeforeConnecting(t *testing.T) {
	for _, args := range [][]string{{"hangup"}, {"mute", "--watch"}, {"answer", "extra"}} {
		id := ""
		cmd := hidCommand(&id)
		cmd.SetOut(io.Discard)
		cmd.SetErr(io.Discard)
		cmd.SetArgs(args)
		if err := cmd.Execute(); err == nil {
			t.Fatalf("accepted invalid HID command %v", args)
		}
	}
}

func TestHIDWatchPrintsInitialStateAndChanges(t *testing.T) {
	for _, asJSON := range []bool{false, true} {
		name := "text"
		if asJSON {
			name = "json"
		}
		t.Run(name, func(t *testing.T) {
			device := target{Transport: usb, ID: t.TempDir()}
			lock, err := lockDaemon(device)
			if err != nil {
				t.Fatal(err)
			}
			t.Cleanup(func() {
				if err := lock.Close(); err != nil {
					t.Error(err)
				}
				if err := os.Remove(lock.Name()); err != nil {
					t.Error(err)
				}
			})
			dir := filepath.Dir(lock.Name())
			deviceFile := filepath.Join(dir, daemonKey(device)+".device")
			if err := saveJSON(deviceFile, device); err != nil {
				t.Fatal(err)
			}
			t.Cleanup(func() {
				if err := os.Remove(deviceFile); err != nil {
					t.Error(err)
				}
			})
			listener, err := listenDaemon(device)
			if err != nil {
				t.Fatal(err)
			}
			initial := hidStatus{Ready: true, ReportID: 3, VID: 0x303a, PID: 0x4001}
			muted := initial
			muted.Mute, muted.LEDs = true, 4
			states := []hidStatus{initial, initial, muted, muted, initial}
			var polls atomic.Int32
			server := &http.Server{Handler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				var q request
				if err := json.NewDecoder(r.Body).Decode(&q); err != nil || q.Command != "hid" || q.HIDAction != "status" || q.ID != device.ID {
					t.Error("invalid HID watch request", q, err)
					http.Error(w, "invalid request", http.StatusBadRequest)
					return
				}
				index := int(polls.Add(1) - 1)
				reply := response{Error: "watch finished"}
				if index < len(states) {
					reply = response{HID: &states[index]}
				}
				if err := json.NewEncoder(w).Encode(reply); err != nil {
					t.Error(err)
				}
			})}
			go func() {
				if err := server.Serve(listener); !errors.Is(err, http.ErrServerClosed) {
					t.Error(err)
				}
			}()
			t.Cleanup(func() {
				if err := server.Close(); err != nil {
					t.Error(err)
				}
			})
			var output bytes.Buffer
			cmd := hidCommand(&device.ID)
			cmd.SilenceUsage = true
			cmd.SetOut(&output)
			cmd.SetErr(io.Discard)
			args := []string{"--watch"}
			if asJSON {
				args = append(args, "--json")
			}
			cmd.SetArgs(args)
			ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
			defer cancel()
			if err := cmd.ExecuteContext(ctx); err == nil || err.Error() != "watch finished" {
				t.Fatal("watch did not propagate the daemon error", err)
			}
			lines := strings.Split(strings.TrimSpace(output.String()), "\n")
			if len(lines) != 3 || lines[0] != lines[2] {
				t.Fatalf("expected initial, muted, and initial again; got %q", output.String())
			}
			for i, expected := range []hidStatus{initial, muted, initial} {
				if asJSON {
					var got hidStatus
					if err := json.Unmarshal([]byte(lines[i]), &got); err != nil || got != expected {
						t.Fatalf("state %d: %+v, error: %v", i, got, err)
					}
				} else if !strings.Contains(lines[i], "mute="+strconv.FormatBool(expected.Mute)+" ") {
					t.Fatalf("state %d: %q", i, lines[i])
				}
			}
		})
	}
}
