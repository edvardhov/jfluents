"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Text,
  Textarea,
  makeStyles,
  mergeClasses,
  tokens,
} from "@fluentui/react-components";
import { CopyRegular } from "@fluentui/react-icons";
import { EXPORT_MODE_LABELS, type BackendMode } from "@/lib/data-provider";
import { useThemeMode } from "@/context/ThemeModeContext";
import { fonts } from "@/lib/theme/palette";

const useStyles = makeStyles({
  surface: {
    maxWidth: "min(920px, 96vw)",
    width: "100%",
    backgroundColor: tokens.colorNeutralBackground1,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRadius: "18px",
  },
  title: {
    fontFamily: fonts.display,
    color: tokens.colorNeutralForeground1,
    fontWeight: 700,
  },
  codeRoot: {
    width: "100%",
    minHeight: "min(360px, 50vh)",
    borderRadius: "14px",
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    overflow: "hidden",
  },
  codeInner: {
    width: "100%",
    minHeight: "min(360px, 50vh)",
    fontFamily: fonts.mono,
    fontSize: "0.8125rem",
    lineHeight: 1.65,
    padding: "14px 16px",
    border: "none",
    outline: "none",
    resize: "vertical",
    boxSizing: "border-box",
  },
  modeBadge: {
    color: tokens.colorNeutralForeground2,
    marginBottom: "8px",
    fontWeight: 600,
  },
  actions: {
    flexWrap: "wrap",
    gap: "8px",
  },
});

interface PydanticDialogProps {
  open: boolean;
  code: string | null;
  mode: BackendMode;
  onOpenChange: (event: unknown, data: { open: boolean }) => void;
}

export function PydanticDialog({
  open,
  code,
  mode,
  onOpenChange,
}: PydanticDialogProps) {
  const styles = useStyles();
  const { colors } = useThemeMode();

  const handleCopy = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogSurface className={styles.surface}>
        <DialogBody>
          <DialogTitle className={styles.title}>Generated Pydantic Model</DialogTitle>
          <DialogContent>
            <Text className={styles.modeBadge} size={200}>
              Source: {EXPORT_MODE_LABELS[mode].source}
            </Text>
            <Textarea
              className={styles.codeRoot}
              readOnly
              value={code ?? ""}
              resize="vertical"
              textarea={{
                className: mergeClasses(styles.codeInner),
                style: {
                  color: colors.codeText,
                  backgroundColor: colors.codeBg,
                },
              }}
            />
          </DialogContent>
          <DialogActions className={styles.actions}>
            <Button
              appearance="secondary"
              onClick={() => onOpenChange(null, { open: false })}
            >
              Close
            </Button>
            <Button appearance="primary" icon={<CopyRegular />} onClick={handleCopy}>
              Copy to Clipboard
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}
