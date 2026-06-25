"use client";

import {
  Dropdown,
  Field,
  Label,
  MessageBar,
  MessageBarBody,
  Option,
  Text,
  Textarea,
  makeStyles,
  mergeClasses,
  tokens,
} from "@fluentui/react-components";
import { useSchema } from "@/context/SchemaContext";
import { useThemeMode } from "@/context/ThemeModeContext";
import { JSON_TEMPLATES } from "@/lib/templates";
import { fonts, palette } from "@/lib/theme/palette";
import { usePanelStyles } from "@/lib/theme/styles";

const useStyles = makeStyles({
  templateField: {
    flexShrink: 0,
  },
  editorSection: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    minHeight: 0,
    gap: "6px",
  },
  editorLabel: {
    flexShrink: 0,
    color: tokens.colorNeutralForeground1,
    fontWeight: 600,
    fontSize: "0.8125rem",
  },
  textareaShell: {
    flex: 1,
    minHeight: 0,
    display: "flex",
    flexDirection: "column",
    borderRadius: "12px",
    overflow: "hidden",
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    ":focus-within": {
      borderTopColor: palette.emerald,
      borderRightColor: palette.emerald,
      borderBottomColor: palette.emerald,
      borderLeftColor: palette.emerald,
      boxShadow: "0 0 0 2px rgba(16, 185, 129, 0.22)",
    },
  },
  textareaRoot: {
    flex: 1,
    minHeight: 0,
    height: "100%",
    width: "100%",
    border: "none",
    backgroundColor: "transparent",
    borderRadius: 0,
    padding: 0,
    boxShadow: "none",
  },
  textareaInner: {
    width: "100%",
    height: "100%",
    minHeight: "100%",
    flex: 1,
    fontFamily: fonts.mono,
    fontSize: "0.8125rem",
    lineHeight: 1.65,
    padding: "12px 14px",
    border: "none",
    outline: "none",
    resize: "none",
    boxSizing: "border-box",
    overflow: "auto",
  },
  optionTitle: {
    color: tokens.colorNeutralForeground1,
    fontWeight: 600,
  },
  optionDescription: {
    color: tokens.colorNeutralForeground2,
    fontSize: "0.8125rem",
  },
  errorBar: {
    flexShrink: 0,
  },
});

export function JsonEditor() {
  const panel = usePanelStyles();
  const styles = useStyles();
  const { colors } = useThemeMode();
  const { rawJson, parseError, activeTemplateId, setRawJson, loadTemplate } =
    useSchema();

  return (
    <div className={panel.root}>
      <div className={panel.header} data-tour="json-editor">
        <Text className={panel.title}>JSON Input</Text>
        <Text className={panel.subtitle}>
          Paste a JSON data instance or load a template to see the UI appear instantly.
        </Text>
      </div>

      <Field label="Load Template" className={styles.templateField}>
        <Dropdown
          appearance="outline"
          placeholder="Choose a template..."
          selectedOptions={activeTemplateId ? [activeTemplateId] : []}
          onOptionSelect={(_, data) => {
            if (data.optionValue) {
              loadTemplate(data.optionValue);
            }
          }}
        >
          {JSON_TEMPLATES.map((template) => (
            <Option key={template.id} value={template.id} text={template.label}>
              <Text className={styles.optionTitle} block>
                {template.label}
              </Text>
              <Text className={styles.optionDescription} block>
                {template.description}
              </Text>
            </Option>
          ))}
        </Dropdown>
      </Field>

      {parseError && (
        <MessageBar className={styles.errorBar} intent="error">
          <MessageBarBody>{parseError}</MessageBarBody>
        </MessageBar>
      )}

      <div className={styles.editorSection}>
        <Label className={styles.editorLabel} htmlFor="json-data-input">
          JSON Data
        </Label>
        <div
          className={styles.textareaShell}
          style={{ backgroundColor: colors.codeBg }}
        >
          <Textarea
            id="json-data-input"
            className={styles.textareaRoot}
            textarea={{
              className: mergeClasses(styles.textareaInner),
              style: {
                color: colors.codeText,
                backgroundColor: colors.codeBg,
                caretColor: colors.accent,
              },
            }}
            value={rawJson}
            resize="none"
            onChange={(_, data) => setRawJson(data.value)}
          />
        </div>
      </div>
    </div>
  );
}
