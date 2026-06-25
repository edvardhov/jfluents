"use client";

import {
  Group,
  Panel,
  Separator,
  useDefaultLayout,
} from "react-resizable-panels";
import { JsonEditor } from "@/components/JsonEditor";
import { PreviewPanel } from "@/components/PreviewPanel";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import {
  breakpoints,
  resizeGripClassNames,
  resizeHandleClassNames,
  useResizeHandleStyles,
  useResponsiveStyles,
} from "@/lib/theme/styles";

const PANEL_IDS = ["json-input", "generated-ui"] as const;

export function ResizableSplit() {
  const responsive = useResponsiveStyles();
  const handleStyles = useResizeHandleStyles();
  const isTabletUp = useMediaQuery(`(min-width: ${breakpoints.tablet})`);
  const orientation = isTabletUp ? "horizontal" : "vertical";
  const layoutId = `jfluents-split-${orientation}`;

  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: layoutId,
    panelIds: [...PANEL_IDS],
  });

  return (
    <Group
      key={orientation}
      id={layoutId}
      orientation={orientation}
      className={responsive.splitShell}
      defaultLayout={defaultLayout}
      onLayoutChanged={onLayoutChanged}
    >
      <Panel
        id={PANEL_IDS[0]}
        defaultSize={48}
        minSize={25}
        className={responsive.panel}
      >
        <JsonEditor />
      </Panel>

      <Separator
        className={resizeHandleClassNames(
          handleStyles,
          orientation === "horizontal" ? "horizontal" : "vertical"
        )}
      >
        <span
          className={resizeGripClassNames(
            handleStyles,
            orientation === "horizontal" ? "horizontal" : "vertical"
          )}
          aria-hidden
        />
      </Separator>

      <Panel
        id={PANEL_IDS[1]}
        defaultSize={52}
        minSize={25}
        className={responsive.panel}
      >
        <PreviewPanel />
      </Panel>
    </Group>
  );
}

export function ResizableSplitFallback() {
  const responsive = useResponsiveStyles();

  return (
    <div className={responsive.splitFallback}>
      <section className={responsive.panel}>
        <JsonEditor />
      </section>
      <section className={responsive.panel}>
        <PreviewPanel />
      </section>
    </div>
  );
}
