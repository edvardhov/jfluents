"use client";

import {
  MessageBar,
  MessageBarBody,
  Text,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { useSchema } from "@/context/SchemaContext";
import { SchemaRenderer } from "./SchemaRenderer";
import { usePanelStyles, useSurfaceStyles } from "@/lib/theme/styles";

const useStyles = makeStyles({
  content: {
    flex: 1,
    minHeight: 0,
    overflowY: "auto",
    paddingRight: "4px",
  },
  emptyState: {
    padding: "24px",
    borderRadius: "14px",
    border: `1px dashed ${tokens.colorNeutralStroke1}`,
    color: tokens.colorNeutralForeground2,
    textAlign: "center",
  },
});

export function PreviewPanel() {
  const panel = usePanelStyles();
  const surface = useSurfaceStyles();
  const styles = useStyles();
  const { formData, parseError } = useSchema();

  return (
    <div className={panel.root}>
      <div className={panel.header} data-tour="preview">
        <Text className={panel.title}>Generated UI</Text>
        <Text className={panel.subtitle}>
          Interactive Microsoft Fluent UI v9 components mapped from your JSON data types and $ui directives.
        </Text>
      </div>

      <div className={styles.content}>
        {parseError ? (
          <MessageBar intent="warning">
            <MessageBarBody>
              Fix the JSON on the left to preview the generated UI.
            </MessageBarBody>
          </MessageBar>
        ) : formData !== null ? (
          <div className={surface.card}>
            <SchemaRenderer value={formData} />
          </div>
        ) : (
          <Text className={styles.emptyState}>No valid JSON to render.</Text>
        )}
      </div>
    </div>
  );
}
