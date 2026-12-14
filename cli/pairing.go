package main

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

const blePairingUUID = "83b9000f-0c40-4b33-ae46-8a7b612bed12"
const blePairingConfigUUID = "83b90010-0c40-4b33-ae46-8a7b612bed12"

var errPairingUnsupported = errors.New("the device firmware does not support a wireless pairing code")

func validPairingCode(code string) bool {
	if len(code) != 5 {
		return false
	}
	for _, digit := range code {
		if digit < '0' || digit > '9' {
			return false
		}
	}
	return true
}

type wirelessPairingLink interface {
	pairingRequirement([]byte) (int, error)
	pair([]byte) error
}

func readPairingRequirement(l wirelessPairingLink) (bool, error) {
	var required [1]byte
	n, err := l.pairingRequirement(required[:])
	if err != nil {
		return false, fmt.Errorf("read wireless pairing requirement: %w", err)
	}
	if n == 0 {
		return false, nil
	}
	if n != 1 || required[0] > 1 {
		return false, errors.New("invalid wireless pairing requirement")
	}
	return required[0] == 1, nil
}

func authenticateBLE(l wirelessPairingLink, credential string) error {
	required, err := readPairingRequirement(l)
	if err != nil || !required {
		return err
	}
	if credential == "" {
		return errors.New("device is not paired; run micbridge pair <device-id> [pairing-code]")
	}
	key, err := hex.DecodeString(credential)
	if err != nil || len(key) != 32 {
		return errors.New("invalid pairing credential; pair the device again")
	}
	if err := l.pair(append([]byte{2}, key...)); err != nil {
		return fmt.Errorf("pairing is no longer valid; pair the device again: %w", err)
	}
	return nil
}

func pairWireless(l wirelessPairingLink, code, credential string) (string, error) {
	if !validPairingCode(code) {
		return "", errors.New("pairing code must be exactly 5 digits")
	}
	key := make([]byte, 32)
	if credential == "" {
		if _, err := rand.Read(key); err != nil {
			return "", err
		}
	} else {
		var err error
		key, err = hex.DecodeString(credential)
		if err != nil || len(key) != 32 {
			return "", errors.New("invalid pairing credential")
		}
	}
	value := append([]byte{1}, []byte(code)...)
	if err := l.pair(append(value, key...)); err != nil {
		return "", fmt.Errorf("wireless pairing failed: check the pairing code: %w", err)
	}
	return hex.EncodeToString(key), nil
}

func connectBLE(ctx context.Context, id, credential string) (link, error) {
	l, err := openBLE(ctx, id)
	if err != nil {
		return nil, err
	}
	if err := authenticateBLE(l, credential); err != nil {
		l.close()
		return nil, err
	}
	return l, nil
}

func (d *daemon) setPairingCode(code string) error {
	if code != "" && !validPairingCode(code) {
		return errors.New("pairing code must be exactly 5 digits")
	}
	l, ok := d.link.(interface {
		readPairingConfig([]byte) (int, error)
		writePairingConfig([]byte) error
	})
	if !ok {
		return errPairingUnsupported
	}
	var config [6]byte
	n, err := l.readPairingConfig(config[:])
	if err != nil {
		return fmt.Errorf("read wireless pairing code: %w", err)
	}
	if n == 0 {
		return errPairingUnsupported
	}
	if (n != 1 && n != 6) || config[0] != 1 || (n == 6 && !validPairingCode(string(config[1:]))) {
		return errors.New("invalid wireless pairing configuration")
	}
	value := append([]byte{1}, []byte(code)...)
	if err := l.writePairingConfig(value); err != nil {
		return fmt.Errorf("save wireless pairing code: %w", err)
	}
	n, err = l.readPairingConfig(config[:])
	if err != nil {
		return fmt.Errorf("verify saved wireless pairing code: %w", err)
	}
	if n != len(value) || config[0] != 1 || string(config[1:n]) != code {
		return errors.New("the device did not save the wireless pairing code")
	}
	if d.Transport == bt {
		if code == "" {
			d.pairingCredential = ""
			return forgetCredential(d.target)
		}
		wireless := d.link.(wirelessPairingLink)
		credential, err := pairWireless(wireless, code, d.pairingCredential)
		if err != nil {
			return err
		}
		if err := saveCredential(d.target, credential); err != nil {
			return err
		}
		d.pairingCredential = credential
	}
	return nil
}

func pairingPath(mode transport) (string, error) {
	config, err := os.UserConfigDir()
	if err != nil {
		return "", err
	}
	return filepath.Join(config, "micbridge", string(mode)+".target"), nil
}

func remembered(mode transport) (string, error) {
	path, err := pairingPath(mode)
	if err != nil {
		return "", err
	}
	id, err := os.ReadFile(path)
	if errors.Is(err, os.ErrNotExist) {
		return "", fmt.Errorf("no remembered %s device; pass a device ID to connect", mode)
	}
	return string(id), err
}

func remember(d target) error {
	path, err := pairingPath(d.Transport)
	if err != nil {
		return err
	}
	return writePairingFile(path, d.ID+"\n")
}

func writePairingFile(path, value string) error {
	dir := filepath.Dir(path)
	if err := os.MkdirAll(dir, 0700); err != nil {
		return err
	}
	file, err := os.CreateTemp(dir, "pair-*")
	if err != nil {
		return err
	}
	defer os.Remove(file.Name())
	_, err = file.WriteString(value)
	if err := errors.Join(err, file.Close()); err != nil {
		return err
	}
	return os.Rename(file.Name(), path)
}

func credentialPath(d target) (string, error) {
	path, err := pairingPath(d.Transport)
	if err != nil {
		return "", err
	}
	return filepath.Join(filepath.Dir(path), "paired-"+daemonKey(d)+".key"), nil
}

func readCredential(d target) (string, error) {
	path, err := credentialPath(d)
	if err != nil {
		return "", err
	}
	data, err := os.ReadFile(path)
	if errors.Is(err, os.ErrNotExist) {
		return "", nil
	}
	if err != nil {
		return "", err
	}
	credential := strings.TrimSpace(string(data))
	key, err := hex.DecodeString(credential)
	if err != nil || len(key) != 32 {
		return "", errors.New("invalid saved pairing credential")
	}
	return credential, nil
}

func saveCredential(d target, credential string) error {
	path, err := credentialPath(d)
	if err != nil {
		return err
	}
	return writePairingFile(path, credential+"\n")
}

func forgetCredential(d target) error {
	path, err := credentialPath(d)
	if err != nil {
		return err
	}
	if err := os.Remove(path); err != nil && !errors.Is(err, os.ErrNotExist) {
		return err
	}
	return nil
}
