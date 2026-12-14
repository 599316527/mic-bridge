package main

import (
	"bytes"
	"encoding/hex"
	"errors"
	"os"
	"runtime"
	"strings"
	"testing"
)

type pairingTestLink struct {
	link
	code                                string
	credential                          []byte
	submitted                           []byte
	unsupported, corruptRead, failWrite bool
}

func (l *pairingTestLink) pairingRequirement(buf []byte) (int, error) {
	if l.unsupported {
		return 0, nil
	}
	if l.code != "" {
		buf[0] = 1
	}
	return 1, nil
}
func (l *pairingTestLink) pair(data []byte) error {
	l.submitted = append([]byte(nil), data...)
	if len(data) == 38 && data[0] == 1 && string(data[1:6]) == l.code {
		l.credential = append([]byte(nil), data[6:]...)
		return nil
	}
	if len(data) == 33 && data[0] == 2 && bytes.Equal(data[1:], l.credential) {
		return nil
	}
	return errors.New("pairing rejected")
}
func (l *pairingTestLink) readPairingConfig(buf []byte) (int, error) {
	if l.unsupported {
		return 0, nil
	}
	data := append([]byte{1}, []byte(l.code)...)
	if l.corruptRead {
		data[0] = 0
	}
	copy(buf, data)
	return len(data), nil
}
func (l *pairingTestLink) writePairingConfig(data []byte) error {
	if l.failWrite {
		return errors.New("write failed")
	}
	if string(data[1:]) != l.code {
		l.credential = nil
	}
	l.code = string(data[1:])
	return nil
}

func TestPairThenConnectWithoutCode(t *testing.T) {
	l := &pairingTestLink{code: "00123"}
	if err := authenticateBLE(l, ""); err == nil {
		t.Fatal("connected without pairing")
	}
	if _, err := pairWireless(l, "99999", ""); err == nil {
		t.Fatal("paired with incorrect code")
	}
	credential, err := pairWireless(l, "00123", "")
	if err != nil {
		t.Fatal(err)
	}
	if len(credential) != 64 || string(l.submitted[1:6]) != "00123" {
		t.Fatal("invalid pairing packet")
	}
	if err := authenticateBLE(l, credential); err != nil {
		t.Fatal(err)
	}
	if l.submitted[0] != 2 || len(l.submitted) != 33 {
		t.Fatal("connect sent a pairing code instead of credential")
	}
	repeated, err := pairWireless(l, "00123", credential)
	if err != nil || repeated != credential {
		t.Fatalf("repeated pairing: %q %v", repeated, err)
	}
	if err := authenticateBLE(l, strings.Repeat("ff", 32)); err == nil {
		t.Fatal("accepted unknown credential")
	}
	if _, err := pairWireless(l, "1234", ""); err == nil {
		t.Fatal("accepted short pairing code")
	}
	if err := authenticateBLE(&pairingTestLink{}, ""); err != nil {
		t.Fatal(err)
	}
	if err := authenticateBLE(&pairingTestLink{unsupported: true}, ""); err != nil {
		t.Fatal(err)
	}
	l.credential = nil
	if err := authenticateBLE(l, credential); err == nil {
		t.Fatal("accepted revoked pairing")
	}
}

func TestPairingCodeSettings(t *testing.T) {
	l := &pairingTestLink{}
	d := &daemon{target: target{Transport: usb}, link: l}
	for _, code := range []string{"00123", "00000", ""} {
		if err := d.setPairingCode(code); err != nil {
			t.Fatal(err)
		}
		if l.code != code {
			t.Fatalf("saved code = %q", l.code)
		}
	}
	for _, code := range []string{"1234", "123456", "12a45", "１２３４５"} {
		if err := d.setPairingCode(code); err == nil {
			t.Fatalf("accepted invalid code %q", code)
		}
	}
	l.unsupported = true
	if err := d.setPairingCode("12345"); !errors.Is(err, errPairingUnsupported) {
		t.Fatal(err)
	}
	l.unsupported, l.corruptRead = false, true
	if err := d.setPairingCode("12345"); err == nil {
		t.Fatal("accepted corrupt configuration")
	}
	l.corruptRead, l.failWrite = false, true
	if err := d.setPairingCode("12345"); err == nil {
		t.Fatal("ignored failed save")
	}
}

func TestPairingCredentialsPersistPerDevice(t *testing.T) {
	if runtime.GOOS == "windows" {
		t.Setenv("APPDATA", t.TempDir())
	} else {
		t.Setenv("HOME", t.TempDir())
	}
	a, b := target{Transport: bt, ID: "first"}, target{Transport: bt, ID: "second"}
	credential := hex.EncodeToString(bytes.Repeat([]byte{0x42}, 32))
	if err := saveCredential(a, credential); err != nil {
		t.Fatal(err)
	}
	saved, err := readCredential(a)
	if err != nil || saved != credential {
		t.Fatalf("saved credential = %q %v", saved, err)
	}
	absent, err := readCredential(b)
	if err != nil || absent != "" {
		t.Fatal("another device inherited pairing")
	}
	path, err := credentialPath(a)
	if err != nil {
		t.Fatal(err)
	}
	info, err := os.Stat(path)
	if err != nil {
		t.Fatal(err)
	}
	if runtime.GOOS != "windows" && info.Mode().Perm() != 0600 {
		t.Fatalf("credential permissions = %v", info.Mode())
	}
	if err := forgetCredential(a); err != nil {
		t.Fatal(err)
	}
	saved, err = readCredential(a)
	if err != nil || saved != "" {
		t.Fatal("pairing was not removed")
	}
}

func TestPairingCommandSurface(t *testing.T) {
	root := rootCommand()
	for _, cmd := range root.Commands() {
		if cmd.Name() == "pairing-code" {
			t.Fatal("standalone pairing-code command remains")
		}
		if cmd.Name() == "connect" && cmd.Flags().Lookup("pairing-code") != nil {
			t.Fatal("connect still accepts pairing code")
		}
		if cmd.Name() == "configure" && cmd.Flags().Lookup("pairing-code") == nil {
			t.Fatal("missing configuration flag")
		}
	}
}
