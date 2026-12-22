package main

import (
	"bytes"
	"context"
	"encoding/binary"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"strings"
	"time"

	"github.com/spf13/cobra"
)

var errHIDUnsupported = errors.New("this device firmware does not support HID control")
var errHIDConfigUnsupported = errors.New("this device firmware does not support custom HID definitions")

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

type hidConfigLink interface {
	readHIDConfig([]byte) (int, error)
	writeHIDConfig([]byte) error
}

var hidActionOpcodes = map[string]byte{
	"mute":    1,
	"answer":  2,
	"reject":  3,
	"hangup":  4,
	"button1": 5,
	"button2": 6,
	"button3": 7,
	"button4": 8,
	"on-hook": 9,
}

func decodeHID(value []byte) (hidStatus, error) {
	if len(value) != 8 || value[0] != 1 || value[1] & ^byte(3) != 0 || value[2] & ^byte(7) != 0 {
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
	op := hidActionOpcodes[action]
	if op == 0 {
		return state, errors.New("HID action must be status, mute, answer, reject, hangup, on-hook, or button1..button4")
	}
	if !state.Ready {
		return state, errors.New("connect the device's USB or Bluetooth HID to a host first")
	}
	if op == 2 && (!state.Ring || state.OffHook) {
		return state, errors.New("answer requires an incoming call")
	}
	if op == 3 && !state.Ring && !state.OffHook {
		return state, errors.New("reject requires an incoming or active call")
	}
	if err := device.writeHID(op); err != nil {
		return state, fmt.Errorf("send HID action: %w", err)
	}
	return read()
}

func (d *daemon) getHIDConfig() ([]byte, error) {
	d.mu.Lock()
	defer d.mu.Unlock()
	if d.link == nil {
		return nil, errNoConnection
	}
	if d.writing {
		return nil, errDownloading
	}
	device, ok := d.link.(hidConfigLink)
	if !ok {
		return nil, errHIDConfigUnsupported
	}
	var buf [hidConfigMaxBytes]byte
	n, err := device.readHIDConfig(buf[:])
	if err != nil {
		return nil, err
	}
	if n == 0 {
		return nil, errHIDConfigUnsupported
	}
	if _, err := decodeHIDConfig(buf[:n]); err != nil {
		return nil, err
	}
	out := make([]byte, n)
	copy(out, buf[:n])
	return out, nil
}

func (d *daemon) setHIDConfig(ctx context.Context, raw []byte) ([]byte, error) {
	d.mu.Lock()
	defer d.mu.Unlock()
	if d.link == nil {
		return nil, errNoConnection
	}
	if d.writing {
		return nil, errDownloading
	}
	if d.streamActive {
		return nil, errors.New("stop streaming before changing the HID definition")
	}
	device, ok := d.link.(hidConfigLink)
	if !ok {
		return nil, errHIDConfigUnsupported
	}
	reset := len(raw) == 0 || (len(raw) == 1 && raw[0] == 0)
	var targetBytes []byte
	if reset {
		var err error
		targetBytes, err = defaultHIDConfig().encode()
		if err != nil {
			return nil, err
		}
	} else {
		if _, err := decodeHIDConfig(raw); err != nil {
			return nil, err
		}
		targetBytes = raw
	}
	var before [hidConfigMaxBytes]byte
	beforeLen, err := device.readHIDConfig(before[:])
	if err != nil {
		return nil, err
	}
	if beforeLen == 0 {
		return nil, errHIDConfigUnsupported
	}
	changed := !bytes.Equal(before[:beforeLen], targetBytes)
	payload := raw
	if reset && d.Transport == bt {
		payload = []byte{0}
	}
	if err := device.writeHIDConfig(payload); err != nil {
		return nil, fmt.Errorf("save HID definition: %w", err)
	}
	if changed && d.Transport == usb {
		// Wait for the firmware's 100 ms profile delay + 300 ms USB disconnect/reconnect cycle.
		d.closeLink()
		if err := wait(ctx, 450*time.Millisecond); err != nil {
			return nil, err
		}
		l, err := connectUSB(ctx, d.ID, audioProfile{rate: d.sampleRate, channels: d.channels})
		if err != nil {
			return nil, fmt.Errorf("HID definition saved but USB reconnection failed: %w", err)
		}
		d.link = l
		device, ok = l.(hidConfigLink)
		if !ok {
			return nil, errHIDConfigUnsupported
		}
	}
	var after [hidConfigMaxBytes]byte
	afterLen, err := device.readHIDConfig(after[:])
	if err != nil {
		return nil, fmt.Errorf("verify saved HID definition: %w", err)
	}
	if afterLen == 0 {
		return nil, errHIDConfigUnsupported
	}
	if !bytes.Equal(after[:afterLen], targetBytes) {
		return nil, errors.New("device did not apply the requested HID definition")
	}
	out := make([]byte, afterLen)
	copy(out, after[:afterLen])
	return out, nil
}

func hidCommand(selectedID *string) *cobra.Command {
	var watch, asJSON bool
	cmd := &cobra.Command{Use: "hid [status|mute|answer|reject|hangup|on-hook|button1..button4]", Short: "Read HID host state, press a microphone button, or configure HID definitions",
		Args: cobra.MaximumNArgs(1), RunE: func(cmd *cobra.Command, args []string) error {
			action := "status"
			if len(args) == 1 {
				action = args[0]
			}
			if action != "status" && hidActionOpcodes[action] == 0 {
				return errors.New("HID action must be status, mute, answer, reject, hangup, on-hook, or button1..button4")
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
	cmd.AddCommand(hidConfigCommand(selectedID))
	return cmd
}

func hidConfigCommand(selectedID *string) *cobra.Command {
	cfgCmd := &cobra.Command{Use: "config", Short: "Inspect or configure the device's USB/Bluetooth HID definition"}

	var getJSON bool
	getCmd := &cobra.Command{Use: "get", Aliases: []string{"show"}, Short: "Show the device's current HID definition", Args: cobra.NoArgs,
		RunE: func(cmd *cobra.Command, _ []string) error {
			ctx, cancel := context.WithTimeout(cmd.Context(), 15*time.Second)
			defer cancel()
			reply, err := daemonRequest(ctx, request{Command: "hid-config-get", ID: *selectedID})
			if err != nil {
				return err
			}
			if len(reply.HIDConfig) == 0 {
				return errHIDConfigUnsupported
			}
			cfg, err := decodeHIDConfig(reply.HIDConfig)
			if err != nil {
				return err
			}
			if getJSON {
				formatted, err := cfg.formatJSON()
				if err != nil {
					return err
				}
				_, err = fmt.Fprintln(cmd.OutOrStdout(), formatted)
				return err
			}
			cmd.Print(cfg.formatSummary())
			return nil
		}}
	getCmd.Flags().BoolVar(&getJSON, "json", false, "Print the HID definition as reusable JSON config")
	cfgCmd.AddCommand(getCmd)

	var presetName, inlineJSON string
	setCmd := &cobra.Command{Use: "set [file.json|-]", Short: "Save a custom HID definition to the device", Args: cobra.MaximumNArgs(1),
		RunE: func(cmd *cobra.Command, args []string) error {
			sources := 0
			if len(args) == 1 {
				sources++
			}
			if presetName != "" {
				sources++
			}
			if inlineJSON != "" {
				sources++
			}
			if sources != 1 {
				return errors.New("specify exactly one of <file.json|->, --preset, or --inline")
			}
			var cfg hidConfig
			var err error
			if presetName != "" {
				var ok bool
				cfg, ok = presetHIDConfig(presetName)
				if !ok {
					return fmt.Errorf("unknown preset %q (available: %s)", presetName, strings.Join(presetHIDNames(), ", "))
				}
			} else {
				var raw []byte
				if inlineJSON != "" {
					raw = []byte(inlineJSON)
				} else if args[0] == "-" {
					raw, err = io.ReadAll(cmd.InOrStdin())
				} else {
					raw, err = os.ReadFile(args[0])
				}
				if err != nil {
					return err
				}
				cfg, err = parseHIDConfigJSON(raw)
				if err != nil {
					return err
				}
			}
			encoded, err := cfg.encode()
			if err != nil {
				return err
			}
			ctx, cancel := context.WithTimeout(cmd.Context(), 20*time.Second)
			defer cancel()
			reply, err := daemonRequest(ctx, request{Command: "hid-config-set", ID: *selectedID, HIDConfig: encoded})
			if err != nil {
				return err
			}
			saved, err := decodeHIDConfig(reply.HIDConfig)
			if err != nil {
				return err
			}
			cmd.Print(saved.formatSummary())
			return nil
		}}
	setCmd.Flags().StringVar(&presetName, "preset", "", "Use a built-in preset ("+strings.Join(presetHIDNames(), ", ")+")")
	setCmd.Flags().StringVar(&inlineJSON, "inline", "", "Pass HID config JSON directly on the command line")
	cfgCmd.AddCommand(setCmd)

	resetCmd := &cobra.Command{Use: "reset", Short: "Restore the default standard Telephony HID definition", Args: cobra.NoArgs,
		RunE: func(cmd *cobra.Command, _ []string) error {
			ctx, cancel := context.WithTimeout(cmd.Context(), 20*time.Second)
			defer cancel()
			reply, err := daemonRequest(ctx, request{Command: "hid-config-set", ID: *selectedID, HIDConfig: nil})
			if err != nil {
				return err
			}
			saved, err := decodeHIDConfig(reply.HIDConfig)
			if err != nil {
				return err
			}
			cmd.Print(saved.formatSummary())
			return nil
		}}
	cfgCmd.AddCommand(resetCmd)

	presetCmd := &cobra.Command{Use: "preset [name]", Short: "List built-in HID presets or print a preset JSON template", Args: cobra.MaximumNArgs(1),
		RunE: func(cmd *cobra.Command, args []string) error {
			if len(args) == 0 {
				for _, name := range presetHIDNames() {
					cmd.Println(name)
				}
				return nil
			}
			cfg, ok := presetHIDConfig(args[0])
			if !ok {
				return fmt.Errorf("unknown preset %q (available: %s)", args[0], strings.Join(presetHIDNames(), ", "))
			}
			formatted, err := cfg.formatJSON()
			if err != nil {
				return err
			}
			_, err = fmt.Fprintln(cmd.OutOrStdout(), formatted)
			return err
		}}
	cfgCmd.AddCommand(presetCmd)

	return cfgCmd
}
