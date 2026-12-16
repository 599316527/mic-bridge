import { useDarkTheme } from "./theme";

export function useGlassCardLook() {
  const dark = useDarkTheme();
  return {
    tint: dark ? 0.44 : 0.52,
    blur: 12,
  };
}
