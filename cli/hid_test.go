package main

import (
	"errors"
	"io"
	"testing"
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
