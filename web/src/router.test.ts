import { describe, expect, test } from "bun:test";
import { formatRoute, parseRoute, sameRoute } from "./router";

describe("hash router", () => {
  test("returns null for empty hash so initial onboarding fallback applies", () => {
    expect(parseRoute("")).toBeNull();
    expect(parseRoute("#")).toBeNull();
  });

  test("parses and formats overview, devices, stream, and flash routes", () => {
    expect(parseRoute("#/")).toEqual({ page: "overview" });
    expect(parseRoute("#/overview")).toEqual({ page: "overview" });
    expect(parseRoute("#/devices")).toEqual({ page: "devices" });
    expect(parseRoute("#/devices/")).toEqual({ page: "devices" });
    expect(parseRoute("#/stream")).toEqual({ page: "stream" });
    expect(parseRoute("#/flash")).toEqual({ page: "flash" });
    expect(parseRoute("#/flash/sticks3")).toEqual({ page: "flash", board: "sticks3" });
    expect(parseRoute("#/flash/ESP32S31/")).toEqual({ page: "flash", board: "esp32s31" });
    expect(parseRoute("#/flash/unknown")).toEqual({ page: "flash" });
    expect(parseRoute("#/nonexistent")).toEqual({ page: "overview" });

    expect(formatRoute({ page: "overview" })).toBe("#/");
    expect(formatRoute({ page: "devices" })).toBe("#/devices");
    expect(formatRoute({ page: "stream" })).toBe("#/stream");
    expect(formatRoute({ page: "flash" })).toBe("#/flash");
    expect(formatRoute({ page: "flash", board: "pico" })).toBe("#/flash/pico");
  });

  test("compares routes accurately including flash board sub-routes", () => {
    expect(sameRoute({ page: "stream" }, { page: "stream" })).toBe(true);
    expect(sameRoute({ page: "flash" }, { page: "flash", board: "esp32" })).toBe(false);
    expect(sameRoute({ page: "flash", board: "esp32" }, { page: "flash", board: "esp32" })).toBe(true);
  });
});
