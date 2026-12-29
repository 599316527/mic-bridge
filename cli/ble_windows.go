package main

import (
	"context"
	"errors"
	"fmt"
	"strconv"
	"strings"
	"syscall"
	"time"

	winbt "github.com/saltosystems/winrt-go/windows/devices/bluetooth"
	gatt "github.com/saltosystems/winrt-go/windows/devices/bluetooth/genericattributeprofile"
	"golang.org/x/sys/windows"
)

type bleLink struct {
	device                            *winbt.BluetoothLEDevice
	session                           *gatt.GattSession
	service                           *gatt.GattDeviceService
	state, firmware, control, audio   *gatt.GattCharacteristic
	name, audioProfile, audioChannels *gatt.GattCharacteristic
	store, segments                   *gatt.GattCharacteristic
	restartControl, streamButton      *gatt.GattCharacteristic
	nextTrackButton                   *gatt.GattCharacteristic
	hid, hidConfig                    *gatt.GattCharacteristic
	pairing, pairingConfig            *gatt.GattCharacteristic
	ack                               *gatt.GattCharacteristic
	acks                              bleAckQueue
	unsubscribe                       func()
}

func openBLE(ctx context.Context, id string) (*bleLink, error) {
	addr, err := strconv.ParseUint(strings.ReplaceAll(id, ":", ""), 16, 48)
	if err != nil {
		return nil, err
	}
	release, err := initWinRT()
	if err != nil {
		return nil, err
	}
	defer release()
	ctx, cancel := context.WithTimeout(ctx, 25*time.Second)
	defer cancel()
	fromAddr := func() (*winbt.BluetoothLEDevice, error) {
		op, err := winbt.BluetoothLEDeviceFromBluetoothAddressAsync(addr)
		if err != nil {
			return nil, err
		}
		raw, err := awaitWinRT(ctx, op, winbt.SignatureBluetoothLEDevice)
		if err != nil {
			return nil, fmt.Errorf("open Windows Bluetooth device: %w", err)
		}
		if raw == nil {
			return nil, nil
		}
		return (*winbt.BluetoothLEDevice)(raw), nil
	}
	// An already-connected peripheral stops advertising, so skip listBLE when Windows still holds the link.
	device, err := fromAddr()
	if err != nil {
		return nil, err
	}
	if device != nil {
		if status, statusErr := device.GetConnectionStatus(); statusErr != nil || status != winbt.BluetoothConnectionStatusConnected {
			_ = device.Close()
			device.Release()
			device = nil
		}
	}
	if device == nil {
		if _, err := listBLE(ctx, id); err != nil {
			return nil, err
		}
		device, err = fromAddr()
		if err != nil {
			return nil, err
		}
		if device == nil {
			return nil, fmt.Errorf("Bluetooth device %s: %w", id, errDeviceMissing)
		}
	}
	l := &bleLink{device: device}
	if err := l.discover(ctx); err != nil {
		l.release()
		return nil, err
	}
	return l, nil
}

func (l *bleLink) discover(ctx context.Context) error {
	id, err := l.device.GetBluetoothDeviceId()
	if err != nil {
		return err
	}
	defer id.Release()
	op, err := gatt.GattSessionFromDeviceIdAsync(id)
	if err != nil {
		return err
	}
	raw, err := awaitWinRT(ctx, op, gatt.SignatureGattSession)
	if err != nil {
		return fmt.Errorf("open Windows GATT session: %w", err)
	}
	l.session = (*gatt.GattSession)(raw)
	if err := l.session.SetMaintainConnection(true); err != nil {
		return err
	}
	service, err := micBridgeService(ctx, l.device)
	if err != nil {
		return err
	}
	l.service = service
	result, err := discoverCharacteristics(ctx, service)
	if err != nil {
		return fmt.Errorf("discover MicBridge BLE characteristics: %w", err)
	}
	defer result.Release()
	values, err := result.GetCharacteristics()
	if err != nil {
		return err
	}
	defer values.Release()
	n, err := values.GetSize()
	if err != nil {
		return err
	}
	for i := uint32(0); i < n; i++ {
		raw, err := values.GetAt(i)
		if err != nil {
			return err
		}
		c := (*gatt.GattCharacteristic)(raw)
		id, err := c.GetUuid()
		if err != nil {
			c.Release()
			return err
		}
		switch gattUUID(id) {
		case "83b90002-0c40-4b33-ae46-8a7b612bed12":
			l.control = c
		case "83b90003-0c40-4b33-ae46-8a7b612bed12":
			l.audio = c
		case "83b90004-0c40-4b33-ae46-8a7b612bed12":
			l.state = c
		case "83b90005-0c40-4b33-ae46-8a7b612bed12":
			l.firmware = c
		case "83b90006-0c40-4b33-ae46-8a7b612bed12":
			l.name = c
		case "83b90009-0c40-4b33-ae46-8a7b612bed12":
			l.audioProfile = c
		case "83b9000b-0c40-4b33-ae46-8a7b612bed12":
			l.audioChannels = c
		case bleStoreUUID:
			l.store = c
		case bleStoreSegmentsUUID:
			l.segments = c
		case bleRestartUUID:
			l.restartControl = c
		case bleStreamRequestUUID:
			l.streamButton = c
		case bleNextTrackUUID:
			l.nextTrackButton = c
		case bleHIDUUID:
			l.hid = c
		case bleHIDConfigUUID:
			l.hidConfig = c
		case blePairingUUID:
			l.pairing = c
		case blePairingConfigUUID:
			l.pairingConfig = c
		case bleAckUUID:
			l.ack = c
		default:
			c.Release()
		}
	}
	if l.control == nil || l.audio == nil || l.state == nil {
		return errors.New("MicBridge Bluetooth audio characteristics are missing or incompatible")
	}
	if l.ack != nil {
		subscribeCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
		defer cancel()
		l.acks, l.unsubscribe, err = subscribeBLEAcks(subscribeCtx, l.ack)
		if err != nil && ctx.Err() != nil {
			return fmt.Errorf("subscribe to Bluetooth receive progress: %w", ctx.Err())
		}
	}
	return nil
}

func discoverCharacteristics(ctx context.Context, service *gatt.GattDeviceService) (*gatt.GattCharacteristicsResult, error) {
	for _, mode := range []winbt.BluetoothCacheMode{winbt.BluetoothCacheModeUncached, winbt.BluetoothCacheModeCached} {
		op, err := service.GetCharacteristicsWithCacheModeAsync(mode)
		if err != nil {
			return nil, err
		}
		raw, err := awaitWinRT(ctx, op, gatt.SignatureGattCharacteristicsResult)
		if err != nil {
			return nil, err
		}
		result := (*gatt.GattCharacteristicsResult)(raw)
		if err := checkGatt(result.GetStatus()); err != nil {
			result.Release()
			if mode == winbt.BluetoothCacheModeUncached {
				continue
			}
			return nil, err
		}
		return result, nil
	}
	return nil, errors.New("Windows GATT characteristics unavailable")
}

func findMicBridgeService(result *gatt.GattDeviceServicesResult) (*gatt.GattDeviceService, error) {
	services, err := result.GetServices()
	if err != nil {
		return nil, err
	}
	defer services.Release()
	n, err := services.GetSize()
	if err != nil {
		return nil, err
	}
	for i := uint32(0); i < n; i++ {
		raw, err := services.GetAt(i)
		if err != nil {
			return nil, err
		}
		s := (*gatt.GattDeviceService)(raw)
		id, err := s.GetUuid()
		if err == nil && gattUUID(id) == bleService {
			return s, nil
		}
		s.Release()
		if err != nil {
			return nil, err
		}
	}
	return nil, nil
}

func micBridgeService(ctx context.Context, device *winbt.BluetoothLEDevice) (*gatt.GattDeviceService, error) {
	for _, mode := range []winbt.BluetoothCacheMode{winbt.BluetoothCacheModeUncached, winbt.BluetoothCacheModeCached} {
		op, err := device.GetGattServicesWithCacheModeAsync(mode)
		if err != nil {
			return nil, err
		}
		raw, err := awaitWinRT(ctx, op, gatt.SignatureGattDeviceServicesResult)
		if err != nil {
			return nil, fmt.Errorf("discover MicBridge BLE service: %w", err)
		}
		result := (*gatt.GattDeviceServicesResult)(raw)
		statusErr := checkGatt(result.GetStatus())
		if statusErr != nil {
			result.Release()
			if mode == winbt.BluetoothCacheModeUncached {
				continue
			}
			return nil, fmt.Errorf("discover MicBridge BLE service: %w", statusErr)
		}
		service, findErr := findMicBridgeService(result)
		result.Release()
		if findErr != nil {
			return nil, findErr
		}
		if service != nil {
			return service, nil
		}
	}
	return nil, errors.New("MicBridge Bluetooth audio service is missing or incompatible")
}

func gattUUID(id syscall.GUID) string {
	guid := windows.GUID(id)
	return strings.ToLower(strings.Trim(guid.String(), "{}"))
}

func (l *bleLink) close() {
	finish, err := initWinRT()
	if err == nil {
		defer finish()
		l.release()
	}
}

func (l *bleLink) release() {
	if l.unsubscribe != nil {
		l.unsubscribe()
	}
	for _, c := range []*gatt.GattCharacteristic{l.state, l.firmware, l.control, l.audio, l.name,
		l.audioProfile, l.audioChannels, l.pairing, l.pairingConfig, l.ack, l.store, l.segments, l.restartControl, l.streamButton, l.nextTrackButton, l.hid, l.hidConfig} {
		if c != nil {
			c.Release()
		}
	}
	if l.service != nil {
		_ = l.service.Close()
		l.service.Release()
	}
	if l.session != nil {
		_ = l.session.SetMaintainConnection(false)
		_ = l.session.Close()
		l.session.Release()
	}
	_ = l.device.Close()
	l.device.Release()
}

func (l *bleLink) readHID(buf []byte) (int, error) {
	if l.hid == nil {
		return 0, nil
	}
	return readBLE(l.hid, buf)
}
func (l *bleLink) writeHID(action byte) error {
	if l.hid == nil {
		return errHIDUnsupported
	}
	return writeBLE(l.hid, gatt.GattWriteOptionWriteWithResponse, []byte{action})
}
func (l *bleLink) readHIDConfig(buf []byte) (int, error) {
	if l.hidConfig == nil {
		return 0, nil
	}
	return readBLE(l.hidConfig, buf)
}
func (l *bleLink) writeHIDConfig(data []byte) error {
	if l.hidConfig == nil {
		return errHIDConfigUnsupported
	}
	if len(data) == 0 {
		data = []byte{0}
	}
	return writeBLE(l.hidConfig, gatt.GattWriteOptionWriteWithResponse, data)
}
