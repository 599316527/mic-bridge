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
	config     []byte
}

func (l *hidTestDevice) readHID(buf []byte) (int, error) {
	copy(buf, l.value)
	return len(l.value), nil
}
func (l *hidTestDevice) writeHID(action byte) error {
	l.actions = append(l.actions, action)
	return l.writeError
}
func (l *hidTestDevice) readHIDConfig(buf []byte) (int, error) {
	copy(buf, l.config)
	return len(l.config), nil
}
func (l *hidTestDevice) writeHIDConfig(data []byte) error {
	if l.writeError != nil {
		return l.writeError
	}
	if len(data) == 0 || (len(data) == 1 && data[0] == 0) {
		def, _ := defaultHIDConfig().encode()
		l.config = def
		return nil
	}
	l.config = append([]byte(nil), data...)
	return nil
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
	if _, err := d.controlHID("reject"); err != nil || l.actions[2] != 3 {
		t.Fatal("reject (Drop) must be allowed during an active call", err)
	}
	if _, err := d.controlHID("on-hook"); err != nil || l.actions[3] != 9 {
		t.Fatal("on-hook action (opcode 9) was not sent", err)
	}
	l.value[2] = 0
	if _, err := d.controlHID("reject"); err == nil {
		t.Fatal("reject must require an incoming or active call")
	}
	if _, err := d.controlHID("on-hook"); err != nil || l.actions[4] != 9 {
		t.Fatal("on-hook must delegate hook_active check to firmware", err)
	}
	l.value[2] = 1
	if _, err := d.controlHID("reject"); err != nil || l.actions[5] != 3 {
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
		{1, 1, 8, 3, 0, 0, 0, 0}} {
		if _, err := decodeHID(value); err == nil {
			t.Fatalf("accepted invalid HID status %v", value)
		}
	}
	if s, err := decodeHID([]byte{1, 1, 0, 0, 0x3a, 0x30, 1, 0x40}); err != nil || s.ReportID != 0 {
		t.Fatalf("unnumbered report ID should be accepted: %+v %v", s, err)
	}
}

func TestHIDCommandValidatesBeforeConnecting(t *testing.T) {
	for _, args := range [][]string{{"bogus"}, {"mute", "--watch"}, {"answer", "extra"},
		{"config", "set"}, {"config", "set", "--preset", "unknown"}} {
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

func TestHIDConfigParseEncodeDescriptorAndRoundTrip(t *testing.T) {
	def := defaultHIDConfig()
	desc := def.buildDescriptor()
	wantDefault := []byte{
		0x05, 0x0b, 0x09, 0x01, 0xa1, 0x01, 0x85, 0x03,
		0x15, 0x00, 0x25, 0x01, 0x75, 0x01, 0x95, 0x01,
		0x09, 0x20, 0x81, 0x02, 0x09, 0x2f, 0x81, 0x06,
		0x09, 0x26, 0x81, 0x02, 0x95, 0x05, 0x81, 0x01,
		0x05, 0x08, 0x09, 0x18, 0x09, 0x17, 0x09, 0x09,
		0x95, 0x03, 0x91, 0x02, 0x95, 0x05, 0x91, 0x01, 0xc0,
	}
	if !bytes.Equal(desc, wantDefault) {
		t.Fatalf("default descriptor mismatch:\ngot:  %x\nwant: %x", desc, wantDefault)
	}

	customJSON := `{
		"collection": ["0xFF00", "0x01"],
		"map": {
			"PhoneMute": ["0xFF00", "0x03", "rel"],
			"HookSwitch": {"page": "0xFF00", "usage": "0x02", "mode": "abs"},
			"Drop": [65280, 4],
			"ProgrammableButton": ["0x0B", "0x07"],
			"Button1": ["0x09", "0x01"],
			"Ring": ["0xFF00", "0x11"],
			"OffHook": ["0xFF00", "0x12"],
			"Mute": ["0xFF00", "0x13"]
		},
		"input": {
			"3": ["PhoneMute", null, "Drop", "HookSwitch", "ProgrammableButton", "Button1"]
		},
		"output": {
			"3": ["Ring", "OffHook", "Mute"]
		}
	}`
	cfg, err := parseHIDConfigJSON([]byte(customJSON))
	if err != nil {
		t.Fatalf("parse custom JSON: %v", err)
	}
	enc, err := cfg.encode()
	if err != nil {
		t.Fatalf("encode custom config: %v", err)
	}
	dec, err := decodeHIDConfig(enc)
	if err != nil {
		t.Fatalf("decode custom config: %v", err)
	}
	if !dec.hasSemantic(hidSemHangup) || !dec.hasSemantic(hidSemButton1) || dec.isDefault() {
		t.Fatalf("decoded custom config missing semantics: %+v", dec)
	}
	rejson, err := json.Marshal(dec.toJSONObject())
	if err != nil {
		t.Fatalf("marshal JSON round-trip: %v", err)
	}
	reparsed, err := parseHIDConfigJSON(rejson)
	if err != nil {
		t.Fatalf("reparse JSON round-trip: %v (%s)", err, string(rejson))
	}
	reenc, err := reparsed.encode()
	if err != nil || !bytes.Equal(enc, reenc) {
		t.Fatalf("JSON round-trip binary mismatch: err=%v", err)
	}

	// Verify all built-in presets encode/decode and JSON round-trip cleanly.
	for _, name := range presetHIDNames() {
		p, ok := presetHIDConfig(name)
		if !ok {
			t.Fatalf("missing preset %s", name)
		}
		raw, err := p.encode()
		if err != nil {
			t.Fatalf("preset %s encode: %v", name, err)
		}
		decoded, err := decodeHIDConfig(raw)
		if err != nil {
			t.Fatalf("preset %s decode: %v", name, err)
		}
		pj, err := json.Marshal(decoded.toJSONObject())
		if err != nil {
			t.Fatalf("preset %s marshal JSON: %v", name, err)
		}
		reparsed, err := parseHIDConfigJSON(pj)
		if err != nil {
			t.Fatalf("preset %s reparse JSON: %v (%s)", name, err, string(pj))
		}
		reencoded, err := reparsed.encode()
		if err != nil || !bytes.Equal(raw, reencoded) {
			t.Fatalf("preset %s JSON round-trip mismatch: err=%v", name, err)
		}
	}

	splitOut, _ := presetHIDConfig("split-output")
	var outReportIDs []byte
	for _, rep := range splitOut.Reports {
		if rep.Direction == hidDirOutput {
			outReportIDs = append(outReportIDs, rep.ReportID)
		}
	}
	if !bytes.Equal(outReportIDs, []byte{4, 5, 6}) {
		t.Fatalf("split-output expected 3 separate output report IDs [4 5 6], got %v", outReportIDs)
	}

	// Invalid configs must fail.
	for _, bad := range []string{
		`{"input": {"0": ["PhoneMute"], "3": ["Drop"]}}`,
		`{"input": {"3": ["unknownUsage"]}}`,
		`{"input": {"3": ["PhoneMute", "Phone Mute"]}}`,
		`{"input": {"3": ["Ring"]}}`,
	} {
		if _, err := parseHIDConfigJSON([]byte(bad)); err == nil {
			t.Fatalf("accepted invalid config %s", bad)
		}
	}

	// Daemon get/set/reset over BT transport.
	defBytes, _ := def.encode()
	dev := &hidTestDevice{value: []byte{1, 1, 0, 3, 0x3a, 0x30, 1, 0x40}, config: defBytes}
	d := &daemon{target: target{Transport: bt}, link: dev}
	got, err := d.getHIDConfig()
	if err != nil || !bytes.Equal(got, defBytes) {
		t.Fatalf("getHIDConfig: %v", err)
	}
	vendorCfg, _ := presetHIDConfig("vendor")
	vendorBytes, _ := vendorCfg.encode()
	saved, err := d.setHIDConfig(context.Background(), vendorBytes)
	if err != nil || !bytes.Equal(saved, vendorBytes) {
		t.Fatalf("setHIDConfig vendor: %v", err)
	}
	resetOut, err := d.setHIDConfig(context.Background(), nil)
	if err != nil || !bytes.Equal(resetOut, defBytes) {
		t.Fatalf("setHIDConfig reset: %v", err)
	}
	if _, err := d.controlHID("hangup"); err != nil || dev.actions[0] != 4 {
		t.Fatalf("hangup action failed: %v %v", err, dev.actions)
	}
	if _, err := d.controlHID("button1"); err != nil || dev.actions[1] != 5 {
		t.Fatalf("button1 action failed: %v %v", err, dev.actions)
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
