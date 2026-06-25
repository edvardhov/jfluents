"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Link,
  Text,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { OpenRegular } from "@fluentui/react-icons";
import { useOnboarding } from "@/context/OnboardingContext";
import {
  FLUENT_UI_DOC_LINKS,
  UI_CHEAT_SHEET,
} from "@/lib/fluent-docs";
import { fonts, palette } from "@/lib/theme/palette";

const useStyles = makeStyles({
  surface: {
    maxWidth: "560px",
    width: "min(560px, calc(100vw - 32px))",
    maxHeight: "min(640px, calc(100dvh - 48px))",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  body: {
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    overflow: "hidden",
  },
  content: {
    flex: 1,
    minHeight: 0,
    overflowY: "auto",
    paddingRight: "4px",
  },
  lead: {
    color: tokens.colorNeutralForeground2,
    lineHeight: 1.6,
    marginBottom: "4px",
  },
  section: {
    marginTop: "18px",
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontWeight: 700,
    fontSize: "0.9375rem",
    marginBottom: "8px",
    color: tokens.colorNeutralForeground1,
  },
  steps: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    margin: 0,
    paddingLeft: "20px",
    color: tokens.colorNeutralForeground2,
    lineHeight: 1.5,
    fontSize: "0.875rem",
  },
  cheatGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  cheatRow: {
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRadius: "10px",
    padding: "8px 10px",
    backgroundColor: tokens.colorNeutralBackground2,
  },
  cheatHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    marginBottom: "4px",
  },
  cheatControl: {
    fontWeight: 600,
    fontSize: "0.8125rem",
    color: palette.emeraldHover,
  },
  cheatExample: {
    fontFamily: fonts.mono,
    fontSize: "0.6875rem",
    lineHeight: 1.45,
    color: tokens.colorNeutralForeground2,
    wordBreak: "break-word",
  },
  docLinks: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  docLinkRow: {
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRadius: "10px",
    padding: "10px 12px",
    backgroundColor: tokens.colorNeutralBackground2,
    transitionProperty: "border-color, background-color",
    transitionDuration: "150ms",
    transitionTimingFunction: "ease",
    ":hover": {
      borderTopColor: palette.emerald,
      borderRightColor: palette.emerald,
      borderBottomColor: palette.emerald,
      borderLeftColor: palette.emerald,
      backgroundColor: "rgba(16, 185, 129, 0.06)",
    },
  },
  docLinkHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
    minWidth: 0,
  },
  docLinkTitle: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "0.8125rem",
    fontWeight: 600,
    minWidth: 0,
    flex: 1,
    lineHeight: 1.4,
    wordBreak: "break-word",
  },
  docLinkDescription: {
    display: "block",
    marginTop: "4px",
    fontSize: "0.75rem",
    lineHeight: 1.45,
    color: tokens.colorNeutralForeground2,
  },
  docLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "0.8125rem",
    flexShrink: 0,
  },
  actions: {
    flexShrink: 0,
    paddingTop: "8px",
    borderTop: `1px solid ${tokens.colorNeutralStroke2}`,
  },
});

export function OnboardingDialog() {
  const styles = useStyles();
  const { welcomeOpen, closeWelcome, startTour } = useOnboarding();

  if (!welcomeOpen) {
    return null;
  }

  return (
    <Dialog open={welcomeOpen} onOpenChange={(_, data) => !data.open && closeWelcome()}>
      <DialogSurface className={styles.surface}>
        <DialogBody className={styles.body}>
          <DialogTitle>Welcome to jfluents</DialogTitle>
          <DialogContent className={styles.content}>
            <Text className={styles.lead} block>
              jfluents turns JSON into interactive Microsoft Fluent UI v9 forms.
              Paste a data instance, edit the live preview, and export as Pydantic.
            </Text>

            <div className={styles.section}>
              <Text className={styles.sectionTitle} block>
                How it works
              </Text>
              <ol className={styles.steps}>
                <li>Paste JSON or load a template in the left panel.</li>
                <li>
                  Plain types map automatically: strings to Input, numbers to
                  SpinButton, booleans to Switch, nested objects to Cards or
                  Accordions.
                </li>
                <li>
                  Add <code>$ui</code> on any object to pick a Fluent UI control
                  — Dropdown, Combobox, Radio, Slider, and more.
                </li>
                <li>
                  Export to Python for a typed backend model (Browser stub or FastAPI backend).
                </li>
              </ol>
            </div>

            <div className={styles.section}>
              <Text className={styles.sectionTitle} block>
                $ui directive cheat sheet
              </Text>
              <div className={styles.cheatGrid}>
                {UI_CHEAT_SHEET.map((entry) => (
                  <div key={entry.control} className={styles.cheatRow}>
                    <div className={styles.cheatHeader}>
                      <Text className={styles.cheatControl}>
                        {entry.control} → {entry.fluentComponent}
                      </Text>
                      <Link
                        href={entry.docHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.docLink}
                      >
                        Docs <OpenRegular fontSize={14} />
                      </Link>
                    </div>
                    <Text className={styles.cheatExample} block>
                      {entry.example}
                    </Text>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.section}>
              <Text className={styles.sectionTitle} block>
                Learn Fluent UI
              </Text>
              <div className={styles.docLinks}>
                {FLUENT_UI_DOC_LINKS.map((link) => (
                  <div key={link.href} className={styles.docLinkRow}>
                    <div className={styles.docLinkHeader}>
                      <Link
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.docLinkTitle}
                      >
                        {link.label}
                        <OpenRegular fontSize={14} />
                      </Link>
                    </div>
                    {link.description ? (
                      <Text className={styles.docLinkDescription} block>
                        {link.description}
                      </Text>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
          <DialogActions className={styles.actions}>
            <Button appearance="secondary" onClick={startTour}>
              Take the tour
            </Button>
            <Button appearance="primary" onClick={closeWelcome}>
              Get started
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}
