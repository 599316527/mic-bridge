package main

import (
	"context"
	"encoding/binary"
	"encoding/json"
	"errors"
	"fmt"
	"time"

	"github.com/spf13/cobra"
)

var errHIDUnsupported = errors.New("this device firmware does not support HID control")

type hidStatus struct {
	Ready        bool   `json:"ready"`
	AbsoluteMute bool   `json:"absolute_mute"`
	Ring         bool   `json:"ring"`
	OffHook      bool   `json:"off_hook"`
	Mute         bool   `json:"mute"`
	LEDs         byte   `json:"leds"`
	ReportID     byte   `json:"report_id"`
	VID          uint16 `json:"vid"`
	PID          uint16 `json:"pid"`
}

type hidLink interface {
	readHID([]byte) (int, error)
	writeHID(byte) error
}

func decodeHID(value []byte) (hidStatus, error) {
	if len(value) != 8 || value[0] != 1 || value[1] & ^byte(3) != 0 || value[2] & ^byte(7) != 0 || value[3] != 3 {
		return hidStatus{}, errors.New("invalid HID status")
	}
	return hidStatus{Ready: value[1]&1 != 0, AbsoluteMute: value[1]&2 != 0,
		Ring: value[2]&1 != 0, OffHook: value[2]&2 != 0, Mute: value[2]&4 != 0,
		LEDs: value[2], ReportID: value[3], VID: binary.LittleEndian.Uint16(value[4:]), PID: binary.LittleEndian.Uint16(value[6:])}, nil
}

func (d *daemon) controlHID(action string) (hidStatus, error) {
	d.mu.Lock()
	defer d.mu.Unlock()
	if d.link == nil {
		return hidStatus{}, errNoConnection
	}
	if d.writing {
		return hidStatus{}, errDownloading
	}
	device, ok := d.link.(hidLink)
	if !ok {
		return hidStatus{}, errHIDUnsupported
	}
	read := func() (hidStatus, error) {
		var value [8]byte
		n, err := device.readHID(value[:])
		if err != nil {
			return hidStatus{}, err
		}
		if n == 0 {
			return hidStatus{}, errHIDUnsupported
		}
		if n != len(value) {
			return hidStatus{}, errors.New("invalid HID status length")
		}
		return decodeHID(value[:])
	}
	state, err := read()
	if err != nil {
		return state, err
	}
	if action == "" || action == "status" {
		return state, nil
	}
	op := map[string]byte{"mute": 1, "answer": 2, "reject": 3}[action]
	if op == 0 {
		return state, errors.New("HID action must be status, mute, answer, or reject")
	}
	if !state.Ready {
		return state, errors.New("connect the device's USB or Bluetooth HID to a host first")
	}
	if op != 1 && (!state.Ring || state.OffHook) {
		return state, errors.New("answer and reject require an incoming call")
	}
	if err := device.writeHID(op); err != nil {
		return state, fmt.Errorf("send HID action: %w", err)
	}
	return read()
}

func hidCommand(selectedID *string) *cobra.Command {
	var watch, asJSON bool
	cmd := &cobra.Command{Use: "hid [status|mute|answer|reject]", Short: "Read HID host state or press a microphone button",
		Args: cobra.MaximumNArgs(1), RunE: func(cmd *cobra.Command, args []string) error {
			action := "status"
			if len(args) == 1 {
				action = args[0]
			}
			if action != "status" && action != "mute" && action != "answer" && action != "reject" {
				return errors.New("HID action must be status, mute, answer, or reject")
			}
			if watch && action != "status" {
				return errors.New("--watch is only available for HID status")
			}
			var previous *hidStatus
			for {
				ctx, cancel := context.WithTimeout(cmd.Context(), 15*time.Second)
				reply, err := daemonRequest(ctx, request{Command: "hid", ID: *selectedID, HIDAction: action})
				cancel()
				if err != nil {
					return err
				}
				if reply.HID == nil {
					return errHIDUnsupported
				}
				s := reply.HID
				if previous == nil || *s != *previous {
					if asJSON {
						if err := json.NewEncoder(cmd.OutOrStdout()).Encode(s); err != nil {
							return err
						}
					} else {
						cmd.Printf("ready=%t ring=%t off_hook=%t mute=%t mute_absolute=%t report_id=%d VID=%04X PID=%04X\n",
							s.Ready, s.Ring, s.OffHook, s.Mute, s.AbsoluteMute, s.ReportID, s.VID, s.PID)
					}
					previous = s
				}
				if !watch {
					return nil
				}
				if err := wait(cmd.Context(), 250*time.Millisecond); err != nil {
					return err
				}
			}
		}}
	cmd.Flags().BoolVar(&watch, "watch", false, "Print the initial HID state and subsequent changes until interrupted")
	cmd.Flags().BoolVar(&asJSON, "json", false, "Print HID status as JSON")
	return cmd
}
