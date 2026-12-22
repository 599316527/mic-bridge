export type HidSemantic =
  | "none"
  | "hook"
  | "mute"
  | "drop"
  | "hangup"
  | "button1"
  | "button2"
  | "button3"
  | "button4"
  | "ring"
  | "offHook"
  | "muteLed";

export type HidDirection = "input" | "output";

export type HidCollectionDef = {
  readonly usagePage: number;
  readonly usage: number;
};

export type HidReportDef = {
  readonly collectionIdx: number;
  readonly reportId: number;
  readonly direction: HidDirection;
  readonly bitCount: number;
};

export type HidFieldDef = {
  readonly reportIdx: number;
  readonly bitOffset: number;
  readonly semantic: HidSemantic;
  readonly flags: number;
  readonly usagePage: number;
  readonly usage: number;
};

export type HidConfig = {
  readonly collections: readonly HidCollectionDef[];
  readonly reports: readonly HidReportDef[];
  readonly fields: readonly HidFieldDef[];
};

const HID_CONFIG_MAX_COLLECTIONS = 4;
const HID_CONFIG_MAX_REPORTS = 8;
const HID_CONFIG_MAX_FIELDS = 20;
const HID_DESCRIPTOR_MAX_BYTES = 384;
const HID_FLAG_CONSTANT = 0x01;

const semanticFromCode: Readonly<Record<number, HidSemantic>> = {
  0: "none",
  1: "hook",
  2: "mute",
  3: "drop",
  4: "hangup",
  5: "button1",
  6: "button2",
  7: "button3",
  8: "button4",
  16: "ring",
  17: "offHook",
  18: "muteLed",
};

const semanticToCode: Readonly<Record<HidSemantic, number>> = {
  none: 0,
  hook: 1,
  mute: 2,
  drop: 3,
  hangup: 4,
  button1: 5,
  button2: 6,
  button3: 7,
  button4: 8,
  ring: 16,
  offHook: 17,
  muteLed: 18,
};

type SemanticDefault = {
  readonly direction: HidDirection;
  readonly usagePage: number;
  readonly usage: number;
  readonly flags: number;
};

const semanticDefaults: Readonly<Partial<Record<HidSemantic, SemanticDefault>>> = {
  hook: { direction: "input", usagePage: 0x0b, usage: 0x20, flags: 0x02 },
  mute: { direction: "input", usagePage: 0x0b, usage: 0x2f, flags: 0x06 },
  drop: { direction: "input", usagePage: 0x0b, usage: 0x26, flags: 0x02 },
  hangup: { direction: "input", usagePage: 0x0b, usage: 0x07, flags: 0x02 },
  button1: { direction: "input", usagePage: 0x09, usage: 0x01, flags: 0x02 },
  button2: { direction: "input", usagePage: 0x09, usage: 0x02, flags: 0x02 },
  button3: { direction: "input", usagePage: 0x09, usage: 0x03, flags: 0x02 },
  button4: { direction: "input", usagePage: 0x09, usage: 0x04, flags: 0x02 },
  ring: { direction: "output", usagePage: 0x08, usage: 0x18, flags: 0x02 },
  offHook: { direction: "output", usagePage: 0x08, usage: 0x17, flags: 0x02 },
  muteLed: { direction: "output", usagePage: 0x08, usage: 0x09, flags: 0x02 },
};

export function defaultHidConfig(absoluteMute = false): HidConfig {
  return {
    collections: [{ usagePage: 0x0b, usage: 0x01 }],
    reports: [
      { collectionIdx: 0, reportId: 3, direction: "input", bitCount: 3 },
      { collectionIdx: 0, reportId: 3, direction: "output", bitCount: 3 },
    ],
    fields: [
      { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0x0b, usage: 0x20 },
      { reportIdx: 0, bitOffset: 1, semantic: "mute", flags: absoluteMute ? 0x02 : 0x06, usagePage: 0x0b, usage: 0x2f },
      { reportIdx: 0, bitOffset: 2, semantic: "drop", flags: 0x02, usagePage: 0x0b, usage: 0x26 },
      { reportIdx: 1, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0x08, usage: 0x18 },
      { reportIdx: 1, bitOffset: 1, semantic: "offHook", flags: 0x02, usagePage: 0x08, usage: 0x17 },
      { reportIdx: 1, bitOffset: 2, semantic: "muteLed", flags: 0x02, usagePage: 0x08, usage: 0x09 },
    ],
  };
}

export const hidPresetKeys = [
  "standard",
  "standard-abs",
  "standard-extra",
  "split-output",
  "split-io",
  "split-reports",
  "unnumbered",
  "padded-bits",
  "vendor",
  "vendor-abs",
  "vendor-extra",
  "multi-collection",
] as const;

export type HidPresetKey = (typeof hidPresetKeys)[number];

export function getHidPreset(key: string): HidConfig | undefined {
  switch (key) {
    case "standard":
      return defaultHidConfig(false);
    case "standard-abs":
      return defaultHidConfig(true);
    case "standard-extra":
      return {
        collections: [{ usagePage: 0x0b, usage: 0x01 }],
        reports: [
          { collectionIdx: 0, reportId: 3, direction: "input", bitCount: 5 },
          { collectionIdx: 0, reportId: 3, direction: "output", bitCount: 3 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0x0b, usage: 0x20 },
          { reportIdx: 0, bitOffset: 1, semantic: "mute", flags: 0x06, usagePage: 0x0b, usage: 0x2f },
          { reportIdx: 0, bitOffset: 2, semantic: "drop", flags: 0x02, usagePage: 0x0b, usage: 0x26 },
          { reportIdx: 0, bitOffset: 3, semantic: "hangup", flags: 0x02, usagePage: 0x0b, usage: 0x07 },
          { reportIdx: 0, bitOffset: 4, semantic: "button1", flags: 0x02, usagePage: 0x09, usage: 0x01 },
          { reportIdx: 1, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0x08, usage: 0x18 },
          { reportIdx: 1, bitOffset: 1, semantic: "offHook", flags: 0x02, usagePage: 0x08, usage: 0x17 },
          { reportIdx: 1, bitOffset: 2, semantic: "muteLed", flags: 0x02, usagePage: 0x08, usage: 0x09 },
        ],
      };
    case "split-output":
      return {
        collections: [{ usagePage: 0x0b, usage: 0x01 }],
        reports: [
          { collectionIdx: 0, reportId: 3, direction: "input", bitCount: 3 },
          { collectionIdx: 0, reportId: 4, direction: "output", bitCount: 1 },
          { collectionIdx: 0, reportId: 5, direction: "output", bitCount: 1 },
          { collectionIdx: 0, reportId: 6, direction: "output", bitCount: 1 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0x0b, usage: 0x20 },
          { reportIdx: 0, bitOffset: 1, semantic: "mute", flags: 0x06, usagePage: 0x0b, usage: 0x2f },
          { reportIdx: 0, bitOffset: 2, semantic: "drop", flags: 0x02, usagePage: 0x0b, usage: 0x26 },
          { reportIdx: 1, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0x08, usage: 0x18 },
          { reportIdx: 2, bitOffset: 0, semantic: "offHook", flags: 0x02, usagePage: 0x08, usage: 0x17 },
          { reportIdx: 3, bitOffset: 0, semantic: "muteLed", flags: 0x02, usagePage: 0x08, usage: 0x09 },
        ],
      };
    case "split-io":
      return {
        collections: [{ usagePage: 0x0b, usage: 0x01 }],
        reports: [
          { collectionIdx: 0, reportId: 1, direction: "input", bitCount: 3 },
          { collectionIdx: 0, reportId: 2, direction: "output", bitCount: 3 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0x0b, usage: 0x20 },
          { reportIdx: 0, bitOffset: 1, semantic: "mute", flags: 0x06, usagePage: 0x0b, usage: 0x2f },
          { reportIdx: 0, bitOffset: 2, semantic: "drop", flags: 0x02, usagePage: 0x0b, usage: 0x26 },
          { reportIdx: 1, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0x08, usage: 0x18 },
          { reportIdx: 1, bitOffset: 1, semantic: "offHook", flags: 0x02, usagePage: 0x08, usage: 0x17 },
          { reportIdx: 1, bitOffset: 2, semantic: "muteLed", flags: 0x02, usagePage: 0x08, usage: 0x09 },
        ],
      };
    case "split-reports":
      return {
        collections: [{ usagePage: 0x0b, usage: 0x01 }],
        reports: [
          { collectionIdx: 0, reportId: 1, direction: "input", bitCount: 1 },
          { collectionIdx: 0, reportId: 2, direction: "input", bitCount: 1 },
          { collectionIdx: 0, reportId: 3, direction: "input", bitCount: 1 },
          { collectionIdx: 0, reportId: 4, direction: "output", bitCount: 1 },
          { collectionIdx: 0, reportId: 5, direction: "output", bitCount: 1 },
          { collectionIdx: 0, reportId: 6, direction: "output", bitCount: 1 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0x0b, usage: 0x20 },
          { reportIdx: 1, bitOffset: 0, semantic: "mute", flags: 0x06, usagePage: 0x0b, usage: 0x2f },
          { reportIdx: 2, bitOffset: 0, semantic: "drop", flags: 0x02, usagePage: 0x0b, usage: 0x26 },
          { reportIdx: 3, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0x08, usage: 0x18 },
          { reportIdx: 4, bitOffset: 0, semantic: "offHook", flags: 0x02, usagePage: 0x08, usage: 0x17 },
          { reportIdx: 5, bitOffset: 0, semantic: "muteLed", flags: 0x02, usagePage: 0x08, usage: 0x09 },
        ],
      };
    case "unnumbered":
      return {
        collections: [{ usagePage: 0x0b, usage: 0x01 }],
        reports: [
          { collectionIdx: 0, reportId: 0, direction: "input", bitCount: 3 },
          { collectionIdx: 0, reportId: 0, direction: "output", bitCount: 3 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0x0b, usage: 0x20 },
          { reportIdx: 0, bitOffset: 1, semantic: "mute", flags: 0x06, usagePage: 0x0b, usage: 0x2f },
          { reportIdx: 0, bitOffset: 2, semantic: "drop", flags: 0x02, usagePage: 0x0b, usage: 0x26 },
          { reportIdx: 1, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0x08, usage: 0x18 },
          { reportIdx: 1, bitOffset: 1, semantic: "offHook", flags: 0x02, usagePage: 0x08, usage: 0x17 },
          { reportIdx: 1, bitOffset: 2, semantic: "muteLed", flags: 0x02, usagePage: 0x08, usage: 0x09 },
        ],
      };
    case "padded-bits":
      return {
        collections: [{ usagePage: 0x0b, usage: 0x01 }],
        reports: [
          { collectionIdx: 0, reportId: 3, direction: "input", bitCount: 10 },
          { collectionIdx: 0, reportId: 3, direction: "output", bitCount: 8 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 2, semantic: "mute", flags: 0x06, usagePage: 0x0b, usage: 0x2f },
          { reportIdx: 0, bitOffset: 5, semantic: "hook", flags: 0x02, usagePage: 0x0b, usage: 0x20 },
          { reportIdx: 0, bitOffset: 9, semantic: "drop", flags: 0x02, usagePage: 0x0b, usage: 0x26 },
          { reportIdx: 1, bitOffset: 1, semantic: "ring", flags: 0x02, usagePage: 0x08, usage: 0x18 },
          { reportIdx: 1, bitOffset: 4, semantic: "offHook", flags: 0x02, usagePage: 0x08, usage: 0x17 },
          { reportIdx: 1, bitOffset: 7, semantic: "muteLed", flags: 0x02, usagePage: 0x08, usage: 0x09 },
        ],
      };
    case "vendor":
      return {
        collections: [{ usagePage: 0xff00, usage: 0x01 }],
        reports: [
          { collectionIdx: 0, reportId: 3, direction: "input", bitCount: 3 },
          { collectionIdx: 0, reportId: 3, direction: "output", bitCount: 3 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0xff00, usage: 0x02 },
          { reportIdx: 0, bitOffset: 1, semantic: "mute", flags: 0x06, usagePage: 0xff00, usage: 0x03 },
          { reportIdx: 0, bitOffset: 2, semantic: "drop", flags: 0x02, usagePage: 0xff00, usage: 0x04 },
          { reportIdx: 1, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0xff00, usage: 0x11 },
          { reportIdx: 1, bitOffset: 1, semantic: "offHook", flags: 0x02, usagePage: 0xff00, usage: 0x12 },
          { reportIdx: 1, bitOffset: 2, semantic: "muteLed", flags: 0x02, usagePage: 0xff00, usage: 0x13 },
        ],
      };
    case "vendor-abs":
      return {
        collections: [{ usagePage: 0xff00, usage: 0x01 }],
        reports: [
          { collectionIdx: 0, reportId: 3, direction: "input", bitCount: 3 },
          { collectionIdx: 0, reportId: 3, direction: "output", bitCount: 3 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0xff00, usage: 0x02 },
          { reportIdx: 0, bitOffset: 1, semantic: "mute", flags: 0x02, usagePage: 0xff00, usage: 0x03 },
          { reportIdx: 0, bitOffset: 2, semantic: "drop", flags: 0x02, usagePage: 0xff00, usage: 0x04 },
          { reportIdx: 1, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0xff00, usage: 0x11 },
          { reportIdx: 1, bitOffset: 1, semantic: "offHook", flags: 0x02, usagePage: 0xff00, usage: 0x12 },
          { reportIdx: 1, bitOffset: 2, semantic: "muteLed", flags: 0x02, usagePage: 0xff00, usage: 0x13 },
        ],
      };
    case "vendor-extra":
      return {
        collections: [{ usagePage: 0xff00, usage: 0x01 }],
        reports: [
          { collectionIdx: 0, reportId: 3, direction: "input", bitCount: 5 },
          { collectionIdx: 0, reportId: 3, direction: "output", bitCount: 3 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0xff00, usage: 0x02 },
          { reportIdx: 0, bitOffset: 1, semantic: "mute", flags: 0x06, usagePage: 0xff00, usage: 0x03 },
          { reportIdx: 0, bitOffset: 2, semantic: "drop", flags: 0x02, usagePage: 0xff00, usage: 0x04 },
          { reportIdx: 0, bitOffset: 3, semantic: "hangup", flags: 0x02, usagePage: 0xff00, usage: 0x05 },
          { reportIdx: 0, bitOffset: 4, semantic: "button1", flags: 0x02, usagePage: 0xff00, usage: 0x06 },
          { reportIdx: 1, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0xff00, usage: 0x11 },
          { reportIdx: 1, bitOffset: 1, semantic: "offHook", flags: 0x02, usagePage: 0xff00, usage: 0x12 },
          { reportIdx: 1, bitOffset: 2, semantic: "muteLed", flags: 0x02, usagePage: 0xff00, usage: 0x13 },
        ],
      };
    case "multi-collection":
      return {
        collections: [
          { usagePage: 0x0b, usage: 0x01 },
          { usagePage: 0xff00, usage: 0x01 },
        ],
        reports: [
          { collectionIdx: 0, reportId: 1, direction: "input", bitCount: 3 },
          { collectionIdx: 0, reportId: 1, direction: "output", bitCount: 3 },
          { collectionIdx: 1, reportId: 2, direction: "input", bitCount: 2 },
        ],
        fields: [
          { reportIdx: 0, bitOffset: 0, semantic: "hook", flags: 0x02, usagePage: 0x0b, usage: 0x20 },
          { reportIdx: 0, bitOffset: 1, semantic: "mute", flags: 0x06, usagePage: 0x0b, usage: 0x2f },
          { reportIdx: 0, bitOffset: 2, semantic: "drop", flags: 0x02, usagePage: 0x0b, usage: 0x26 },
          { reportIdx: 1, bitOffset: 0, semantic: "ring", flags: 0x02, usagePage: 0x08, usage: 0x18 },
          { reportIdx: 1, bitOffset: 1, semantic: "offHook", flags: 0x02, usagePage: 0x08, usage: 0x17 },
          { reportIdx: 1, bitOffset: 2, semantic: "muteLed", flags: 0x02, usagePage: 0x08, usage: 0x09 },
          { reportIdx: 2, bitOffset: 0, semantic: "hangup", flags: 0x02, usagePage: 0x0b, usage: 0x07 },
          { reportIdx: 2, bitOffset: 1, semantic: "button1", flags: 0x02, usagePage: 0x09, usage: 0x01 },
        ],
      };
    default:
      return undefined;
  }
}

export function hidConfigsEqual(a: HidConfig | undefined, b: HidConfig | undefined): boolean {
  if (!a || !b) return a === b;
  const ea = encodeHidConfig(a);
  const eb = encodeHidConfig(b);
  return ea.length === eb.length && ea.every((v, i) => v === eb[i]);
}

export function matchHidPreset(config: HidConfig | undefined): HidPresetKey | "custom" {
  if (!config) return "standard";
  for (const key of hidPresetKeys) {
    if (hidConfigsEqual(config, getHidPreset(key))) return key;
  }
  return "custom";
}

export function encodeHidConfig(config: HidConfig): Uint8Array<ArrayBuffer> {
  const size = 4 + config.collections.length * 4 + config.reports.length * 4 + config.fields.length * 8;
  const buf = new Uint8Array(new ArrayBuffer(size));
  const view = new DataView(buf.buffer);
  buf[0] = 1;
  buf[1] = config.collections.length;
  buf[2] = config.reports.length;
  buf[3] = config.fields.length;
  let off = 4;
  for (const col of config.collections) {
    view.setUint16(off, col.usagePage, true);
    view.setUint16(off + 2, col.usage, true);
    off += 4;
  }
  for (const rep of config.reports) {
    buf[off] = rep.collectionIdx;
    buf[off + 1] = rep.reportId;
    buf[off + 2] = rep.direction === "output" ? 1 : 0;
    buf[off + 3] = rep.bitCount;
    off += 4;
  }
  for (const f of config.fields) {
    buf[off] = f.reportIdx;
    buf[off + 1] = f.bitOffset;
    buf[off + 2] = semanticToCode[f.semantic];
    buf[off + 3] = f.flags;
    view.setUint16(off + 4, f.usagePage, true);
    view.setUint16(off + 6, f.usage, true);
    off += 8;
  }
  return buf;
}

export function decodeHidConfig(view: DataView | undefined): HidConfig | undefined {
  if (!view || view.byteLength < 4 || view.getUint8(0) !== 1) return undefined;
  const cc = view.getUint8(1);
  const rc = view.getUint8(2);
  const fc = view.getUint8(3);
  const expected = 4 + cc * 4 + rc * 4 + fc * 8;
  if (cc < 1 || rc < 1 || fc < 1 || view.byteLength !== expected) return undefined;
  let off = 4;
  const collections: HidCollectionDef[] = [];
  for (let i = 0; i < cc; i++) {
    collections.push({
      usagePage: view.getUint16(off, true),
      usage: view.getUint16(off + 2, true),
    });
    off += 4;
  }
  const reports: HidReportDef[] = [];
  for (let i = 0; i < rc; i++) {
    const dir = view.getUint8(off + 2);
    if (dir > 1) return undefined;
    reports.push({
      collectionIdx: view.getUint8(off),
      reportId: view.getUint8(off + 1),
      direction: dir === 1 ? "output" : "input",
      bitCount: view.getUint8(off + 3),
    });
    off += 4;
  }
  const fields: HidFieldDef[] = [];
  for (let i = 0; i < fc; i++) {
    const semantic = semanticFromCode[view.getUint8(off + 2)];
    if (!semantic) return undefined;
    fields.push({
      reportIdx: view.getUint8(off),
      bitOffset: view.getUint8(off + 1),
      semantic,
      flags: view.getUint8(off + 3),
      usagePage: view.getUint16(off + 4, true),
      usage: view.getUint16(off + 6, true),
    });
    off += 8;
  }
  return { collections, reports, fields };
}

export function validateHidConfig(config: HidConfig): string | undefined {
  if (config.collections.length < 1 || config.collections.length > HID_CONFIG_MAX_COLLECTIONS) {
    return `HID config must have 1–${HID_CONFIG_MAX_COLLECTIONS} collections`;
  }
  if (config.reports.length < 1 || config.reports.length > HID_CONFIG_MAX_REPORTS) {
    return `HID config must have 1–${HID_CONFIG_MAX_REPORTS} reports`;
  }
  if (config.fields.length < 1 || config.fields.length > HID_CONFIG_MAX_FIELDS) {
    return `HID config must have 1–${HID_CONFIG_MAX_FIELDS} fields`;
  }
  for (let i = 0; i < config.collections.length; i++) {
    const col = config.collections[i]!;
    if (col.usagePage === 0 || col.usage === 0) {
      return `Collection ${i} must have non-zero usage page and usage`;
    }
  }
  const numbered = config.reports[0]!.reportId !== 0;
  const seenReports = new Set<string>();
  for (let i = 0; i < config.reports.length; i++) {
    const rep = config.reports[i]!;
    if (rep.collectionIdx >= config.collections.length) {
      return `Report ${i} references invalid collection ${rep.collectionIdx}`;
    }
    if ((rep.reportId !== 0) !== numbered) {
      return "Cannot mix report ID 0 (unnumbered) with numbered report IDs";
    }
    const maxBits = numbered ? 56 : 64;
    if (rep.bitCount < 1 || rep.bitCount > maxBits) {
      return `Report ID ${rep.reportId} bit count ${rep.bitCount} must be 1–${maxBits}`;
    }
    const key = `${rep.direction}:${rep.reportId}`;
    if (seenReports.has(key)) {
      return `Duplicate report ID ${rep.reportId} for ${rep.direction}`;
    }
    seenReports.add(key);
  }
  const lastBit = config.reports.map(() => -1);
  const seenSemantics = new Set<HidSemantic>();
  for (let i = 0; i < config.fields.length; i++) {
    const f = config.fields[i]!;
    if (f.reportIdx >= config.reports.length) {
      return `Field ${i} references invalid report ${f.reportIdx}`;
    }
    const rep = config.reports[f.reportIdx]!;
    if (f.bitOffset >= rep.bitCount) {
      return `Field ${i} bit offset ${f.bitOffset} exceeds report bit count ${rep.bitCount}`;
    }
    if (f.bitOffset <= lastBit[f.reportIdx]!) {
      return `Field ${i} bit offset ${f.bitOffset} overlaps or is out of order`;
    }
    lastBit[f.reportIdx] = f.bitOffset;
    if (f.usagePage === 0 || f.usage === 0) {
      return `Field ${i} must have non-zero usage page and usage`;
    }
    if (f.flags & HID_FLAG_CONSTANT) {
      return `Field ${i} flags ${formatHex(f.flags)} must be Data (bit 0 clear)`;
    }
    if (f.semantic !== "none") {
      const def = semanticDefaults[f.semantic];
      if (!def || def.direction !== rep.direction) {
        return `Semantic "${f.semantic}" is invalid for ${rep.direction} report`;
      }
      if (seenSemantics.has(f.semantic)) {
        return `Duplicate semantic "${f.semantic}"`;
      }
      seenSemantics.add(f.semantic);
    }
  }
  const desc = buildHidReportDescriptor(config);
  if (desc.length === 0 || desc.length > HID_DESCRIPTOR_MAX_BYTES) {
    return `Compiled descriptor exceeds ${HID_DESCRIPTOR_MAX_BYTES} bytes`;
  }
  return undefined;
}

function normalizeName(name: string): string {
  return name.toLowerCase().replace(/[_ -]+/g, "");
}

function parseUint16(value: unknown, label: string): number {
  let num: number;
  if (typeof value === "number" && Number.isInteger(value)) {
    num = value;
  } else if (typeof value === "string") {
    const trimmed = value.trim();
    if (/^0x[0-9a-f]+$/i.test(trimmed)) num = Number.parseInt(trimmed, 16);
    else if (/^\d+$/.test(trimmed)) num = Number.parseInt(trimmed, 10);
    else throw new Error(`${label}: invalid 16-bit integer "${trimmed}"`);
  } else {
    throw new Error(`${label}: expected integer or hex string`);
  }
  if (!Number.isInteger(num) || num < 0 || num > 0xffff) {
    throw new Error(`${label}: value ${num} must be 0x0000–0xFFFF`);
  }
  return num;
}

function parseFlags(value: unknown, label: string): number {
  if (typeof value === "string") {
    const trimmed = value.trim().toLowerCase();
    if (trimmed === "abs" || trimmed === "absolute") return 0x02;
    if (trimmed === "rel" || trimmed === "relative") return 0x06;
    const parsed = /^0x[0-9a-f]+$/i.test(trimmed)
      ? Number.parseInt(trimmed, 16)
      : /^\d+$/.test(trimmed)
        ? Number.parseInt(trimmed, 10)
        : Number.NaN;
    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 0xff) {
      throw new Error(`${label}: invalid flags "${value}" (use "abs", "rel", or byte like "0x06")`);
    }
    return parsed;
  }
  if (typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 0xff) {
    return value;
  }
  throw new Error(`${label}: invalid flags`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseCollectionPair(raw: unknown): HidCollectionDef {
  if (Array.isArray(raw)) {
    if (raw.length !== 2) throw new Error("collection must be [usagePage, usage]");
    return {
      usagePage: parseUint16(raw[0], "collection usage page"),
      usage: parseUint16(raw[1], "collection usage"),
    };
  }
  if (isRecord(raw)) {
    const page = raw.page !== undefined ? raw.page : raw.usagePage;
    return {
      usagePage: parseUint16(page, "collection usage page"),
      usage: parseUint16(raw.usage, "collection usage"),
    };
  }
  throw new Error("collection must be [usagePage, usage] or {page, usage}");
}

type ParsedUsageSpec = { usagePage: number; usage: number; flags?: number };

function parseUsageSpec(raw: unknown, label: string): ParsedUsageSpec {
  if (Array.isArray(raw)) {
    if (raw.length !== 2 && raw.length !== 3) {
      throw new Error(`${label}: must be [usagePage, usage] or [usagePage, usage, "rel"|"abs"|flags]`);
    }
    const spec: ParsedUsageSpec = {
      usagePage: parseUint16(raw[0], `${label} usage page`),
      usage: parseUint16(raw[1], `${label} usage`),
    };
    if (raw.length === 3) spec.flags = parseFlags(raw[2], `${label} flags`);
    return spec;
  }
  if (isRecord(raw)) {
    const page = raw.page !== undefined ? raw.page : raw.usagePage;
    const spec: ParsedUsageSpec = {
      usagePage: parseUint16(page, `${label} usage page`),
      usage: parseUint16(raw.usage, `${label} usage`),
    };
    const flagVal = raw.flags !== undefined ? raw.flags : raw.mode;
    if (flagVal !== undefined) spec.flags = parseFlags(flagVal, `${label} flags`);
    return spec;
  }
  throw new Error(`${label}: must be [page, usage, mode?] or {page, usage, mode?, flags?}`);
}

function resolveSemantic(name: string, dir: HidDirection): HidSemantic {
  const norm = normalizeName(name);
  if (dir === "input") {
    switch (norm) {
      case "hookswitch": return "hook";
      case "phonemute": return "mute";
      case "drop": return "drop";
      case "programmablebutton": return "hangup";
      case "button1": return "button1";
      case "button2": return "button2";
      case "button3": return "button3";
      case "button4": return "button4";
    }
  } else {
    switch (norm) {
      case "ring": return "ring";
      case "offhook": return "offHook";
      case "mute": return "muteLed";
    }
  }
  return "none";
}

export function parseHidConfigJson(rawText: string): HidConfig {
  let doc: unknown;
  try {
    doc = JSON.parse(rawText);
  } catch (error) {
    throw new Error(`Invalid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (!isRecord(doc)) throw new Error("HID config must be a JSON object");

  const allowedKeys = new Set(["collection", "map", "usages", "input", "output", "collections"]);
  for (const key of Object.keys(doc)) {
    if (!allowedKeys.has(key)) throw new Error(`Unknown field "${key}"`);
  }
  if (doc.collections !== undefined && (doc.input !== undefined || doc.output !== undefined || doc.collection !== undefined)) {
    throw new Error("Use either top-level collection/input/output or collections[], not both");
  }

  const rawMap = new Map<string, ParsedUsageSpec>();
  const normMap = new Map<string, ParsedUsageSpec>();
  const mergeMap = (src: unknown, label: string) => {
    if (src === undefined) return;
    if (!isRecord(src)) throw new Error(`"${label}" must be an object`);
    for (const [k, v] of Object.entries(src)) {
      const spec = parseUsageSpec(v, `${label}[${k}]`);
      rawMap.set(k, spec);
      normMap.set(normalizeName(k), spec);
    }
  };
  mergeMap(doc.usages, "usages");
  mergeMap(doc.map, "map");

  const lookupUsage = (name: string, dir: HidDirection, sem: HidSemantic): { usagePage: number; usage: number; flags: number } => {
    const direct = rawMap.get(name) ?? normMap.get(normalizeName(name));
    if (direct) {
      return {
        usagePage: direct.usagePage,
        usage: direct.usage,
        flags: direct.flags ?? semanticDefaults[sem]?.flags ?? 0x02,
      };
    }
    if (sem !== "none") {
      for (const [k, spec] of rawMap.entries()) {
        if (resolveSemantic(k, dir) === sem) {
          return {
            usagePage: spec.usagePage,
            usage: spec.usage,
            flags: spec.flags ?? semanticDefaults[sem]!.flags,
          };
        }
      }
      const def = semanticDefaults[sem]!;
      return { usagePage: def.usagePage, usage: def.usage, flags: def.flags };
    }
    throw new Error(`Unknown usage "${name}" (define it in "map")`);
  };

  const collectionsRaw = doc.collections !== undefined
    ? doc.collections
    : [{ usage: doc.collection, input: doc.input, output: doc.output }];
  if (!Array.isArray(collectionsRaw)) throw new Error('"collections" must be an array');

  const collections: HidCollectionDef[] = [];
  const reports: HidReportDef[] = [];
  const fields: HidFieldDef[] = [];

  const addReports = (colIdx: number, dir: HidDirection, reportObj: unknown) => {
    if (reportObj === undefined) return;
    if (!isRecord(reportObj)) throw new Error(`"${dir}" must be an object mapping reportId to bit array`);
    const entries = Object.entries(reportObj).map(([k, v]) => {
      const trimmed = k.trim();
      const id = /^0x[0-9a-f]+$/i.test(trimmed)
        ? Number.parseInt(trimmed, 16)
        : /^\d+$/.test(trimmed)
          ? Number.parseInt(trimmed, 10)
          : Number.NaN;
      if (!Number.isInteger(id) || id < 0 || id > 255) {
        throw new Error(`Invalid report ID "${k}" (must be 0–255)`);
      }
      return { id, bits: v };
    });
    entries.sort((a, b) => a.id - b.id);
    for (let i = 1; i < entries.length; i++) {
      if (entries[i]!.id === entries[i - 1]!.id) {
        throw new Error(`Duplicate report ID ${entries[i]!.id}`);
      }
    }
    for (const { id, bits } of entries) {
      if (!Array.isArray(bits) || bits.length === 0) {
        throw new Error(`Report ID ${id} must be a non-empty array of bit names or null`);
      }
      const reportIdx = reports.length;
      reports.push({ collectionIdx: colIdx, reportId: id, direction: dir, bitCount: bits.length });
      bits.forEach((entry, bitOffset) => {
        if (entry === null || entry === "") return;
        if (typeof entry !== "string") {
          throw new Error(`Report ID ${id} bit ${bitOffset}: expected string or null`);
        }
        const name = entry.trim();
        if (!name) return;
        const semantic = resolveSemantic(name, dir);
        const spec = lookupUsage(name, dir, semantic);
        fields.push({
          reportIdx,
          bitOffset,
          semantic,
          flags: spec.flags,
          usagePage: spec.usagePage,
          usage: spec.usage,
        });
      });
    }
  };

  collectionsRaw.forEach((colItem, ci) => {
    if (!isRecord(colItem)) throw new Error(`Collection ${ci} must be an object`);
    const usageRaw = colItem.usage !== undefined ? colItem.usage : colItem.collection;
    const colDef = usageRaw !== undefined ? parseCollectionPair(usageRaw) : { usagePage: 0x0b, usage: 0x01 };
    collections.push(colDef);
    addReports(ci, "input", colItem.input);
    addReports(ci, "output", colItem.output);
  });

  const config: HidConfig = { collections, reports, fields };
  const err = validateHidConfig(config);
  if (err) throw new Error(err);
  return config;
}

export function hidConfigHasSemantic(config: HidConfig | undefined, semantic: HidSemantic): boolean {
  return !!config?.fields.some(field => field.semantic === semantic);
}

export function isDefaultHidConfig(config: HidConfig): boolean {
  return hidConfigsEqual(config, defaultHidConfig(false));
}

export function buildHidReportDescriptor(config: HidConfig): Uint8Array {
  const out: number[] = [];
  const emitUsagePage = (page: number) => {
    if (page <= 0xff) out.push(0x05, page);
    else out.push(0x06, page & 0xff, page >> 8);
  };
  const emitUsage = (usage: number) => {
    if (usage <= 0xff) out.push(0x09, usage);
    else out.push(0x0a, usage & 0xff, usage >> 8);
  };
  let globalsEmitted = false;
  let currentReportId = -1;
  let currentCount = -1;
  let currentUsagePage = -1;

  for (let ci = 0; ci < config.collections.length; ci++) {
    const col = config.collections[ci]!;
    emitUsagePage(col.usagePage);
    currentUsagePage = col.usagePage;
    emitUsage(col.usage);
    out.push(0xa1, 0x01);

    for (let ri = 0; ri < config.reports.length; ri++) {
      const rep = config.reports[ri]!;
      if (rep.collectionIdx !== ci) continue;
      if (rep.reportId !== 0 && rep.reportId !== currentReportId) {
        out.push(0x85, rep.reportId);
        currentReportId = rep.reportId;
      }
      if (!globalsEmitted) {
        out.push(0x15, 0x00, 0x25, 0x01, 0x75, 0x01);
        globalsEmitted = true;
      }
      const mainTag = rep.direction === "output" ? 0x91 : 0x81;
      const rf = config.fields.filter(f => f.reportIdx === ri).sort((a, b) => a.bitOffset - b.bitOffset);
      let cursor = 0;
      for (let idx = 0; idx < rf.length;) {
        const first = rf[idx]!;
        if (first.bitOffset > cursor) {
          const gap = first.bitOffset - cursor;
          if (currentCount !== gap) {
            out.push(0x95, gap);
            currentCount = gap;
          }
          out.push(mainTag, 0x01);
          cursor = first.bitOffset;
        }
        let run = 1;
        while (idx + run < rf.length) {
          const next = rf[idx + run]!;
          if (next.bitOffset !== cursor + run || next.usagePage !== first.usagePage || next.flags !== first.flags) {
            break;
          }
          run++;
        }
        if (currentUsagePage !== first.usagePage) {
          emitUsagePage(first.usagePage);
          currentUsagePage = first.usagePage;
        }
        if (run === 1) {
          if (currentCount !== 1) {
            out.push(0x95, 1);
            currentCount = 1;
          }
          emitUsage(first.usage);
        } else {
          for (let k = 0; k < run; k++) emitUsage(rf[idx + k]!.usage);
          if (currentCount !== run) {
            out.push(0x95, run);
            currentCount = run;
          }
        }
        out.push(mainTag, first.flags);
        cursor += run;
        idx += run;
      }
      const padded = Math.ceil(rep.bitCount / 8) * 8;
      if (padded > cursor) {
        const pad = padded - cursor;
        if (currentCount !== pad) {
          out.push(0x95, pad);
          currentCount = pad;
        }
        out.push(mainTag, 0x01);
      }
    }
    out.push(0xc0);
  }
  return Uint8Array.from(out);
}

export function formatHex(value: number): string {
  const digits = value > 0xff ? 4 : 2;
  return `0x${value.toString(16).toUpperCase().padStart(digits, "0")}`;
}

export function formatUsagePageName(page: number): string {
  if (page === 0x01) return "Generic Desktop";
  if (page === 0x08) return "LED";
  if (page === 0x09) return "Button";
  if (page === 0x0b) return "Telephony";
  if (page === 0x0c) return "Consumer";
  if (page >= 0xff00) return "Vendor";
  return "Custom";
}

export function formatUsageName(page: number, usage: number): string {
  if (page === 0x0b) {
    const names: Record<number, string> = {
      0x01: "Phone",
      0x05: "Headset",
      0x07: "Programmable Button",
      0x20: "Hook Switch",
      0x21: "Flash",
      0x24: "Redial",
      0x26: "Drop",
      0x2f: "Phone Mute",
    };
    return names[usage] ?? formatHex(usage);
  }
  if (page === 0x08) {
    const names: Record<number, string> = {
      0x09: "Mute",
      0x17: "Off-Hook",
      0x18: "Ring",
      0x20: "Hold",
    };
    return names[usage] ?? formatHex(usage);
  }
  if (page === 0x09) return `Button ${usage}`;
  return formatHex(usage);
}

export function formatHidFlags(direction: HidDirection, flags: number): string {
  const tag = direction === "output" ? "0x91" : "0x81";
  const prefix = direction === "output" ? "Output" : "Input";
  const parts = [
    flags & 0x01 ? "Const" : "Data",
    flags & 0x02 ? "Var" : "Arr",
    flags & 0x04 ? "Rel" : "Abs",
  ];
  if (flags & 0x20) parts.push("NoPref");
  if (flags & 0x40) parts.push("Null");
  return `${prefix} (${parts.join(", ")}) (${tag}, ${formatHex(flags)})`;
}

export function formatDescriptorHex(bytes: Uint8Array): string {
  return [...bytes].map(b => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");
}

function formatInlineArraysJson(value: unknown, indent = 0): string {
  const pad = "  ".repeat(indent);
  const childPad = "  ".repeat(indent + 1);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const isPrimitiveArray = value.every(item => item === null || typeof item !== "object");
    if (isPrimitiveArray) {
      return `[ ${value.map(item => JSON.stringify(item)).join(", ")} ]`;
    }
    return `[\n${value.map(item => `${childPad}${formatInlineArraysJson(item, indent + 1)}`).join(",\n")}\n${pad}]`;
  }
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return "{}";
    return `{\n${entries.map(([k, v]) => `${childPad}${JSON.stringify(k)}: ${formatInlineArraysJson(v, indent + 1)}`).join(",\n")}\n${pad}}`;
  }
  return JSON.stringify(value);
}

export const hidSemanticNames: Readonly<Record<Exclude<HidSemantic, "none">, string>> = {
  hook: "HookSwitch",
  mute: "PhoneMute",
  drop: "Drop",
  hangup: "ProgrammableButton",
  button1: "Button1",
  button2: "Button2",
  button3: "Button3",
  button4: "Button4",
  ring: "Ring",
  offHook: "OffHook",
  muteLed: "Mute",
};

export function hidConfigToJson(config: HidConfig): string {
  const fieldName = (idx: number, f: HidFieldDef) =>
    f.semantic === "none" ? `custom_${idx + 1}` : hidSemanticNames[f.semantic];
  const flagLabel = (flags: number) => flags === 0x02 ? "abs" : flags === 0x06 ? "rel" : formatHex(flags);
  const map: Record<string, string[]> = {};
  config.fields.forEach((f, idx) => {
    const entry = [formatHex(f.usagePage), formatHex(f.usage)];
    if (f.flags !== 0x02 || f.semantic === "mute") entry.push(flagLabel(f.flags));
    map[fieldName(idx, f)] = entry;
  });
  const buildDir = (colIdx: number, dir: HidDirection) => {
    const out: Record<string, (string | null)[]> = {};
    config.reports.forEach((rep, ri) => {
      if (rep.collectionIdx !== colIdx || rep.direction !== dir) return;
      const bits: (string | null)[] = Array.from({ length: rep.bitCount }, () => null);
      config.fields.forEach((f, fi) => {
        if (f.reportIdx === ri) bits[f.bitOffset] = fieldName(fi, f);
      });
      out[String(rep.reportId)] = bits;
    });
    return out;
  };
  if (config.collections.length === 1) {
    const col = config.collections[0]!;
    const input = buildDir(0, "input");
    const output = buildDir(0, "output");
    const obj: Record<string, unknown> = {
      collection: [formatHex(col.usagePage), formatHex(col.usage)],
      map,
    };
    if (Object.keys(input).length > 0) obj.input = input;
    if (Object.keys(output).length > 0) obj.output = output;
    return formatInlineArraysJson(obj);
  }
  const collections = config.collections.map((col, ci) => {
    const input = buildDir(ci, "input");
    const output = buildDir(ci, "output");
    const item: Record<string, unknown> = { usage: [formatHex(col.usagePage), formatHex(col.usage)] };
    if (Object.keys(input).length > 0) item.input = input;
    if (Object.keys(output).length > 0) item.output = output;
    return item;
  });
  return formatInlineArraysJson({ map, collections });
}
