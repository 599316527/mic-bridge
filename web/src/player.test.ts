import { afterAll, beforeAll, beforeEach, expect, mock, spyOn, test } from "bun:test";
import type { AudioConnection, AudioStatus } from "./api";
import * as deviceModule from "./devices";
import * as pcm from "./pcm";
import * as storage from "./playlist-storage";
import * as streams from "./track-stream";

type TrackAudio = ReturnType<typeof streams.createTrackAudio>;
type TrackEvents = Parameters<typeof streams.createTrackStream>[3];
const audios: TrackAudio[] = [];
const runs: { audio: TrackAudio; events: TrackEvents; stream: ReturnType<typeof streams.createTrackStream> }[] = [];
const status: AudioStatus = {
  session: 1, state: "idle", error: "", total: 0, received: 0, played: 0, buffered: 0,
  capacity: 4194304, prefill: 1, underruns: 0, usb_active: false, mtu: 0,
  sampleRate: 48000, result: 0, link_ready: true,
};
const link: AudioConnection = {
  sampleRate: 48000, channels: 2, supportsSampleRate: true, supportsChannels: true,
  firmwareVersion: "0.3.1", deviceName: undefined, rename: undefined, restart: undefined,
  readAudio: async () => status, control: async () => status, sendPacket: async () => {}, close: async () => {},
};
let updateDevices: Parameters<typeof deviceModule.createDevices>[0];
const deviceSpy = spyOn(deviceModule, "createDevices").mockImplementation(update => {
  updateDevices = update;
  return {
    add: async () => {}, remove: async () => {}, rename: async () => {}, restart: async () => true,
    setFormat: async () => {}, refreshLiveStatus: async () => {}, setPairingCode: async () => {}, setMicMode: async () => {}, setHidConfig: async () => {}, restoreUsb: async () => {}, reconnect: async () => {}, setAutoReconnect: () => {}, connection: () => link,
  };
});
const readSpy = spyOn(storage, "readPlaylist").mockResolvedValue([]);
const writeSpy = spyOn(storage, "writePlaylist").mockResolvedValue();
const durationSpy = spyOn(pcm, "readAudioDuration").mockResolvedValue(100);
const audioSpy = spyOn(streams, "createTrackAudio").mockImplementation(file => {
  const audio = {
    file, get: async () => { throw new Error("Unexpected decoding in player sequencing test"); },
    preload: mock(async () => {}), close: mock(() => {}),
  };
  audios.push(audio);
  return audio;
});
const streamSpy = spyOn(streams, "createTrackStream").mockImplementation((audio, autoplay, _compress, events) => {
  let started = autoplay;
  const stream = {
    started: () => started, sync: () => {}, start: () => { started = true; },
    seek: mock(() => {}),
    pausePlayback: async () => {}, close: mock(() => audio.close()),
  };
  runs.push({ audio, events, stream });
  return stream;
});
const originalStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
const preferences = new Map<string, string>();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true, value: { getItem: (key: string) => preferences.get(key) ?? null,
    setItem: (key: string, value: string) => { preferences.set(key, value); } },
});
const { player } = await import("./player");

beforeAll(async () => {
  updateDevices({ choosing: undefined, devices: [{
    id: "usb", kind: "usb", name: "Test device", suffix: undefined, supportsRestart: false,
    supportsSampleRate: true, supportsChannels: true, supportsStorage: false, board: "esp32s3",
    state: "online", error: "", firmwareVersion: "0.3.1", sampleRate: 48000, channels: 2,
  }] });
  await new Promise(resolve => setTimeout(resolve, 0));
});
beforeEach(async () => {
  await player.stop();
  await player.removeTracks();
  player.setPlaybackMode("none");
  runs.length = 0;
  audios.length = 0;
  writeSpy.mockClear();
  player.addFiles(["a.wav", "b.wav", "c.wav"].map(name => new File([], name)));
});
afterAll(async () => {
  await player.stop();
  for (const spy of [deviceSpy, readSpy, writeSpy, durationSpy, audioSpy, streamSpy]) spy.mockRestore();
  if (originalStorage) Object.defineProperty(globalThis, "localStorage", originalStorage);
  else Reflect.deleteProperty(globalThis, "localStorage");
});

function playing(played: number) {
  runs.at(-1)!.events.update({ phase: "playing", waveform: undefined,
    progress: { played, received: 100, total: 100, underrun: false } });
}

test.each([
  { mode: "none" as const, expected: undefined },
  { mode: "all" as const, expected: "a.wav" },
  { mode: "single" as const, expected: "c.wav" },
])("$mode handles the end of the final track", async ({ mode, expected }) => {
  player.setPlaybackMode(mode);
  await player.playTrack(player.snapshot().tracks[2]!.id);
  runs.at(-1)!.events.ended();
  const state = player.snapshot();
  expect(state.tracks.find(track => track.id === state.currentId)?.file.name).toBe(expected);
  if (!expected) expect(state.phase).toBe("done");
  else expect(runs.at(-1)!.stream.started()).toBe(true);
});

test("a row play starts the chosen track, then advances in table order", async () => {
  await player.playTrack(player.snapshot().tracks[1]!.id);
  expect(runs.at(-1)!.audio.file.name).toBe("b.wav");
  expect(runs.at(-1)!.stream.started()).toBe(true);
  runs.at(-1)!.events.ended();
  expect(runs.at(-1)!.audio.file.name).toBe("c.wav");
});

test("the next audio is preloaded only near the end and reused at the transition", () => {
  playing(94);
  expect(audios).toHaveLength(1);
  playing(95);
  const next = audios.at(-1)!;
  expect(next.file.name).toBe("b.wav");
  expect(next.preload).toHaveBeenCalledWith({ sampleRate: 48000, channels: 2 });
  playing(96);
  expect(audios).toHaveLength(2);
  runs.at(-1)!.events.ended();
  expect(runs.at(-1)!.audio).toBe(next);
  expect(next.close).not.toHaveBeenCalled();
});

test("reordering keeps the current audio and replaces the preloaded next track", () => {
  playing(95);
  const previous = audios.at(-1)!;
  const [first, second, third] = player.snapshot().tracks;
  player.reorder(third!.id, second!.id);
  expect(player.snapshot().tracks.map(track => track.file.name)).toEqual(["a.wav", "c.wav", "b.wav"]);
  expect(player.snapshot().currentId).toBe(first!.id);
  expect(previous.close).toHaveBeenCalledTimes(1);
  expect(audios.at(-1)!.file.name).toBe("c.wav");
  expect(writeSpy).toHaveBeenLastCalledWith(player.snapshot().tracks);
  runs.at(-1)!.events.ended();
  expect(runs.at(-1)!.audio.file.name).toBe("c.wav");
});

test("single repeat cancels upcoming preloading and repeats the current audio", () => {
  playing(95);
  const next = audios.at(-1)!;
  player.setPlaybackMode("single");
  expect(next.close).toHaveBeenCalledTimes(1);
  playing(99);
  expect(audios).toHaveLength(2);
  runs.at(-1)!.events.ended();
  expect(runs.at(-1)!.audio.file.name).toBe("a.wav");
});

test("bulk removing other tracks keeps playback and cancels their upcoming cache", async () => {
  playing(95);
  const next = audios.at(-1)!;
  const [first, second, third] = player.snapshot().tracks;
  await player.removeTracks([second!.id, third!.id]);
  expect(player.snapshot().tracks.map(track => track.id)).toEqual([first!.id]);
  expect(player.snapshot().currentId).toBe(first!.id);
  expect(player.snapshot().phase).toBe("playing");
  expect(next.close).toHaveBeenCalledTimes(1);
});

test("bulk removing the current track stops it and prepares the remaining first track", async () => {
  playing(95);
  const current = runs.at(-1)!;
  const [first, second, third] = player.snapshot().tracks;
  await player.removeTracks([first!.id, second!.id]);
  expect(current.stream.close).toHaveBeenCalledTimes(1);
  expect(player.snapshot().currentId).toBe(third!.id);
  expect(player.snapshot().phase).toBe("preloading");
  expect(runs.at(-1)!.stream.started()).toBe(false);
});

test("seeking keeps the current stream and cancels the upcoming track cache", () => {
  playing(95);
  const current = runs.at(-1)!;
  const next = audios.at(-1)!;
  player.seek(30);
  expect(current.stream.seek).toHaveBeenCalledWith(30);
  expect(current.stream.close).not.toHaveBeenCalled();
  expect(next.close).toHaveBeenCalledTimes(1);
  expect(player.snapshot().currentId).toBe(player.snapshot().tracks[0]!.id);
});

test("toggleStreamDevice selects and deselects streaming target devices without removing them", async () => {
  expect(player.snapshot().streamDeviceIds).toEqual(["usb"]);
  await player.toggleStreamDevice("usb");
  expect(player.snapshot().streamDeviceIds).toEqual([]);
  expect(player.snapshot().devices.map(d => d.id)).toEqual(["usb"]);
  await player.toggleStreamDevice("usb");
  expect(player.snapshot().streamDeviceIds).toEqual(["usb"]);
});

const { createElement } = await import("react");
const { renderToStaticMarkup } = await import("react-dom/server");
const { HidPanel, hidTargets } = await import("./hid-panel");
const { StreamView } = await import("./stream-view");
const { messages } = await import("./i18n");
const hidDevice: deviceModule.Device = {
  id: "usb:hid-test", kind: "usb", name: "MicBridge-Test", suffix: "Test",
  state: "online", error: "", board: "esp32s3", supportsHid: true,
  supportsRestart: false, supportsSampleRate: false, supportsChannels: false, supportsStorage: false,
  firmwareVersion: "0.3.2", sampleRate: 16000, channels: 1,
};

test.each([
  { label: "no devices", devices: [] },
  { label: "no HID support", devices: [{ ...hidDevice, supportsHid: false }] },
  { label: "disconnected HID device", devices: [{ ...hidDevice, state: "offline" as const }] },
])("HID panel stays hidden with $label", ({ devices }) => {
  const markup = renderToStaticMarkup(createElement(HidPanel, { devices }));
  expect(markup).not.toContain(messages.hid.connect);
  expect(markup).not.toContain(messages.hid.rotate);
  expect(markup).toBe("");
  expect(markup).not.toContain("<button");
});

test("HID panel renders before the first host status is read", () => {
  const markup = renderToStaticMarkup(createElement(HidPanel, { devices: [hidDevice] }));
  expect(markup).toContain(messages.hid.model);
  expect(markup).toContain(messages.hid.viewDefinition);
  expect(markup).not.toContain(messages.hid.waiting);
  expect(markup).not.toContain('role="status"');
  expect(markup.match(/<button\b/g)).toHaveLength(1);
});

const dualHidDevice = { ...hidDevice, hidTransports: ["usb", "bluetooth"] as const };
const secondHidDevice = { ...hidDevice, id: "usb:second", name: "MicBridge-Second", hidTransports: ["usb"] as const };

test("HID lists device and link in one select beneath the title and defaults to the first option", () => {
  const markup = renderToStaticMarkup(createElement(HidPanel, { devices: [dualHidDevice, secondHidDevice] }));
  expect(markup.match(/<select\b/g)).toHaveLength(1);
  expect(markup.indexOf("</h2>")).toBeLessThan(markup.indexOf("<select"));
  expect(markup).toContain(`value="${dualHidDevice.id}/usb" selected="">${dualHidDevice.name} · ${messages.hid.usbLink}</option>`);
  expect(markup).toContain(`${dualHidDevice.name} · ${messages.hid.bluetoothLink}</option>`);
  expect(markup).toContain(`${secondHidDevice.name} · ${messages.hid.usbLink}</option>`);
});

test("HID defaults to the first ready link and keeps an explicit choice on its device", () => {
  const devices = [dualHidDevice, secondHidDevice];
  const status = {
    ready: true, absoluteMute: false, ring: false, offHook: false, mute: false,
    leds: 0, reportId: 3, vid: 0x303a, pid: 0x4001,
  };
  const bluetooth = `${dualHidDevice.id}/bluetooth`;
  const usb = `${dualHidDevice.id}/usb`;
  const observed = new Map([
    [dualHidDevice.id, { status: { ...status, routes: { usb: false, bluetooth: true, active: "bluetooth" as const } } }],
    [secondHidDevice.id, { status }],
  ]);
  expect(hidTargets(devices, observed, "").target?.key).toBe(bluetooth);
  expect(hidTargets(devices, observed, usb).target?.key).toBe(bluetooth);
  expect(hidTargets(devices, observed, `${secondHidDevice.id}/usb`).target?.device.id).toBe(secondHidDevice.id);
  observed.set(dualHidDevice.id, { status: { ...status, routes: { usb: true, bluetooth: true, active: "bluetooth" } } });
  expect(hidTargets(devices, observed, "").target?.key).toBe(usb);
  expect(hidTargets(devices, observed, bluetooth).target?.key).toBe(bluetooth);
});

test("stream page hides HID controls with no connected device", () => {
  const markup = renderToStaticMarkup(createElement(StreamView, {
    state: { ...player.snapshot(), devices: [], streamDeviceIds: [], tracks: [] },
    versions: null, onAddFiles: () => {}, onConnect: () => {},
  }));
  expect(markup).not.toContain(messages.hid.title);
  expect(markup).not.toContain(messages.hid.connect);
  expect(markup).not.toContain(messages.hid.rotate);
  expect(markup).toContain(messages.addAudio);
  const sidebar = markup.slice(markup.indexOf("<aside"), markup.indexOf("</aside>"));
  expect(sidebar).not.toContain(messages.hid.title);
});

test("stream page shows HID below targets when a capable device is connected", () => {
  const markup = renderToStaticMarkup(createElement(StreamView, {
    state: { ...player.snapshot(), devices: [dualHidDevice, secondHidDevice], streamDeviceIds: [secondHidDevice.id], tracks: [] },
    versions: null, onAddFiles: () => {}, onConnect: () => {},
  }));
  const sidebar = markup.slice(markup.indexOf("<aside"), markup.indexOf("</aside>"));
  expect(sidebar).toContain(messages.hid.title);
  expect(sidebar.indexOf(messages.streamView.targetDevices)).toBeLessThan(sidebar.indexOf(messages.hid.title));
  expect(sidebar).toContain(`value="${dualHidDevice.id}/usb" selected=""`);
});
