package main

import (
	"context"
	"errors"
	"fmt"
	"time"
)

type usbSession interface {
	link
	preferredRate() uint16
	selectMode() error
	releaseStreamLink() error
}

func (l *usbLink) readPairingConfig(buf []byte) (int, error) { return l.readOptional(0x4d, buf) }

func (l *usbLink) writePairingConfig(data []byte) error {
	n, err := l.control(0x41, 0x4d, data)
	if err == nil && n != len(data) {
		return fmt.Errorf("short USB pairing code write: %d of %d bytes", n, len(data))
	}
	return err
}

func connectUSB(ctx context.Context, id string, expected audioProfile) (link, error) {
	if expected.rate != 0 {
		return waitUSBProfile(ctx, id, expected)
	}
	device, err := openUSB(id)
	if err != nil {
		return nil, err
	}
	rate := device.preferredRate()
	profile, err := readUSBProfile(device)
	if err == nil && profile.ready {
		return device, nil
	}
	if err != nil {
		device.close()
		return nil, err
	}
	if rate == 16000 {
		_, err = readStore(device)
	}
	if rate != 16000 || err == nil {
		err = device.selectMode()
	} else if errors.Is(err, errStorageUnsupported) {
		err = nil
	}
	device.close()
	if err != nil {
		return nil, fmt.Errorf("select USB mode: %w", err)
	}
	return waitUSBProfile(ctx, id, profile)
}

func readUSBProfile(device usbSession) (audioProfile, error) {
	profile, err := readProfile(device)
	if err != nil || profile.rate != 0 {
		return profile, err
	}
	status, err := readStatus(device, usb)
	rate := device.preferredRate()
	return audioProfile{rate: rate, ready: status.SampleRate == rate, channels: 1}, err
}

func waitUSBProfile(ctx context.Context, id string, expected audioProfile) (link, error) {
	deadline, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	var last error
	for {
		if err := wait(deadline, 150*time.Millisecond); err != nil {
			return nil, fmt.Errorf("wait for %d Hz, %d-channel USB microphone: %w", expected.rate, expected.channels, errors.Join(err, last))
		}
		device, err := openUSB(id)
		if err != nil {
			last = err
			continue
		}
		profile, err := readUSBProfile(device)
		if err == nil && profile.ready && profile.rate == expected.rate && profile.channels == expected.channels {
			return device, nil
		}
		last = err
		device.close()
	}
}

func (l *usbLink) readHID(buf []byte) (int, error) { return l.readOptional(0x50, buf) }

func (l *usbLink) writeHID(action byte) error {
	n, err := l.control(0x41, 0x50, []byte{action})
	if err == nil && n != 1 {
		return fmt.Errorf("short USB HID command: %d of 1 bytes", n)
	}
	return err
}

func (l *usbLink) readHIDConfig(buf []byte) (int, error) { return l.readOptional(0x52, buf) }

func (l *usbLink) writeHIDConfig(data []byte) error {
	n, err := l.control(0x41, 0x52, data)
	if err == nil && n != len(data) {
		return fmt.Errorf("short USB HID config write: %d of %d bytes", n, len(data))
	}
	return err
}
