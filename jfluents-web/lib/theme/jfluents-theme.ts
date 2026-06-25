import {
  type BrandVariants,
  type Theme,
  createDarkTheme,
  createLightTheme,
} from "@fluentui/react-components";
import { fonts, palette, type ThemeMode } from "./palette";

const brandRamp: BrandVariants = {
  10: palette.slate950,
  20: "#042f2e",
  30: "#064e3b",
  40: "#065f46",
  50: "#047857",
  60: palette.emeraldPressed,
  70: palette.emeraldHover,
  80: palette.emerald,
  90: palette.emeraldSoft,
  100: "#6ee7b7",
  110: "#a7f3d0",
  120: "#d1fae5",
  130: "#ecfdf5",
  140: "#f0fdf4",
  150: "#f7fee7",
  160: palette.white,
};

export function createJfluentsTheme(mode: ThemeMode): Theme {
  const base =
    mode === "light" ? createLightTheme(brandRamp) : createDarkTheme(brandRamp);

  const shared: Partial<Theme> = {
    colorBrandBackground: palette.emerald,
    colorBrandBackgroundHover: palette.emeraldHover,
    colorBrandBackgroundPressed: palette.emeraldPressed,
    colorBrandBackgroundSelected: palette.emerald,
    colorBrandForeground1: palette.white,
    colorCompoundBrandBackground: palette.emerald,
    colorCompoundBrandBackgroundHover: palette.emeraldHover,
    colorCompoundBrandBackgroundPressed: palette.emeraldPressed,
    colorCompoundBrandForeground1: palette.white,
    colorBrandStroke1: palette.emerald,
    colorBrandStroke2: palette.emeraldHover,
    colorPaletteRedBackground1: "rgba(239, 68, 68, 0.12)",
    colorPaletteRedForeground1: palette.red,
    colorPaletteRedBorder1: palette.red,
    colorPaletteYellowBackground1: "rgba(245, 158, 11, 0.14)",
    colorPaletteYellowForeground1: palette.amber,
    colorPaletteYellowBorder1: palette.amber,
    colorPaletteGreenBackground1: "rgba(16, 185, 129, 0.14)",
    colorPaletteGreenForeground1: palette.emerald,
    fontFamilyBase: fonts.body,
    fontFamilyMonospace: fonts.mono,
    fontFamilyNumeric: fonts.body,
  };

  if (mode === "light") {
    return {
      ...base,
      ...shared,
      colorBrandBackground2: "rgba(16, 185, 129, 0.12)",
      colorBrandForeground2: palette.emeraldHover,
      colorNeutralBackground1: palette.slate50,
      colorNeutralBackground1Hover: "rgba(15, 23, 42, 0.04)",
      colorNeutralBackground1Pressed: "rgba(15, 23, 42, 0.08)",
      colorNeutralBackground1Selected: "rgba(16, 185, 129, 0.1)",
      colorNeutralBackground2: palette.white,
      colorNeutralBackground2Hover: "rgba(15, 23, 42, 0.04)",
      colorNeutralBackground2Pressed: "rgba(15, 23, 42, 0.08)",
      colorNeutralBackground3: palette.slate100,
      colorNeutralBackground4: palette.slate200,
      colorNeutralBackground5: palette.slate700,
      colorNeutralBackground6: palette.slate900,
      colorNeutralForeground1: palette.slate900,
      colorNeutralForeground2: palette.slate500,
      colorNeutralForeground3: palette.slate700,
      colorNeutralForeground4: "rgba(15, 23, 42, 0.55)",
      colorNeutralStroke1: palette.slate200,
      colorNeutralStroke1Hover: palette.slate300,
      colorNeutralStroke2: palette.slate300,
      colorNeutralStrokeAccessible: palette.emerald,
    };
  }

  return {
    ...base,
    ...shared,
    colorBrandForeground2: palette.white,
    colorNeutralBackground1: palette.slate950,
    colorNeutralBackground1Hover: "rgba(255, 255, 255, 0.04)",
    colorNeutralBackground1Pressed: "rgba(255, 255, 255, 0.08)",
    colorNeutralBackground1Selected: "rgba(52, 211, 153, 0.16)",
    colorNeutralBackground2: palette.slate900,
    colorNeutralBackground2Hover: "rgba(255, 255, 255, 0.06)",
    colorNeutralBackground2Pressed: "rgba(255, 255, 255, 0.1)",
    colorNeutralBackground3: palette.slate800,
    colorNeutralBackground4: palette.slate700,
    colorNeutralBackground5: palette.slate700,
    colorNeutralBackground6: palette.slate950,
    colorNeutralForeground1: palette.slate100,
    colorNeutralForeground2: palette.slate300,
    colorNeutralForeground3: palette.emeraldSoft,
    colorNeutralForeground4: "rgba(241, 245, 249, 0.55)",
    colorNeutralStroke1: palette.slate700,
    colorNeutralStroke1Hover: palette.emeraldSoft,
    colorNeutralStroke2: palette.slate800,
    colorNeutralStrokeAccessible: palette.emeraldSoft,
  };
}
