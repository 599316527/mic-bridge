package main

import (
	"bytes"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"sort"
	"strconv"
	"strings"
)

const (
	hidConfigVersion        = 1
	hidConfigMaxCollections = 4
	hidConfigMaxReports     = 8
	hidConfigMaxFields      = 20
	hidConfigMaxBytes       = 4 + hidConfigMaxCollections*4 + hidConfigMaxReports*4 + hidConfigMaxFields*8
	hidDescriptorMaxBytes   = 384

	hidDirInput  = 0
	hidDirOutput = 1

	hidFlagConstant = 0x01
	hidFlagVariable = 0x02
	hidFlagRelative = 0x04
)

const (
	hidSemNone       byte = 0
	hidSemHook       byte = 1
	hidSemMute       byte = 2
	hidSemDrop       byte = 3
	hidSemHangup     byte = 4
	hidSemButton1    byte = 5
	hidSemButton2    byte = 6
	hidSemButton3    byte = 7
	hidSemButton4    byte = 8
	hidSemLedRing    byte = 16
	hidSemLedOffHook byte = 17
	hidSemLedMute    byte = 18
)

type hidCollectionDef struct {
	UsagePage uint16
	Usage     uint16
}

type hidReportDef struct {
	CollectionIdx byte
	ReportID      byte
	Direction     byte
	BitCount      byte
}

type hidFieldDef struct {
	ReportIdx byte
	BitOffset byte
	Semantic  byte
	Flags     byte
	UsagePage uint16
	Usage     uint16
}

type hidConfig struct {
	Collections []hidCollectionDef
	Reports     []hidReportDef
	Fields      []hidFieldDef
}

type hidUsageSpec struct {
	UsagePage uint16
	Usage     uint16
	Flags     byte
	HasFlags  bool
}

type hidSemanticInfo struct {
	Canonical string
	Direction byte
	Default   hidUsageSpec
}

var hidSemanticDefaults = map[byte]hidSemanticInfo{
	hidSemHook:       {Canonical: "HookSwitch", Direction: hidDirInput, Default: hidUsageSpec{0x0b, 0x20, 0x02, true}},
	hidSemMute:       {Canonical: "PhoneMute", Direction: hidDirInput, Default: hidUsageSpec{0x0b, 0x2f, 0x06, true}},
	hidSemDrop:       {Canonical: "Drop", Direction: hidDirInput, Default: hidUsageSpec{0x0b, 0x26, 0x02, true}},
	hidSemHangup:     {Canonical: "ProgrammableButton", Direction: hidDirInput, Default: hidUsageSpec{0x0b, 0x07, 0x02, true}},
	hidSemButton1:    {Canonical: "Button1", Direction: hidDirInput, Default: hidUsageSpec{0x09, 0x01, 0x02, true}},
	hidSemButton2:    {Canonical: "Button2", Direction: hidDirInput, Default: hidUsageSpec{0x09, 0x02, 0x02, true}},
	hidSemButton3:    {Canonical: "Button3", Direction: hidDirInput, Default: hidUsageSpec{0x09, 0x03, 0x02, true}},
	hidSemButton4:    {Canonical: "Button4", Direction: hidDirInput, Default: hidUsageSpec{0x09, 0x04, 0x02, true}},
	hidSemLedRing:    {Canonical: "Ring", Direction: hidDirOutput, Default: hidUsageSpec{0x08, 0x18, 0x02, true}},
	hidSemLedOffHook: {Canonical: "OffHook", Direction: hidDirOutput, Default: hidUsageSpec{0x08, 0x17, 0x02, true}},
	hidSemLedMute:    {Canonical: "Mute", Direction: hidDirOutput, Default: hidUsageSpec{0x08, 0x09, 0x02, true}},
}

func defaultHIDConfig() hidConfig {
	return hidConfig{
		Collections: []hidCollectionDef{{UsagePage: 0x0b, Usage: 0x01}},
		Reports: []hidReportDef{
			{CollectionIdx: 0, ReportID: 3, Direction: hidDirInput, BitCount: 3},
			{CollectionIdx: 0, ReportID: 3, Direction: hidDirOutput, BitCount: 3},
		},
		Fields: []hidFieldDef{
			{ReportIdx: 0, BitOffset: 0, Semantic: hidSemHook, Flags: 0x02, UsagePage: 0x0b, Usage: 0x20},
			{ReportIdx: 0, BitOffset: 1, Semantic: hidSemMute, Flags: 0x06, UsagePage: 0x0b, Usage: 0x2f},
			{ReportIdx: 0, BitOffset: 2, Semantic: hidSemDrop, Flags: 0x02, UsagePage: 0x0b, Usage: 0x26},
			{ReportIdx: 1, BitOffset: 0, Semantic: hidSemLedRing, Flags: 0x02, UsagePage: 0x08, Usage: 0x18},
			{ReportIdx: 1, BitOffset: 1, Semantic: hidSemLedOffHook, Flags: 0x02, UsagePage: 0x08, Usage: 0x17},
			{ReportIdx: 1, BitOffset: 2, Semantic: hidSemLedMute, Flags: 0x02, UsagePage: 0x08, Usage: 0x09},
		},
	}
}

func presetHIDConfig(name string) (hidConfig, bool) {
	switch strings.ToLower(strings.TrimSpace(name)) {
	case "standard", "default":
		return defaultHIDConfig(), true
	case "standard-abs":
		cfg := defaultHIDConfig()
		cfg.Fields[1].Flags = 0x02
		return cfg, true
	case "standard-extra":
		cfg := defaultHIDConfig()
		cfg.Reports[0].BitCount = 5
		cfg.Fields = []hidFieldDef{
			{ReportIdx: 0, BitOffset: 0, Semantic: hidSemHook, Flags: 0x02, UsagePage: 0x0b, Usage: 0x20},
			{ReportIdx: 0, BitOffset: 1, Semantic: hidSemMute, Flags: 0x06, UsagePage: 0x0b, Usage: 0x2f},
			{ReportIdx: 0, BitOffset: 2, Semantic: hidSemDrop, Flags: 0x02, UsagePage: 0x0b, Usage: 0x26},
			{ReportIdx: 0, BitOffset: 3, Semantic: hidSemHangup, Flags: 0x02, UsagePage: 0x0b, Usage: 0x07},
			{ReportIdx: 0, BitOffset: 4, Semantic: hidSemButton1, Flags: 0x02, UsagePage: 0x09, Usage: 0x01},
			{ReportIdx: 1, BitOffset: 0, Semantic: hidSemLedRing, Flags: 0x02, UsagePage: 0x08, Usage: 0x18},
			{ReportIdx: 1, BitOffset: 1, Semantic: hidSemLedOffHook, Flags: 0x02, UsagePage: 0x08, Usage: 0x17},
			{ReportIdx: 1, BitOffset: 2, Semantic: hidSemLedMute, Flags: 0x02, UsagePage: 0x08, Usage: 0x09},
		}
		return cfg, true
	case "split-output":
		return hidConfig{
			Collections: []hidCollectionDef{{UsagePage: 0x0b, Usage: 0x01}},
			Reports: []hidReportDef{
				{CollectionIdx: 0, ReportID: 3, Direction: hidDirInput, BitCount: 3},
				{CollectionIdx: 0, ReportID: 4, Direction: hidDirOutput, BitCount: 1},
				{CollectionIdx: 0, ReportID: 5, Direction: hidDirOutput, BitCount: 1},
				{CollectionIdx: 0, ReportID: 6, Direction: hidDirOutput, BitCount: 1},
			},
			Fields: []hidFieldDef{
				{ReportIdx: 0, BitOffset: 0, Semantic: hidSemHook, Flags: 0x02, UsagePage: 0x0b, Usage: 0x20},
				{ReportIdx: 0, BitOffset: 1, Semantic: hidSemMute, Flags: 0x06, UsagePage: 0x0b, Usage: 0x2f},
				{ReportIdx: 0, BitOffset: 2, Semantic: hidSemDrop, Flags: 0x02, UsagePage: 0x0b, Usage: 0x26},
				{ReportIdx: 1, BitOffset: 0, Semantic: hidSemLedRing, Flags: 0x02, UsagePage: 0x08, Usage: 0x18},
				{ReportIdx: 2, BitOffset: 0, Semantic: hidSemLedOffHook, Flags: 0x02, UsagePage: 0x08, Usage: 0x17},
				{ReportIdx: 3, BitOffset: 0, Semantic: hidSemLedMute, Flags: 0x02, UsagePage: 0x08, Usage: 0x09},
			},
		}, true
	case "split-io":
		return hidConfig{
			Collections: []hidCollectionDef{{UsagePage: 0x0b, Usage: 0x01}},
			Reports: []hidReportDef{
				{CollectionIdx: 0, ReportID: 1, Direction: hidDirInput, BitCount: 3},
				{CollectionIdx: 0, ReportID: 2, Direction: hidDirOutput, BitCount: 3},
			},
			Fields: []hidFieldDef{
				{ReportIdx: 0, BitOffset: 0, Semantic: hidSemHook, Flags: 0x02, UsagePage: 0x0b, Usage: 0x20},
				{ReportIdx: 0, BitOffset: 1, Semantic: hidSemMute, Flags: 0x06, UsagePage: 0x0b, Usage: 0x2f},
				{ReportIdx: 0, BitOffset: 2, Semantic: hidSemDrop, Flags: 0x02, UsagePage: 0x0b, Usage: 0x26},
				{ReportIdx: 1, BitOffset: 0, Semantic: hidSemLedRing, Flags: 0x02, UsagePage: 0x08, Usage: 0x18},
				{ReportIdx: 1, BitOffset: 1, Semantic: hidSemLedOffHook, Flags: 0x02, UsagePage: 0x08, Usage: 0x17},
				{ReportIdx: 1, BitOffset: 2, Semantic: hidSemLedMute, Flags: 0x02, UsagePage: 0x08, Usage: 0x09},
			},
		}, true
	case "split-reports":
		return hidConfig{
			Collections: []hidCollectionDef{{UsagePage: 0x0b, Usage: 0x01}},
			Reports: []hidReportDef{
				{CollectionIdx: 0, ReportID: 1, Direction: hidDirInput, BitCount: 1},
				{CollectionIdx: 0, ReportID: 2, Direction: hidDirInput, BitCount: 1},
				{CollectionIdx: 0, ReportID: 3, Direction: hidDirInput, BitCount: 1},
				{CollectionIdx: 0, ReportID: 4, Direction: hidDirOutput, BitCount: 1},
				{CollectionIdx: 0, ReportID: 5, Direction: hidDirOutput, BitCount: 1},
				{CollectionIdx: 0, ReportID: 6, Direction: hidDirOutput, BitCount: 1},
			},
			Fields: []hidFieldDef{
				{ReportIdx: 0, BitOffset: 0, Semantic: hidSemHook, Flags: 0x02, UsagePage: 0x0b, Usage: 0x20},
				{ReportIdx: 1, BitOffset: 0, Semantic: hidSemMute, Flags: 0x06, UsagePage: 0x0b, Usage: 0x2f},
				{ReportIdx: 2, BitOffset: 0, Semantic: hidSemDrop, Flags: 0x02, UsagePage: 0x0b, Usage: 0x26},
				{ReportIdx: 3, BitOffset: 0, Semantic: hidSemLedRing, Flags: 0x02, UsagePage: 0x08, Usage: 0x18},
				{ReportIdx: 4, BitOffset: 0, Semantic: hidSemLedOffHook, Flags: 0x02, UsagePage: 0x08, Usage: 0x17},
				{ReportIdx: 5, BitOffset: 0, Semantic: hidSemLedMute, Flags: 0x02, UsagePage: 0x08, Usage: 0x09},
			},
		}, true
	case "unnumbered":
		cfg := defaultHIDConfig()
		cfg.Reports[0].ReportID = 0
		cfg.Reports[1].ReportID = 0
		return cfg, true
	case "padded-bits":
		return hidConfig{
			Collections: []hidCollectionDef{{UsagePage: 0x0b, Usage: 0x01}},
			Reports: []hidReportDef{
				{CollectionIdx: 0, ReportID: 3, Direction: hidDirInput, BitCount: 10},
				{CollectionIdx: 0, ReportID: 3, Direction: hidDirOutput, BitCount: 8},
			},
			Fields: []hidFieldDef{
				{ReportIdx: 0, BitOffset: 2, Semantic: hidSemMute, Flags: 0x06, UsagePage: 0x0b, Usage: 0x2f},
				{ReportIdx: 0, BitOffset: 5, Semantic: hidSemHook, Flags: 0x02, UsagePage: 0x0b, Usage: 0x20},
				{ReportIdx: 0, BitOffset: 9, Semantic: hidSemDrop, Flags: 0x02, UsagePage: 0x0b, Usage: 0x26},
				{ReportIdx: 1, BitOffset: 1, Semantic: hidSemLedRing, Flags: 0x02, UsagePage: 0x08, Usage: 0x18},
				{ReportIdx: 1, BitOffset: 4, Semantic: hidSemLedOffHook, Flags: 0x02, UsagePage: 0x08, Usage: 0x17},
				{ReportIdx: 1, BitOffset: 7, Semantic: hidSemLedMute, Flags: 0x02, UsagePage: 0x08, Usage: 0x09},
			},
		}, true
	case "vendor":
		return hidConfig{
			Collections: []hidCollectionDef{{UsagePage: 0xff00, Usage: 0x01}},
			Reports: []hidReportDef{
				{CollectionIdx: 0, ReportID: 3, Direction: hidDirInput, BitCount: 3},
				{CollectionIdx: 0, ReportID: 3, Direction: hidDirOutput, BitCount: 3},
			},
			Fields: []hidFieldDef{
				{ReportIdx: 0, BitOffset: 0, Semantic: hidSemHook, Flags: 0x02, UsagePage: 0xff00, Usage: 0x02},
				{ReportIdx: 0, BitOffset: 1, Semantic: hidSemMute, Flags: 0x06, UsagePage: 0xff00, Usage: 0x03},
				{ReportIdx: 0, BitOffset: 2, Semantic: hidSemDrop, Flags: 0x02, UsagePage: 0xff00, Usage: 0x04},
				{ReportIdx: 1, BitOffset: 0, Semantic: hidSemLedRing, Flags: 0x02, UsagePage: 0xff00, Usage: 0x11},
				{ReportIdx: 1, BitOffset: 1, Semantic: hidSemLedOffHook, Flags: 0x02, UsagePage: 0xff00, Usage: 0x12},
				{ReportIdx: 1, BitOffset: 2, Semantic: hidSemLedMute, Flags: 0x02, UsagePage: 0xff00, Usage: 0x13},
			},
		}, true
	case "vendor-abs":
		cfg, _ := presetHIDConfig("vendor")
		cfg.Fields[1].Flags = 0x02
		return cfg, true
	case "vendor-extra":
		return hidConfig{
			Collections: []hidCollectionDef{{UsagePage: 0xff00, Usage: 0x01}},
			Reports: []hidReportDef{
				{CollectionIdx: 0, ReportID: 3, Direction: hidDirInput, BitCount: 5},
				{CollectionIdx: 0, ReportID: 3, Direction: hidDirOutput, BitCount: 3},
			},
			Fields: []hidFieldDef{
				{ReportIdx: 0, BitOffset: 0, Semantic: hidSemHook, Flags: 0x02, UsagePage: 0xff00, Usage: 0x02},
				{ReportIdx: 0, BitOffset: 1, Semantic: hidSemMute, Flags: 0x06, UsagePage: 0xff00, Usage: 0x03},
				{ReportIdx: 0, BitOffset: 2, Semantic: hidSemDrop, Flags: 0x02, UsagePage: 0xff00, Usage: 0x04},
				{ReportIdx: 0, BitOffset: 3, Semantic: hidSemHangup, Flags: 0x02, UsagePage: 0xff00, Usage: 0x05},
				{ReportIdx: 0, BitOffset: 4, Semantic: hidSemButton1, Flags: 0x02, UsagePage: 0xff00, Usage: 0x06},
				{ReportIdx: 1, BitOffset: 0, Semantic: hidSemLedRing, Flags: 0x02, UsagePage: 0xff00, Usage: 0x11},
				{ReportIdx: 1, BitOffset: 1, Semantic: hidSemLedOffHook, Flags: 0x02, UsagePage: 0xff00, Usage: 0x12},
				{ReportIdx: 1, BitOffset: 2, Semantic: hidSemLedMute, Flags: 0x02, UsagePage: 0xff00, Usage: 0x13},
			},
		}, true
	case "multi-collection":
		return hidConfig{
			Collections: []hidCollectionDef{
				{UsagePage: 0x0b, Usage: 0x01},
				{UsagePage: 0xff00, Usage: 0x01},
			},
			Reports: []hidReportDef{
				{CollectionIdx: 0, ReportID: 1, Direction: hidDirInput, BitCount: 3},
				{CollectionIdx: 0, ReportID: 1, Direction: hidDirOutput, BitCount: 3},
				{CollectionIdx: 1, ReportID: 2, Direction: hidDirInput, BitCount: 2},
			},
			Fields: []hidFieldDef{
				{ReportIdx: 0, BitOffset: 0, Semantic: hidSemHook, Flags: 0x02, UsagePage: 0x0b, Usage: 0x20},
				{ReportIdx: 0, BitOffset: 1, Semantic: hidSemMute, Flags: 0x06, UsagePage: 0x0b, Usage: 0x2f},
				{ReportIdx: 0, BitOffset: 2, Semantic: hidSemDrop, Flags: 0x02, UsagePage: 0x0b, Usage: 0x26},
				{ReportIdx: 1, BitOffset: 0, Semantic: hidSemLedRing, Flags: 0x02, UsagePage: 0x08, Usage: 0x18},
				{ReportIdx: 1, BitOffset: 1, Semantic: hidSemLedOffHook, Flags: 0x02, UsagePage: 0x08, Usage: 0x17},
				{ReportIdx: 1, BitOffset: 2, Semantic: hidSemLedMute, Flags: 0x02, UsagePage: 0x08, Usage: 0x09},
				{ReportIdx: 2, BitOffset: 0, Semantic: hidSemHangup, Flags: 0x02, UsagePage: 0x0b, Usage: 0x07},
				{ReportIdx: 2, BitOffset: 1, Semantic: hidSemButton1, Flags: 0x02, UsagePage: 0x09, Usage: 0x01},
			},
		}, true
	default:
		return hidConfig{}, false
	}
}

func presetHIDNames() []string {
	return []string{
		"standard", "standard-abs", "standard-extra",
		"split-output", "split-io", "split-reports",
		"unnumbered", "padded-bits",
		"vendor", "vendor-abs", "vendor-extra",
		"multi-collection",
	}
}

func (c hidConfig) validate() error {
	if len(c.Collections) == 0 || len(c.Collections) > hidConfigMaxCollections {
		return fmt.Errorf("HID config must have 1–%d collections", hidConfigMaxCollections)
	}
	if len(c.Reports) == 0 || len(c.Reports) > hidConfigMaxReports {
		return fmt.Errorf("HID config must have 1–%d reports", hidConfigMaxReports)
	}
	if len(c.Fields) == 0 || len(c.Fields) > hidConfigMaxFields {
		return fmt.Errorf("HID config must have 1–%d fields", hidConfigMaxFields)
	}
	for i, col := range c.Collections {
		if col.UsagePage == 0 || col.Usage == 0 {
			return fmt.Errorf("collection %d must have non-zero usage page and usage", i)
		}
	}
	numbered := c.Reports[0].ReportID != 0
	type repKey struct{ dir, id byte }
	seenReports := map[repKey]bool{}
	for i, rep := range c.Reports {
		if int(rep.CollectionIdx) >= len(c.Collections) {
			return fmt.Errorf("report %d references invalid collection %d", i, rep.CollectionIdx)
		}
		if rep.Direction > hidDirOutput {
			return fmt.Errorf("report %d has invalid direction %d", i, rep.Direction)
		}
		if (rep.ReportID != 0) != numbered {
			return errors.New("HID reports cannot mix report ID 0 (unnumbered) with numbered report IDs")
		}
		maxBits := byte(64)
		if numbered {
			maxBits = 56
		}
		if rep.BitCount == 0 || rep.BitCount > maxBits {
			return fmt.Errorf("report ID %d bit count %d must be 1–%d", rep.ReportID, rep.BitCount, maxBits)
		}
		k := repKey{rep.Direction, rep.ReportID}
		if seenReports[k] {
			return fmt.Errorf("duplicate report ID %d for direction %d", rep.ReportID, rep.Direction)
		}
		seenReports[k] = true
	}
	lastBit := make([]int, len(c.Reports))
	for i := range lastBit {
		lastBit[i] = -1
	}
	seenSemantics := map[byte]bool{}
	for i, f := range c.Fields {
		if int(f.ReportIdx) >= len(c.Reports) {
			return fmt.Errorf("field %d references invalid report %d", i, f.ReportIdx)
		}
		rep := c.Reports[f.ReportIdx]
		if f.BitOffset >= rep.BitCount {
			return fmt.Errorf("field %d bit offset %d exceeds report bit count %d", i, f.BitOffset, rep.BitCount)
		}
		if int(f.BitOffset) <= lastBit[f.ReportIdx] {
			return fmt.Errorf("field %d bit offset %d overlaps or is out of order", i, f.BitOffset)
		}
		lastBit[f.ReportIdx] = int(f.BitOffset)
		if f.UsagePage == 0 || f.Usage == 0 {
			return fmt.Errorf("field %d must have non-zero usage page and usage", i)
		}
		if f.Flags&hidFlagConstant != 0 {
			return fmt.Errorf("field %d flags 0x%02X must be Data (bit 0 clear)", i, f.Flags)
		}
		if f.Semantic != hidSemNone {
			info, ok := hidSemanticDefaults[f.Semantic]
			if !ok || info.Direction != rep.Direction {
				return fmt.Errorf("field %d semantic %d is invalid for report direction %d", i, f.Semantic, rep.Direction)
			}
			if seenSemantics[f.Semantic] {
				return fmt.Errorf("duplicate semantic %q", info.Canonical)
			}
			seenSemantics[f.Semantic] = true
		}
	}
	desc := c.buildDescriptor()
	if len(desc) == 0 || len(desc) > hidDescriptorMaxBytes {
		return fmt.Errorf("compiled HID report descriptor exceeds %d bytes", hidDescriptorMaxBytes)
	}
	return nil
}

func (c hidConfig) encode() ([]byte, error) {
	if err := c.validate(); err != nil {
		return nil, err
	}
	buf := make([]byte, 0, 4+len(c.Collections)*4+len(c.Reports)*4+len(c.Fields)*8)
	buf = append(buf, hidConfigVersion, byte(len(c.Collections)), byte(len(c.Reports)), byte(len(c.Fields)))
	for _, col := range c.Collections {
		buf = binary.LittleEndian.AppendUint16(buf, col.UsagePage)
		buf = binary.LittleEndian.AppendUint16(buf, col.Usage)
	}
	for _, rep := range c.Reports {
		buf = append(buf, rep.CollectionIdx, rep.ReportID, rep.Direction, rep.BitCount)
	}
	for _, f := range c.Fields {
		buf = append(buf, f.ReportIdx, f.BitOffset, f.Semantic, f.Flags)
		buf = binary.LittleEndian.AppendUint16(buf, f.UsagePage)
		buf = binary.LittleEndian.AppendUint16(buf, f.Usage)
	}
	return buf, nil
}

func decodeHIDConfig(data []byte) (hidConfig, error) {
	if len(data) < 4 || data[0] != hidConfigVersion {
		return hidConfig{}, errors.New("invalid HID config header")
	}
	cc, rc, fc := int(data[1]), int(data[2]), int(data[3])
	expected := 4 + cc*4 + rc*4 + fc*8
	if len(data) != expected {
		return hidConfig{}, fmt.Errorf("invalid HID config length: got %d, want %d", len(data), expected)
	}
	cfg := hidConfig{
		Collections: make([]hidCollectionDef, cc),
		Reports:     make([]hidReportDef, rc),
		Fields:      make([]hidFieldDef, fc),
	}
	off := 4
	for i := 0; i < cc; i++ {
		cfg.Collections[i] = hidCollectionDef{
			UsagePage: binary.LittleEndian.Uint16(data[off:]),
			Usage:     binary.LittleEndian.Uint16(data[off+2:]),
		}
		off += 4
	}
	for i := 0; i < rc; i++ {
		cfg.Reports[i] = hidReportDef{
			CollectionIdx: data[off],
			ReportID:      data[off+1],
			Direction:     data[off+2],
			BitCount:      data[off+3],
		}
		off += 4
	}
	for i := 0; i < fc; i++ {
		cfg.Fields[i] = hidFieldDef{
			ReportIdx: data[off],
			BitOffset: data[off+1],
			Semantic:  data[off+2],
			Flags:     data[off+3],
			UsagePage: binary.LittleEndian.Uint16(data[off+4:]),
			Usage:     binary.LittleEndian.Uint16(data[off+6:]),
		}
		off += 8
	}
	if err := cfg.validate(); err != nil {
		return hidConfig{}, err
	}
	return cfg, nil
}

func (c hidConfig) buildDescriptor() []byte {
	var out []byte
	emitUsagePage := func(page uint16) {
		if page <= 0xff {
			out = append(out, 0x05, byte(page))
		} else {
			out = append(out, 0x06, byte(page), byte(page>>8))
		}
	}
	emitUsage := func(usage uint16) {
		if usage <= 0xff {
			out = append(out, 0x09, byte(usage))
		} else {
			out = append(out, 0x0a, byte(usage), byte(usage>>8))
		}
	}
	globalsEmitted := false
	currentReportID := -1
	currentCount := -1
	currentUsagePage := uint32(0xffffffff)
	for ci, col := range c.Collections {
		emitUsagePage(col.UsagePage)
		currentUsagePage = uint32(col.UsagePage)
		emitUsage(col.Usage)
		out = append(out, 0xa1, 0x01)
		for ri, rep := range c.Reports {
			if int(rep.CollectionIdx) != ci {
				continue
			}
			if rep.ReportID != 0 && int(rep.ReportID) != currentReportID {
				out = append(out, 0x85, rep.ReportID)
				currentReportID = int(rep.ReportID)
			}
			if !globalsEmitted {
				out = append(out, 0x15, 0x00, 0x25, 0x01, 0x75, 0x01)
				globalsEmitted = true
			}
			mainTag := byte(0x81)
			if rep.Direction == hidDirOutput {
				mainTag = 0x91
			}
			var rf []hidFieldDef
			for _, f := range c.Fields {
				if int(f.ReportIdx) == ri {
					rf = append(rf, f)
				}
			}
			cursor := byte(0)
			for idx := 0; idx < len(rf); {
				first := rf[idx]
				if first.BitOffset > cursor {
					gap := first.BitOffset - cursor
					if currentCount != int(gap) {
						out = append(out, 0x95, gap)
						currentCount = int(gap)
					}
					out = append(out, mainTag, hidFlagConstant)
					cursor = first.BitOffset
				}
				run := 1
				for idx+run < len(rf) {
					next := rf[idx+run]
					if next.BitOffset != cursor+byte(run) ||
						next.UsagePage != first.UsagePage ||
						next.Flags != first.Flags {
						break
					}
					run++
				}
				if currentUsagePage != uint32(first.UsagePage) {
					emitUsagePage(first.UsagePage)
					currentUsagePage = uint32(first.UsagePage)
				}
				if run == 1 {
					if currentCount != 1 {
						out = append(out, 0x95, 1)
						currentCount = 1
					}
					emitUsage(first.Usage)
				} else {
					for k := 0; k < run; k++ {
						emitUsage(rf[idx+k].Usage)
					}
					if currentCount != run {
						out = append(out, 0x95, byte(run))
						currentCount = run
					}
				}
				out = append(out, mainTag, first.Flags)
				cursor += byte(run)
				idx += run
			}
			padded := ((rep.BitCount + 7) / 8) * 8
			if padded > cursor {
				pad := padded - cursor
				if currentCount != int(pad) {
					out = append(out, 0x95, pad)
					currentCount = int(pad)
				}
				out = append(out, mainTag, hidFlagConstant)
			}
		}
		out = append(out, 0xc0)
	}
	return out
}

func (c hidConfig) isDefault() bool {
	a, _ := c.encode()
	b, _ := defaultHIDConfig().encode()
	return bytes.Equal(a, b)
}

func (c hidConfig) hasSemantic(sem byte) bool {
	for _, f := range c.Fields {
		if f.Semantic == sem {
			return true
		}
	}
	return false
}

// --- JSON config parsing & formatting ---

func parseUint16JSON(raw json.RawMessage) (uint16, error) {
	var n uint64
	if err := json.Unmarshal(raw, &n); err == nil {
		if n > 0xffff {
			return 0, fmt.Errorf("value %d exceeds 0xFFFF", n)
		}
		return uint16(n), nil
	}
	var s string
	if err := json.Unmarshal(raw, &s); err != nil {
		return 0, fmt.Errorf("expected integer or hex string, got %s", string(raw))
	}
	s = strings.TrimSpace(s)
	v, err := strconv.ParseUint(s, 0, 16)
	if err != nil {
		return 0, fmt.Errorf("invalid 16-bit integer %q", s)
	}
	return uint16(v), nil
}

func parseFlagsJSON(raw json.RawMessage) (byte, error) {
	var s string
	if err := json.Unmarshal(raw, &s); err == nil {
		switch strings.ToLower(strings.TrimSpace(s)) {
		case "abs", "absolute":
			return 0x02, nil
		case "rel", "relative":
			return 0x06, nil
		default:
			v, err := strconv.ParseUint(strings.TrimSpace(s), 0, 8)
			if err != nil {
				return 0, fmt.Errorf("invalid HID flags %q (use \"abs\", \"rel\", or byte like \"0x06\")", s)
			}
			return byte(v), nil
		}
	}
	var n uint64
	if err := json.Unmarshal(raw, &n); err == nil && n <= 0xff {
		return byte(n), nil
	}
	return 0, fmt.Errorf("invalid HID flags %s", string(raw))
}

func parseCollectionPair(raw json.RawMessage) (hidCollectionDef, error) {
	var arr []json.RawMessage
	if err := json.Unmarshal(raw, &arr); err == nil {
		if len(arr) != 2 {
			return hidCollectionDef{}, errors.New("collection must be [usagePage, usage]")
		}
		p, err := parseUint16JSON(arr[0])
		if err != nil {
			return hidCollectionDef{}, fmt.Errorf("collection usage page: %w", err)
		}
		u, err := parseUint16JSON(arr[1])
		if err != nil {
			return hidCollectionDef{}, fmt.Errorf("collection usage: %w", err)
		}
		return hidCollectionDef{UsagePage: p, Usage: u}, nil
	}
	var obj struct {
		Page      json.RawMessage `json:"page"`
		UsagePage json.RawMessage `json:"usagePage"`
		Usage     json.RawMessage `json:"usage"`
	}
	if err := json.Unmarshal(raw, &obj); err != nil {
		return hidCollectionDef{}, errors.New("collection must be [usagePage, usage] or {page, usage}")
	}
	pageRaw := obj.Page
	if len(pageRaw) == 0 {
		pageRaw = obj.UsagePage
	}
	p, err := parseUint16JSON(pageRaw)
	if err != nil {
		return hidCollectionDef{}, fmt.Errorf("collection usage page: %w", err)
	}
	u, err := parseUint16JSON(obj.Usage)
	if err != nil {
		return hidCollectionDef{}, fmt.Errorf("collection usage: %w", err)
	}
	return hidCollectionDef{UsagePage: p, Usage: u}, nil
}

func parseUsageSpec(raw json.RawMessage) (hidUsageSpec, error) {
	var arr []json.RawMessage
	if err := json.Unmarshal(raw, &arr); err == nil {
		if len(arr) != 2 && len(arr) != 3 {
			return hidUsageSpec{}, errors.New("usage mapping must be [usagePage, usage] or [usagePage, usage, \"rel\"|\"abs\"|flags]")
		}
		p, err := parseUint16JSON(arr[0])
		if err != nil {
			return hidUsageSpec{}, err
		}
		u, err := parseUint16JSON(arr[1])
		if err != nil {
			return hidUsageSpec{}, err
		}
		spec := hidUsageSpec{UsagePage: p, Usage: u}
		if len(arr) == 3 {
			f, err := parseFlagsJSON(arr[2])
			if err != nil {
				return hidUsageSpec{}, err
			}
			spec.Flags, spec.HasFlags = f, true
		}
		return spec, nil
	}
	var obj struct {
		Page      json.RawMessage `json:"page"`
		UsagePage json.RawMessage `json:"usagePage"`
		Usage     json.RawMessage `json:"usage"`
		Mode      json.RawMessage `json:"mode"`
		Flags     json.RawMessage `json:"flags"`
	}
	if err := json.Unmarshal(raw, &obj); err != nil {
		return hidUsageSpec{}, errors.New("usage mapping must be [page, usage, mode?] or {page, usage, mode?, flags?}")
	}
	pageRaw := obj.Page
	if len(pageRaw) == 0 {
		pageRaw = obj.UsagePage
	}
	p, err := parseUint16JSON(pageRaw)
	if err != nil {
		return hidUsageSpec{}, err
	}
	u, err := parseUint16JSON(obj.Usage)
	if err != nil {
		return hidUsageSpec{}, err
	}
	spec := hidUsageSpec{UsagePage: p, Usage: u}
	flagRaw := obj.Flags
	if len(flagRaw) == 0 {
		flagRaw = obj.Mode
	}
	if len(flagRaw) > 0 {
		f, err := parseFlagsJSON(flagRaw)
		if err != nil {
			return hidUsageSpec{}, err
		}
		spec.Flags, spec.HasFlags = f, true
	}
	return spec, nil
}

func resolveSemantic(name string, dir byte) byte {
	norm := strings.ToLower(strings.NewReplacer("_", "", "-", "", " ", "").Replace(name))
	if dir == hidDirInput {
		switch norm {
		case "hookswitch":
			return hidSemHook
		case "phonemute":
			return hidSemMute
		case "drop":
			return hidSemDrop
		case "programmablebutton":
			return hidSemHangup
		case "button1":
			return hidSemButton1
		case "button2":
			return hidSemButton2
		case "button3":
			return hidSemButton3
		case "button4":
			return hidSemButton4
		}
	} else {
		switch norm {
		case "ring":
			return hidSemLedRing
		case "offhook":
			return hidSemLedOffHook
		case "mute":
			return hidSemLedMute
		}
	}
	return hidSemNone
}

type hidCollectionJSON struct {
	Usage      json.RawMessage      `json:"usage,omitempty"`
	Collection json.RawMessage      `json:"collection,omitempty"`
	Input      map[string][]*string `json:"input,omitempty"`
	Output     map[string][]*string `json:"output,omitempty"`
}

type hidConfigFileJSON struct {
	Collection  json.RawMessage            `json:"collection,omitempty"`
	Map         map[string]json.RawMessage `json:"map,omitempty"`
	Usages      map[string]json.RawMessage `json:"usages,omitempty"`
	Input       map[string][]*string       `json:"input,omitempty"`
	Output      map[string][]*string       `json:"output,omitempty"`
	Collections []hidCollectionJSON        `json:"collections,omitempty"`
}

func parseHIDConfigJSON(raw []byte) (hidConfig, error) {
	var doc hidConfigFileJSON
	dec := json.NewDecoder(bytes.NewReader(raw))
	dec.DisallowUnknownFields()
	if err := dec.Decode(&doc); err != nil {
		return hidConfig{}, fmt.Errorf("parse HID config JSON: %w", err)
	}
	if len(doc.Collections) > 0 && (len(doc.Input) > 0 || len(doc.Output) > 0 || len(doc.Collection) > 0) {
		return hidConfig{}, errors.New("use either top-level collection/input/output or collections[], not both")
	}

	rawMap := map[string]hidUsageSpec{}
	normMap := map[string]hidUsageSpec{}
	mergeMap := func(src map[string]json.RawMessage) error {
		for k, v := range src {
			spec, err := parseUsageSpec(v)
			if err != nil {
				return fmt.Errorf("map[%q]: %w", k, err)
			}
			rawMap[k] = spec
			norm := strings.ToLower(strings.NewReplacer("_", "", "-", "", " ", "").Replace(k))
			normMap[norm] = spec
		}
		return nil
	}
	if err := mergeMap(doc.Usages); err != nil {
		return hidConfig{}, err
	}
	if err := mergeMap(doc.Map); err != nil {
		return hidConfig{}, err
	}

	lookupUsage := func(name string, dir byte, sem byte) (hidUsageSpec, error) {
		if spec, ok := rawMap[name]; ok {
			if !spec.HasFlags {
				if info, hasDef := hidSemanticDefaults[sem]; hasDef {
					spec.Flags = info.Default.Flags
				} else {
					spec.Flags = 0x02
				}
			}
			return spec, nil
		}
		norm := strings.ToLower(strings.NewReplacer("_", "", "-", "", " ", "").Replace(name))
		if spec, ok := normMap[norm]; ok {
			if !spec.HasFlags {
				if info, hasDef := hidSemanticDefaults[sem]; hasDef {
					spec.Flags = info.Default.Flags
				} else {
					spec.Flags = 0x02
				}
			}
			return spec, nil
		}
		// Check canonical semantic alias in map as well (e.g. map["PhoneMute"] used as "mute").
		if sem != hidSemNone {
			for k, spec := range rawMap {
				if resolveSemantic(k, dir) == sem {
					if !spec.HasFlags {
						spec.Flags = hidSemanticDefaults[sem].Default.Flags
					}
					return spec, nil
				}
			}
			return hidSemanticDefaults[sem].Default, nil
		}
		return hidUsageSpec{}, fmt.Errorf("unknown usage %q (define it in \"map\")", name)
	}

	collections := doc.Collections
	if len(collections) == 0 {
		collections = []hidCollectionJSON{{
			Usage:  doc.Collection,
			Input:  doc.Input,
			Output: doc.Output,
		}}
	}

	var cfg hidConfig
	addReports := func(colIdx byte, dir byte, reports map[string][]*string) error {
		ids := make([]int, 0, len(reports))
		idKeys := make(map[int]string, len(reports))
		for k := range reports {
			v, err := strconv.ParseUint(strings.TrimSpace(k), 0, 8)
			if err != nil {
				return fmt.Errorf("invalid report ID %q (must be 0–255)", k)
			}
			if _, dup := idKeys[int(v)]; dup {
				return fmt.Errorf("duplicate report ID %d", v)
			}
			idKeys[int(v)] = k
			ids = append(ids, int(v))
		}
		sort.Ints(ids)
		for _, id := range ids {
			bits := reports[idKeys[id]]
			if len(bits) == 0 {
				return fmt.Errorf("report ID %d has no bits", id)
			}
			reportIdx := byte(len(cfg.Reports))
			cfg.Reports = append(cfg.Reports, hidReportDef{
				CollectionIdx: colIdx,
				ReportID:      byte(id),
				Direction:     dir,
				BitCount:      byte(len(bits)),
			})
			for bitOffset, entry := range bits {
				if entry == nil || strings.TrimSpace(*entry) == "" {
					continue
				}
				name := strings.TrimSpace(*entry)
				sem := resolveSemantic(name, dir)
				spec, err := lookupUsage(name, dir, sem)
				if err != nil {
					return fmt.Errorf("report ID %d bit %d: %w", id, bitOffset, err)
				}
				cfg.Fields = append(cfg.Fields, hidFieldDef{
					ReportIdx: reportIdx,
					BitOffset: byte(bitOffset),
					Semantic:  sem,
					Flags:     spec.Flags,
					UsagePage: spec.UsagePage,
					Usage:     spec.Usage,
				})
			}
		}
		return nil
	}

	for ci, col := range collections {
		usageRaw := col.Usage
		if len(usageRaw) == 0 {
			usageRaw = col.Collection
		}
		colDef := hidCollectionDef{UsagePage: 0x0b, Usage: 0x01}
		if len(usageRaw) > 0 {
			var err error
			colDef, err = parseCollectionPair(usageRaw)
			if err != nil {
				return hidConfig{}, err
			}
		}
		cfg.Collections = append(cfg.Collections, colDef)
		if err := addReports(byte(ci), hidDirInput, col.Input); err != nil {
			return hidConfig{}, err
		}
		if err := addReports(byte(ci), hidDirOutput, col.Output); err != nil {
			return hidConfig{}, err
		}
	}

	if err := cfg.validate(); err != nil {
		return hidConfig{}, err
	}
	return cfg, nil
}

func formatHex16(v uint16) string {
	if v <= 0xff {
		return fmt.Sprintf("0x%02X", v)
	}
	return fmt.Sprintf("0x%04X", v)
}

func formatFlags(flags byte) string {
	switch flags {
	case 0x02:
		return "abs"
	case 0x06:
		return "rel"
	default:
		return fmt.Sprintf("0x%02X", flags)
	}
}

func (c hidConfig) toJSONObject() map[string]any {
	usageMap := map[string][]string{}
	fieldName := func(idx int, f hidFieldDef) string {
		if info, ok := hidSemanticDefaults[f.Semantic]; ok {
			return info.Canonical
		}
		return fmt.Sprintf("custom_%d", idx+1)
	}
	for i, f := range c.Fields {
		name := fieldName(i, f)
		entry := []string{formatHex16(f.UsagePage), formatHex16(f.Usage)}
		if f.Flags != 0x02 || f.Semantic == hidSemMute {
			entry = append(entry, formatFlags(f.Flags))
		}
		usageMap[name] = entry
	}
	buildDir := func(colIdx int, dir byte) map[string][]*string {
		out := map[string][]*string{}
		for ri, rep := range c.Reports {
			if int(rep.CollectionIdx) != colIdx || rep.Direction != dir {
				continue
			}
			bits := make([]*string, rep.BitCount)
			for fi, f := range c.Fields {
				if int(f.ReportIdx) == ri {
					n := fieldName(fi, f)
					bits[f.BitOffset] = &n
				}
			}
			out[strconv.Itoa(int(rep.ReportID))] = bits
		}
		return out
	}
	if len(c.Collections) == 1 {
		col := c.Collections[0]
		res := map[string]any{
			"collection": []string{formatHex16(col.UsagePage), formatHex16(col.Usage)},
			"map":        usageMap,
		}
		if in := buildDir(0, hidDirInput); len(in) > 0 {
			res["input"] = in
		}
		if out := buildDir(0, hidDirOutput); len(out) > 0 {
			res["output"] = out
		}
		return res
	}
	cols := make([]map[string]any, 0, len(c.Collections))
	for ci, col := range c.Collections {
		entry := map[string]any{
			"usage": []string{formatHex16(col.UsagePage), formatHex16(col.Usage)},
		}
		if in := buildDir(ci, hidDirInput); len(in) > 0 {
			entry["input"] = in
		}
		if out := buildDir(ci, hidDirOutput); len(out) > 0 {
			entry["output"] = out
		}
		cols = append(cols, entry)
	}
	return map[string]any{
		"map":         usageMap,
		"collections": cols,
	}
}

func formatInlineArraysJSON(value any, indent int) (string, error) {
	raw, err := json.Marshal(value)
	if err != nil {
		return "", err
	}
	var generic any
	if err := json.Unmarshal(raw, &generic); err != nil {
		return "", err
	}
	return writeInlineJSON(generic, indent)
}

func writeInlineJSON(value any, indent int) (string, error) {
	pad := strings.Repeat("  ", indent)
	childPad := strings.Repeat("  ", indent+1)
	switch v := value.(type) {
	case []any:
		if len(v) == 0 {
			return "[]", nil
		}
		allPrimitive := true
		for _, item := range v {
			switch item.(type) {
			case map[string]any, []any:
				allPrimitive = false
			}
		}
		if allPrimitive {
			parts := make([]string, len(v))
			for i, item := range v {
				b, err := json.Marshal(item)
				if err != nil {
					return "", err
				}
				parts[i] = string(b)
			}
			return "[ " + strings.Join(parts, ", ") + " ]", nil
		}
		parts := make([]string, len(v))
		for i, item := range v {
			s, err := writeInlineJSON(item, indent+1)
			if err != nil {
				return "", err
			}
			parts[i] = childPad + s
		}
		return "[\n" + strings.Join(parts, ",\n") + "\n" + pad + "]", nil
	case map[string]any:
		if len(v) == 0 {
			return "{}", nil
		}
		keys := make([]string, 0, len(v))
		for k := range v {
			keys = append(keys, k)
		}
		sort.Strings(keys)
		parts := make([]string, len(keys))
		for i, k := range keys {
			kb, err := json.Marshal(k)
			if err != nil {
				return "", err
			}
			vs, err := writeInlineJSON(v[k], indent+1)
			if err != nil {
				return "", err
			}
			parts[i] = childPad + string(kb) + ": " + vs
		}
		return "{\n" + strings.Join(parts, ",\n") + "\n" + pad + "}", nil
	default:
		b, err := json.Marshal(v)
		if err != nil {
			return "", err
		}
		return string(b), nil
	}
}

func (c hidConfig) formatJSON() (string, error) {
	return formatInlineArraysJSON(c.toJSONObject(), 0)
}

func (c hidConfig) formatSummary() string {
	var b strings.Builder
	kind := "custom"
	if c.isDefault() {
		kind = "standard"
	}
	desc := c.buildDescriptor()
	fmt.Fprintf(&b, "HID definition: %s (%d collections, %d reports, %d fields, %d-byte descriptor)\n",
		kind, len(c.Collections), len(c.Reports), len(c.Fields), len(desc))
	for ci, col := range c.Collections {
		fmt.Fprintf(&b, "Collection %d: Usage Page %s, Usage %s\n", ci, formatHex16(col.UsagePage), formatHex16(col.Usage))
		for ri, rep := range c.Reports {
			if int(rep.CollectionIdx) != ci {
				continue
			}
			dir := "Input "
			if rep.Direction == hidDirOutput {
				dir = "Output"
			}
			idLabel := "none"
			if rep.ReportID != 0 {
				idLabel = strconv.Itoa(int(rep.ReportID))
			}
			byteLen := (rep.BitCount + 7) / 8
			fmt.Fprintf(&b, "  %s Report ID=%s (%d bits / %d B):\n", dir, idLabel, rep.BitCount, byteLen)
			for _, f := range c.Fields {
				if int(f.ReportIdx) != ri {
					continue
				}
				name := "custom"
				if info, ok := hidSemanticDefaults[f.Semantic]; ok {
					name = info.Canonical
				}
				fmt.Fprintf(&b, "    bit %-2d  %-18s  page=%-6s usage=%-6s flags=0x%02X (%s)\n",
					f.BitOffset, name, formatHex16(f.UsagePage), formatHex16(f.Usage), f.Flags, formatFlags(f.Flags))
			}
		}
	}
	fmt.Fprintf(&b, "Descriptor (%d B): %s\n", len(desc), strings.ToUpper(hex.EncodeToString(desc)))
	return b.String()
}
