import { makeStyles, mergeClasses, tokens } from "@fluentui/react-components";
import { breakpoints, fonts, palette } from "./palette";

export const usePanelStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    minHeight: 0,
    gap: "12px",
    padding: "clamp(14px, 2vw, 22px)",
    overflow: "hidden",
    backgroundColor: tokens.colorNeutralBackground1,
  },
  header: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    paddingLeft: "10px",
    borderLeft: `3px solid ${palette.emerald}`,
    flexShrink: 0,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: "1rem",
    fontWeight: 600,
    color: tokens.colorNeutralForeground1,
    letterSpacing: "-0.02em",
  },
  subtitle: {
    fontFamily: fonts.body,
    color: tokens.colorNeutralForeground2,
    fontSize: "0.8125rem",
    lineHeight: 1.5,
    maxWidth: "52ch",
  },
});

export const useSurfaceStyles = makeStyles({
  card: {
    backgroundColor: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRadius: "12px",
    boxShadow: `0 6px 20px rgba(15, 23, 42, 0.06)`,
    padding: "14px 16px",
  },
  accentBar: {
    height: "2px",
    width: "100%",
    background: `linear-gradient(90deg, ${palette.emerald}, ${palette.emeraldHover}, ${palette.slate900})`,
    flexShrink: 0,
  },
  errorBar: {
    flexShrink: 0,
  },
});

export const useResponsiveStyles = makeStyles({
  shell: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100dvh",
    height: "100dvh",
    overflow: "hidden",
    backgroundColor: tokens.colorNeutralBackground1,
  },
  splitShell: {
    flex: 1,
    minHeight: 0,
    overflow: "hidden",
  },
  splitFallback: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    minHeight: 0,
    overflow: "hidden",
    [`@media (min-width: ${breakpoints.tablet})`]: {
      flexDirection: "row",
    },
  },
  panel: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    height: "100%",
    minHeight: 0,
    minWidth: 0,
    overflow: "hidden",
    backgroundColor: tokens.colorNeutralBackground1,
  },
});

export const useResizeHandleStyles = makeStyles({
  handle: {
    position: "relative",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.colorNeutralBackground1,
    transitionProperty: "background-color",
    transitionDuration: "150ms",
    transitionTimingFunction: "ease",
    ":hover": {
      backgroundColor: tokens.colorNeutralBackground2,
    },
    ":active": {
      backgroundColor: "rgba(16, 185, 129, 0.12)",
    },
    ":hover > span": {
      backgroundColor: palette.emerald,
    },
    ":active > span": {
      backgroundColor: palette.emerald,
    },
  },
  horizontal: {
    width: "6px",
    cursor: "col-resize",
    borderLeft: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRight: `1px solid ${tokens.colorNeutralStroke1}`,
  },
  vertical: {
    height: "6px",
    cursor: "row-resize",
    borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
  },
  grip: {
    borderRadius: "999px",
    backgroundColor: tokens.colorNeutralStroke1,
    transitionProperty: "background-color",
    transitionDuration: "150ms",
    transitionTimingFunction: "ease",
  },
  gripHorizontal: {
    width: "3px",
    height: "28px",
  },
  gripVertical: {
    width: "28px",
    height: "3px",
  },
});

export function resizeHandleClassNames(
  styles: ReturnType<typeof useResizeHandleStyles>,
  direction: "horizontal" | "vertical"
) {
  return mergeClasses(
    styles.handle,
    direction === "horizontal" ? styles.horizontal : styles.vertical
  );
}

export function resizeGripClassNames(
  styles: ReturnType<typeof useResizeHandleStyles>,
  direction: "horizontal" | "vertical"
) {
  return mergeClasses(
    styles.grip,
    direction === "horizontal" ? styles.gripHorizontal : styles.gripVertical
  );
}

export { breakpoints };
