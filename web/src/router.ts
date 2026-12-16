import type { SerialFirmwareBoard } from "./firmware-version";

export type FlashBoard = SerialFirmwareBoard | "pico";
export type NavTab = "overview" | "devices" | "stream";
export type AppPage = NavTab | "flash";

export type AppRoute =
  | { readonly page: "overview" }
  | { readonly page: "devices" }
  | { readonly page: "stream" }
  | { readonly page: "flash"; readonly board?: FlashBoard };

const flashBoards = new Set<string>(["esp32", "esp32-classic", "esp32s31", "sticks3", "pico"]);

function isFlashBoard(value: string): value is FlashBoard {
  return flashBoards.has(value);
}

/** Parse a location.hash string into a typed AppRoute, or null when no explicit route is present. */
export function parseRoute(hash: string): AppRoute | null {
  const cleaned = hash.replace(/^#/, "").trim();
  if (!cleaned) return null;
  const segments = cleaned
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean)
    .map(segment => segment.toLowerCase());

  if (segments.length === 0 || segments[0] === "overview") {
    return { page: "overview" };
  }
  if (segments[0] === "devices") {
    return { page: "devices" };
  }
  if (segments[0] === "stream") {
    return { page: "stream" };
  }
  if (segments[0] === "flash") {
    const board = segments[1];
    return board && isFlashBoard(board) ? { page: "flash", board } : { page: "flash" };
  }
  return { page: "overview" };
}

/** Serialize an AppRoute into a clean static-server-safe URL hash. */
export function formatRoute(route: AppRoute): string {
  switch (route.page) {
    case "overview":
      return "#/";
    case "devices":
      return "#/devices";
    case "stream":
      return "#/stream";
    case "flash":
      return route.board ? `#/flash/${route.board}` : "#/flash";
  }
}

export function sameRoute(a: AppRoute, b: AppRoute): boolean {
  if (a.page !== b.page) return false;
  if (a.page === "flash" && b.page === "flash") return a.board === b.board;
  return true;
}

export function resolveInitialRoute(defaultPage: "overview" | "devices"): AppRoute {
  if (typeof window === "undefined") return { page: defaultPage };
  const parsed = parseRoute(window.location.hash);
  if (parsed) return parsed;
  const fallback: AppRoute = { page: defaultPage };
  window.history.replaceState(null, "", formatRoute(fallback));
  return fallback;
}

export function pushRoute(route: AppRoute, options?: { readonly replace?: boolean }): void {
  if (typeof window === "undefined") return;
  const targetHash = formatRoute(route);
  if (window.location.hash === targetHash) return;
  if (options?.replace) {
    window.history.replaceState(null, "", targetHash);
  } else {
    window.history.pushState(null, "", targetHash);
  }
}
