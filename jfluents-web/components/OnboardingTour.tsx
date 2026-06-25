"use client";

import { useCallback, useLayoutEffect, useState, type CSSProperties } from "react";
import { Button } from "@fluentui/react-components";
import { TOUR_STEPS, useOnboarding } from "@/context/OnboardingContext";
import { useThemeMode } from "@/context/ThemeModeContext";
import { fonts, palette } from "@/lib/theme/palette";

const CARD_WIDTH = 340;
const VIEWPORT_PAD = 16;
const HOLE_PAD = 10;
const OVERLAY = "rgba(15, 23, 42, 0.62)";

interface HighlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function toHighlightRect(rect: DOMRect): HighlightRect {
  return {
    top: Math.max(0, rect.top - HOLE_PAD),
    left: Math.max(0, rect.left - HOLE_PAD),
    width: rect.width + HOLE_PAD * 2,
    height: rect.height + HOLE_PAD * 2,
  };
}

function SpotlightShade({
  rect,
  onDismiss,
}: {
  rect: HighlightRect;
  onDismiss: () => void;
}) {
  const { top, left, width, height } = rect;

  const panelStyle: CSSProperties = {
    position: "fixed",
    backgroundColor: OVERLAY,
    pointerEvents: "auto",
    zIndex: 10000,
  };

  return (
    <>
      <div style={{ ...panelStyle, top: 0, left: 0, right: 0, height: top }} onClick={onDismiss} aria-hidden />
      <div style={{ ...panelStyle, top, left: 0, width: left, height }} onClick={onDismiss} aria-hidden />
      <div style={{ ...panelStyle, top, left: left + width, right: 0, height }} onClick={onDismiss} aria-hidden />
      <div style={{ ...panelStyle, top: top + height, left: 0, right: 0, bottom: 0 }} onClick={onDismiss} aria-hidden />
    </>
  );
}

export function OnboardingTour() {
  const { tourStep, nextTourStep, prevTourStep, endTour } = useOnboarding();
  const { mode } = useThemeMode();
  const [highlight, setHighlight] = useState<HighlightRect | null>(null);

  const step = tourStep !== null ? TOUR_STEPS[tourStep] : null;
  const isLast = tourStep !== null && tourStep >= TOUR_STEPS.length - 1;
  const isLight = mode === "light";

  const measureTarget = useCallback(() => {
    if (!step) return;

    const el = document.querySelector<HTMLElement>(step.target);
    if (!el) {
      setHighlight(null);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      setHighlight(toHighlightRect(rect));
    }
  }, [step]);

  useLayoutEffect(() => {
    if (tourStep === null || !step) {
      setHighlight(null);
      return;
    }

    measureTarget();
    const raf = window.requestAnimationFrame(measureTarget);
    const timer = window.setTimeout(measureTarget, 300);

    window.addEventListener("resize", measureTarget);
    window.addEventListener("scroll", measureTarget, true);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("resize", measureTarget);
      window.removeEventListener("scroll", measureTarget, true);
    };
  }, [tourStep, step, measureTarget]);

  if (tourStep === null || !step) {
    return null;
  }

  const cardStyle: CSSProperties = {
    position: "fixed",
    bottom: VIEWPORT_PAD,
    left: "50%",
    transform: "translateX(-50%)",
    width: CARD_WIDTH,
    maxWidth: `calc(100vw - ${VIEWPORT_PAD * 2}px)`,
    padding: "18px 20px",
    borderRadius: 16,
    backgroundColor: isLight ? palette.white : palette.slate800,
    color: isLight ? palette.slate900 : palette.slate50,
    border: `1px solid ${isLight ? palette.slate200 : palette.slate700}`,
    boxShadow: "0 20px 48px rgba(0, 0, 0, 0.35)",
    zIndex: 10002,
    pointerEvents: "auto",
    fontFamily: fonts.body,
  };

  const ringStyle: CSSProperties = highlight
    ? {
        position: "fixed",
        top: highlight.top,
        left: highlight.left,
        width: highlight.width,
        height: highlight.height,
        borderRadius: 12,
        pointerEvents: "none",
        zIndex: 10001,
        boxShadow: `
          0 0 0 3px ${palette.emeraldSoft},
          0 0 0 7px rgba(16, 185, 129, 0.35),
          0 0 28px rgba(16, 185, 129, 0.5)
        `,
      }
    : {};

  return (
    <div
      role="presentation"
      style={{ position: "fixed", inset: 0, zIndex: 10000, pointerEvents: "none" }}
    >
      {highlight && (
        <>
          <SpotlightShade rect={highlight} onDismiss={endTour} />
          <div style={ringStyle} />
        </>
      )}

      <div style={cardStyle} role="dialog" aria-labelledby="tour-title" aria-describedby="tour-body">
        <p
          style={{
            margin: "0 0 10px",
            fontSize: 12,
            color: isLight ? palette.slate500 : palette.slate300,
          }}
        >
          Step {tourStep + 1} of {TOUR_STEPS.length}
        </p>
        <h2
          id="tour-title"
          style={{
            margin: "0 0 8px",
            fontFamily: fonts.display,
            fontSize: 17,
            fontWeight: 700,
            lineHeight: 1.3,
          }}
        >
          {step.title}
        </h2>
        <p
          id="tour-body"
          style={{
            margin: "0 0 16px",
            fontSize: 14,
            lineHeight: 1.55,
            color: isLight ? palette.slate500 : palette.slate300,
          }}
        >
          {step.body}
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
          }}
        >
          <Button appearance="subtle" size="small" onClick={endTour}>
            Skip
          </Button>
          <div style={{ display: "flex", gap: 8 }}>
            {tourStep > 0 && (
              <Button appearance="secondary" size="small" onClick={prevTourStep}>
                Back
              </Button>
            )}
            {isLast ? (
              <Button appearance="primary" size="small" onClick={endTour}>
                Done
              </Button>
            ) : (
              <Button appearance="primary" size="small" onClick={nextTourStep}>
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
