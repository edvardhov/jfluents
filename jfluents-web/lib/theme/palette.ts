export const palette = {
  emerald: "#10b981",
  emeraldHover: "#059669",
  emeraldPressed: "#047857",
  emeraldSoft: "#34d399",
  slate950: "#020617",
  slate900: "#0f172a",
  slate800: "#1e293b",
  slate700: "#334155",
  slate500: "#64748b",
  slate300: "#cbd5e1",
  slate200: "#e2e8f0",
  slate100: "#f1f5f9",
  slate50: "#f8fafc",
  white: "#ffffff",
  red: "#ef4444",
  amber: "#f59e0b",
} as const;

export type ThemeMode = "light" | "dark";

export const breakpoints = {
  tablet: "960px",
  desktop: "1280px",
} as const;

export const fonts = {
  display: "var(--font-sora), 'Segoe UI', sans-serif",
  body: "var(--font-sora), 'Segoe UI', sans-serif",
  mono: "var(--font-plex-mono), 'Consolas', monospace",
} as const;

export interface SemanticColors {
  canvas: string;
  surface: string;
  surfaceHover: string;
  surfaceRaised: string;
  chrome: string;
  chromeMuted: string;
  chromeText: string;
  text: string;
  textMuted: string;
  textSubtle: string;
  accent: string;
  accentHover: string;
  accentMuted: string;
  border: string;
  borderStrong: string;
  codeBg: string;
  codeText: string;
  codeBorder: string;
  tagBg: string;
  tagText: string;
  tagBorder: string;
  focusRing: string;
  shadow: string;
}

export function getSemanticColors(mode: ThemeMode): SemanticColors {
  if (mode === "light") {
    return {
      canvas: palette.slate50,
      surface: palette.white,
      surfaceHover: "rgba(15, 23, 42, 0.04)",
      surfaceRaised: palette.white,
      chrome: palette.slate900,
      chromeMuted: "rgba(255, 255, 255, 0.08)",
      chromeText: palette.slate50,
      text: palette.slate900,
      textMuted: palette.slate500,
      textSubtle: "rgba(15, 23, 42, 0.55)",
      accent: palette.emerald,
      accentHover: palette.emeraldHover,
      accentMuted: "rgba(16, 185, 129, 0.12)",
      border: palette.slate200,
      borderStrong: palette.slate300,
      codeBg: palette.slate900,
      codeText: palette.slate100,
      codeBorder: palette.slate700,
      tagBg: palette.slate100,
      tagText: palette.slate700,
      tagBorder: palette.slate200,
      focusRing: palette.emerald,
      shadow: "rgba(15, 23, 42, 0.08)",
    };
  }

  return {
    canvas: palette.slate950,
    surface: palette.slate900,
    surfaceHover: "rgba(255, 255, 255, 0.04)",
    surfaceRaised: palette.slate800,
    chrome: palette.slate950,
    chromeMuted: "rgba(255, 255, 255, 0.06)",
    chromeText: palette.slate100,
    text: palette.slate100,
    textMuted: palette.slate300,
    textSubtle: "rgba(241, 245, 249, 0.55)",
    accent: palette.emeraldSoft,
    accentHover: palette.emerald,
    accentMuted: "rgba(52, 211, 153, 0.14)",
    border: palette.slate700,
    borderStrong: palette.slate800,
    codeBg: palette.slate950,
    codeText: palette.slate100,
    codeBorder: palette.slate700,
    tagBg: palette.slate800,
    tagText: palette.slate100,
    tagBorder: palette.slate700,
    focusRing: palette.emeraldSoft,
    shadow: "rgba(0, 0, 0, 0.35)",
  };
}
