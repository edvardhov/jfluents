"use client";

import { useState } from "react";
import { Spinner, Text, Tooltip, makeStyles, mergeClasses } from "@fluentui/react-components";
import {
  CodeRegular,
  OpenRegular,
  QuestionCircleRegular,
  WeatherMoonRegular,
  WeatherSunnyRegular,
} from "@fluentui/react-icons";
import { useSchema } from "@/context/SchemaContext";
import { useOnboarding } from "@/context/OnboardingContext";
import { useThemeMode } from "@/context/ThemeModeContext";
import { useDataProvider, EXPORT_MODE_LABELS, type BackendMode } from "@/lib/data-provider";
import { useAppToast } from "@/lib/app-toast";
import { stripDirectives } from "@/lib/types";
import { FLUENT_UI_GALLERY } from "@/lib/fluent-docs";
import { fonts, palette, type ThemeMode } from "@/lib/theme/palette";
import { PydanticDialog } from "./PydanticDialog";

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    height: "56px",
    padding: "0 clamp(16px, 3vw, 24px)",
    flexShrink: 0,
    overflow: "hidden",
  },
  rootLight: {
    backgroundColor: palette.white,
    borderBottom: `1px solid ${palette.slate200}`,
  },
  rootDark: {
    backgroundColor: palette.slate900,
    borderBottom: `1px solid ${palette.slate800}`,
  },
  brand: {
    display: "flex",
    flexDirection: "row",
    alignItems: "baseline",
    gap: "10px",
    minWidth: 0,
    flexShrink: 1,
  },
  brandTitle: {
    fontFamily: fonts.display,
    fontSize: "1.05rem",
    fontWeight: 700,
    letterSpacing: "-0.03em",
    lineHeight: 1,
    whiteSpace: "nowrap",
  },
  brandTitleLight: {
    color: palette.slate900,
  },
  brandTitleDark: {
    color: palette.slate50,
  },
  brandDivider: {
    width: "1px",
    height: "14px",
    flexShrink: 0,
    display: "none",
    [`@media (min-width: 720px)`]: {
      display: "block",
    },
  },
  brandDividerLight: {
    backgroundColor: palette.slate200,
  },
  brandDividerDark: {
    backgroundColor: palette.slate700,
  },
  brandSubtitle: {
    fontFamily: fonts.body,
    color: palette.slate500,
    fontSize: "0.8125rem",
    lineHeight: 1,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "none",
    [`@media (min-width: 720px)`]: {
      display: "block",
    },
  },
  actions: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "10px",
    flexShrink: 0,
  },
  actionsTray: {
    display: "flex",
    alignItems: "center",
    gap: "2px",
    padding: "3px",
    borderRadius: "10px",
  },
  actionsTrayLight: {
    backgroundColor: palette.slate100,
    border: `1px solid ${palette.slate200}`,
  },
  actionsTrayDark: {
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    border: `1px solid rgba(255, 255, 255, 0.07)`,
  },
  themeButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    border: "none",
    minWidth: "30px",
    width: "30px",
    height: "30px",
    borderRadius: "7px",
    cursor: "pointer",
    padding: 0,
  },
  themeButtonLight: {
    color: palette.slate700,
    ":hover": {
      backgroundColor: palette.slate200,
      color: palette.slate900,
    },
  },
  themeButtonDark: {
    color: palette.slate300,
    ":hover": {
      backgroundColor: "rgba(255, 255, 255, 0.08)",
      color: palette.slate50,
    },
  },
  trayDivider: {
    width: "1px",
    height: "18px",
    margin: "0 2px",
    flexShrink: 0,
  },
  trayDividerLight: {
    backgroundColor: palette.slate200,
  },
  trayDividerDark: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  segmented: {
    display: "flex",
    alignItems: "center",
    gap: "2px",
    padding: "2px",
    borderRadius: "7px",
  },
  segment: {
    fontFamily: fonts.body,
    fontSize: "0.6875rem",
    fontWeight: 600,
    letterSpacing: "0.02em",
    textTransform: "uppercase",
    padding: "5px 10px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "transparent",
    cursor: "pointer",
    lineHeight: 1,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, color, box-shadow",
    transitionDuration: "150ms",
    transitionTimingFunction: "ease",
  },
  segmentLight: {
    color: palette.slate500,
    ":hover": {
      color: palette.slate700,
    },
  },
  segmentDark: {
    color: palette.slate500,
    ":hover": {
      color: palette.slate300,
    },
  },
  segmentActiveLight: {
    backgroundColor: palette.white,
    color: palette.slate900,
    boxShadow: "0 1px 3px rgba(15, 23, 42, 0.12)",
    ":hover": {
      color: palette.slate900,
    },
  },
  segmentActiveDark: {
    backgroundColor: palette.slate800,
    color: palette.slate50,
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.25)",
    ":hover": {
      color: palette.slate50,
    },
  },
  segmentUnavailableLight: {
    color: palette.slate500,
    ":hover": {
      color: palette.slate700,
    },
  },
  segmentUnavailableDark: {
    color: palette.slate500,
    ":hover": {
      color: palette.slate300,
    },
  },
  segmentActiveFullStackLight: {
    backgroundColor: "rgba(16, 185, 129, 0.12)",
    color: palette.emeraldHover,
    boxShadow: `0 0 0 1px rgba(16, 185, 129, 0.25)`,
    ":hover": {
      color: palette.emeraldHover,
    },
  },
  segmentActiveFullStackDark: {
    backgroundColor: "rgba(16, 185, 129, 0.18)",
    color: palette.emeraldSoft,
    boxShadow: "0 0 0 1px rgba(52, 211, 153, 0.25)",
    ":hover": {
      color: palette.emeraldSoft,
    },
  },
  exportButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    fontFamily: fonts.body,
    fontWeight: 600,
    height: "32px",
    minHeight: "32px",
    fontSize: "0.8125rem",
    whiteSpace: "nowrap",
    borderRadius: "8px",
    backgroundColor: palette.emerald,
    color: palette.white,
    border: "none",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.15)",
    cursor: "pointer",
    padding: "0 12px",
    ":hover": {
      backgroundColor: palette.emeraldHover,
    },
    ":active": {
      backgroundColor: palette.emeraldPressed,
    },
    ":disabled": {
      backgroundColor: palette.slate300,
      color: palette.slate500,
      boxShadow: "none",
      cursor: "not-allowed",
    },
  },
  exportButtonDark: {
    ":disabled": {
      backgroundColor: palette.slate700,
      color: palette.slate500,
    },
  },
  iconLink: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    fontFamily: fonts.body,
    fontSize: "0.6875rem",
    fontWeight: 600,
    letterSpacing: "0.02em",
    textTransform: "uppercase",
    textDecoration: "none",
    padding: "5px 8px",
    borderRadius: "5px",
    lineHeight: 1,
    whiteSpace: "nowrap",
  },
  iconLinkLight: {
    color: palette.slate500,
    ":hover": {
      backgroundColor: palette.slate200,
      color: palette.slate700,
    },
  },
  iconLinkDark: {
    color: palette.slate500,
    ":hover": {
      backgroundColor: "rgba(255, 255, 255, 0.08)",
      color: palette.slate300,
    },
  },
});

function themeClass(mode: ThemeMode, light: string, dark: string) {
  return mode === "light" ? light : dark;
}

export function Toolbar() {
  const styles = useStyles();
  const { formData, parseError } = useSchema();
  const { mode, toggleMode } = useThemeMode();
  const { openWelcome } = useOnboarding();
  const {
    mode: backendMode,
    provider,
    setMode: setBackendMode,
    backendAvailability,
    refreshBackendAvailability,
  } = useDataProvider();
  const [isExporting, setIsExporting] = useState(false);
  const [pydanticCode, setPydanticCode] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { showError } = useAppToast();
  const isLight = mode === "light";

  const notifyExportError = (message: string) => {
    showError("Export unavailable", message);
  };

  const handleExportModeChange = (nextMode: BackendMode) => {
    setBackendMode(nextMode);

    if (nextMode === "full-stack" && backendAvailability.state !== "available") {
      if (backendAvailability.state === "checking") {
        void refreshBackendAvailability().then((availability) => {
          if (availability.state !== "available" && availability.message) {
            notifyExportError(availability.message);
          }
        });
        return;
      }
      if (backendAvailability.message) {
        notifyExportError(backendAvailability.message);
      }
    }
  };

  const handleExport = async () => {
    if (!formData || parseError) return;

    if (backendMode === "full-stack") {
      const availability =
        backendAvailability.state === "checking"
          ? await refreshBackendAvailability()
          : backendAvailability;

      if (availability.state !== "available") {
        notifyExportError(
          availability.message ??
            (availability.state === "not-configured"
              ? "Backend export is not configured for this deployment."
              : "Backend server is not reachable."),
        );
        return;
      }
    }

    setIsExporting(true);

    try {
      const code = await provider.generatePydantic(stripDirectives(formData), {
        modelName: "JFluentsModel",
      });
      setPydanticCode(code);
      setDialogOpen(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Export failed unexpectedly";
      showError("Export failed", message);
    } finally {
      setIsExporting(false);
    }
  };

  const backendUnavailable =
    backendAvailability.state !== "available" &&
    backendAvailability.state !== "checking";

  const backendSelectedUnavailable =
    backendMode === "full-stack" && backendUnavailable;

  const backendTooltip =
    backendAvailability.state === "available"
      ? EXPORT_MODE_LABELS["full-stack"].description
      : backendAvailability.message ??
        (backendAvailability.state === "checking"
          ? "Checking backend availability…"
          : EXPORT_MODE_LABELS["full-stack"].description);

  return (
    <>
      <header
        className={mergeClasses(
          styles.root,
          themeClass(mode, styles.rootLight, styles.rootDark)
        )}
      >
        <div className={styles.brand}>
          <Text
            className={mergeClasses(
              styles.brandTitle,
              themeClass(mode, styles.brandTitleLight, styles.brandTitleDark)
            )}
          >
            jfluents
          </Text>
          <span
            className={mergeClasses(
              styles.brandDivider,
              themeClass(mode, styles.brandDividerLight, styles.brandDividerDark)
            )}
            aria-hidden
          />
          <Text className={styles.brandSubtitle}>JSON to Fluent UI</Text>
        </div>

        <div className={styles.actions} data-tour="toolbar">
          <div
            className={mergeClasses(
              styles.actionsTray,
              themeClass(mode, styles.actionsTrayLight, styles.actionsTrayDark)
            )}
          >
            <Tooltip
              content={isLight ? "Switch to dark theme" : "Switch to light theme"}
              relationship="label"
            >
              <button
                type="button"
                className={mergeClasses(
                  styles.themeButton,
                  themeClass(mode, styles.themeButtonLight, styles.themeButtonDark)
                )}
                onClick={toggleMode}
                aria-label="Toggle color theme"
              >
                {isLight ? <WeatherMoonRegular fontSize={18} /> : <WeatherSunnyRegular fontSize={18} />}
              </button>
            </Tooltip>

            <Tooltip content="Help & onboarding" relationship="label">
              <button
                type="button"
                className={mergeClasses(
                  styles.themeButton,
                  themeClass(mode, styles.themeButtonLight, styles.themeButtonDark)
                )}
                onClick={openWelcome}
                aria-label="Open help and onboarding"
              >
                <QuestionCircleRegular fontSize={18} />
              </button>
            </Tooltip>

            <a
              href={FLUENT_UI_GALLERY.href}
              target="_blank"
              rel="noopener noreferrer"
              className={mergeClasses(
                styles.iconLink,
                themeClass(mode, styles.iconLinkLight, styles.iconLinkDark)
              )}
              aria-label="Open Fluent UI documentation"
            >
              Fluent UI
              <OpenRegular fontSize={12} />
            </a>

            <span
              className={mergeClasses(
                styles.trayDivider,
                themeClass(mode, styles.trayDividerLight, styles.trayDividerDark)
              )}
              aria-hidden
            />

            <div className={styles.segmented} role="radiogroup" aria-label="Python export source">
              <Tooltip
                content={EXPORT_MODE_LABELS.demo.description}
                relationship="description"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={backendMode === "demo"}
                  className={mergeClasses(
                    styles.segment,
                    themeClass(mode, styles.segmentLight, styles.segmentDark),
                    backendMode === "demo" &&
                      themeClass(mode, styles.segmentActiveLight, styles.segmentActiveDark)
                  )}
                  onClick={() => handleExportModeChange("demo")}
                >
                  {EXPORT_MODE_LABELS.demo.short}
                </button>
              </Tooltip>
              <Tooltip content={backendTooltip} relationship="description">
                <button
                  type="button"
                  role="radio"
                  aria-checked={backendMode === "full-stack"}
                  className={mergeClasses(
                    styles.segment,
                    themeClass(mode, styles.segmentLight, styles.segmentDark),
                    backendSelectedUnavailable &&
                      themeClass(
                        mode,
                        styles.segmentUnavailableLight,
                        styles.segmentUnavailableDark
                      ),
                    backendMode === "full-stack" &&
                      (backendSelectedUnavailable
                        ? themeClass(mode, styles.segmentActiveLight, styles.segmentActiveDark)
                        : themeClass(
                            mode,
                            styles.segmentActiveFullStackLight,
                            styles.segmentActiveFullStackDark
                          ))
                  )}
                  onClick={() => handleExportModeChange("full-stack")}
                >
                  {EXPORT_MODE_LABELS["full-stack"].short}
                </button>
              </Tooltip>
            </div>
          </div>

          <button
            type="button"
            className={mergeClasses(
              styles.exportButton,
              !isLight && styles.exportButtonDark
            )}
            disabled={!formData || !!parseError || isExporting}
            onClick={handleExport}
          >
            {isExporting ? <Spinner size="tiny" /> : <CodeRegular fontSize={16} />}
            Export to Python
          </button>
        </div>
      </header>

      <PydanticDialog
        open={dialogOpen}
        code={pydanticCode}
        mode={backendMode as BackendMode}
        onOpenChange={(_, data) => setDialogOpen(data.open)}
      />
    </>
  );
}
