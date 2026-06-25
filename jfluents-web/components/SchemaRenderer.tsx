"use client";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Card,
  CardHeader,
  Field,
  Input,
  List,
  ListItem,
  SpinButton,
  Switch,
  Tag,
  TagGroup,
  Text,
  Textarea,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { useSchema } from "@/context/SchemaContext";
import {
  detectType,
  formatLabel,
  isUiDirective,
  pathToKey,
  type JsonPath,
  type JsonValue,
} from "@/lib/types";
import { fonts, palette } from "@/lib/theme/palette";
import { DirectiveField } from "./DirectiveField";

export const MAX_DEPTH = 20;
const LONG_STRING_THRESHOLD = 80;

const useStyles = makeStyles({
  field: {
    marginBottom: "14px",
  },
  nestedCard: {
    marginBottom: "12px",
    backgroundColor: tokens.colorNeutralBackground2,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRadius: "14px",
    padding: "10px 14px",
  },
  arrayItem: {
    marginBottom: "8px",
  },
  depthWarning: {
    color: tokens.colorPaletteRedForeground1,
    padding: "12px",
    fontWeight: 600,
  },
  tagGroup: {
    marginTop: "6px",
    marginBottom: "10px",
  },
  listItemContent: {
    width: "100%",
  },
  sectionTitle: {
    fontFamily: fonts.display,
    fontWeight: 700,
    fontSize: "1rem",
    color: tokens.colorNeutralForeground1,
    marginBottom: "8px",
    paddingBottom: "4px",
    borderBottom: `2px solid ${palette.emerald}`,
    display: "inline-block",
  },
  accordion: {
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    borderRadius: "14px",
    overflow: "hidden",
    backgroundColor: tokens.colorNeutralBackground1,
  },
  cardHeader: {
    color: tokens.colorNeutralForeground2,
  },
});

interface SchemaRendererProps {
  value: JsonValue;
  path?: JsonPath;
  depth?: number;
  label?: string;
}

export function SchemaRenderer({
  value,
  path = [],
  depth = 0,
  label,
}: SchemaRendererProps) {
  const styles = useStyles();
  const { updateValueAtPath } = useSchema();
  const type = detectType(value);
  const fieldKey = pathToKey(path);

  if (depth > MAX_DEPTH) {
    return (
      <Text className={styles.depthWarning}>
        Maximum nesting depth ({MAX_DEPTH}) exceeded at &quot;{fieldKey}&quot;
      </Text>
    );
  }

  const handleChange = (next: JsonValue) => {
    updateValueAtPath(path, next);
  };

  if (isUiDirective(value)) {
    return (
      <DirectiveField
        directive={value}
        label={label}
        path={path}
        onValueChange={(next) => updateValueAtPath([...path, "value"], next)}
      />
    );
  }

  switch (type) {
    case "string": {
      const str = value as string;
      const isLong = str.length > LONG_STRING_THRESHOLD || str.includes("\n");

      return (
        <Field
          className={styles.field}
          label={label ? formatLabel(label) : undefined}
        >
          {isLong ? (
            <Textarea
              appearance="outline"
              value={str}
              resize="vertical"
              onChange={(_, data) => handleChange(data.value)}
            />
          ) : (
            <Input
              appearance="outline"
              value={str}
              onChange={(_, data) => handleChange(data.value)}
            />
          )}
        </Field>
      );
    }

    case "number": {
      const num = value as number;
      return (
        <Field
          className={styles.field}
          label={label ? formatLabel(label) : undefined}
        >
          <SpinButton
            appearance="outline"
            value={num}
            min={Number.MIN_SAFE_INTEGER}
            max={Number.MAX_SAFE_INTEGER}
            step={Number.isInteger(num) ? 1 : 0.01}
            onChange={(_, data) => {
              const raw = data.value;
              if (raw === undefined || raw === null) return;
              const parsed = parseFloat(String(raw));
              if (!Number.isNaN(parsed)) {
                handleChange(parsed);
              }
            }}
          />
        </Field>
      );
    }

    case "boolean": {
      return (
        <Field
          className={styles.field}
          label={label ? formatLabel(label) : undefined}
        >
          <Switch
            checked={value as boolean}
            onChange={(_, data) => handleChange(data.checked)}
            label={value ? "Enabled" : "Disabled"}
          />
        </Field>
      );
    }

    case "null": {
      return (
        <Field
          className={styles.field}
          label={label ? formatLabel(label) : undefined}
        >
          <Input appearance="outline" value="" placeholder="null" disabled />
        </Field>
      );
    }

    case "array": {
      const arr = value as JsonValue[];
      const isPrimitiveArray =
        arr.length === 0 ||
        arr.every((item) => {
          const t = detectType(item);
          return t !== "object" && t !== "array";
        });

      if (isPrimitiveArray) {
        return (
          <Field
            className={styles.field}
            label={label ? formatLabel(label) : undefined}
          >
            <TagGroup
              className={styles.tagGroup}
              dismissible
              onDismiss={(_, data) => {
                const index = Number(data.value);
                if (Number.isNaN(index)) return;
                const next = arr.filter((_, i) => i !== index);
                handleChange(next);
              }}
            >
              {arr.map((item, index) => (
                <Tag
                  key={`${fieldKey}-${index}`}
                  value={String(index)}
                  shape="rounded"
                  appearance="brand"
                  dismissible
                  dismissIcon={{ "aria-label": "Remove item" }}
                >
                  {String(item)}
                </Tag>
              ))}
            </TagGroup>
            <Input
              appearance="outline"
              placeholder="Type a value and press Enter to add"
              onKeyDown={(event) => {
                if (event.key !== "Enter") return;
                const input = event.currentTarget;
                const raw = input.value.trim();
                if (!raw) return;

                let parsed: JsonValue = raw;
                if (raw === "true") parsed = true;
                else if (raw === "false") parsed = false;
                else if (raw === "null") parsed = null;
                else if (!Number.isNaN(Number(raw)) && raw !== "") {
                  parsed = Number(raw);
                }

                handleChange([...arr, parsed]);
                input.value = "";
              }}
            />
          </Field>
        );
      }

      return (
        <div className={styles.field}>
          {label && (
            <Text className={styles.sectionTitle}>{formatLabel(label)}</Text>
          )}
          <List>
            {arr.map((item, index) => (
              <ListItem key={`${fieldKey}-${index}`} className={styles.arrayItem}>
                <Card className={styles.nestedCard}>
                  <CardHeader
                    header={
                      <Text className={styles.cardHeader} weight="semibold">
                        Item {index + 1}
                      </Text>
                    }
                  />
                  <div className={styles.listItemContent}>
                    <SchemaRenderer
                      value={item}
                      path={[...path, index]}
                      depth={depth + 1}
                    />
                  </div>
                </Card>
              </ListItem>
            ))}
          </List>
        </div>
      );
    }

    case "object": {
      const obj = value as Record<string, JsonValue>;
      const entries = Object.entries(obj);

      if (entries.length === 0) {
        return (
          <Field
            className={styles.field}
            label={label ? formatLabel(label) : undefined}
          >
            <Text>Empty object</Text>
          </Field>
        );
      }

      const useAccordion = depth > 0 || entries.length > 4;

      if (useAccordion) {
        return (
          <div className={styles.field}>
            {label && (
              <Text className={styles.sectionTitle}>{formatLabel(label)}</Text>
            )}
            <Accordion
              className={styles.accordion}
              collapsible
              multiple
              defaultOpenItems={entries.map(([k]) => k)}
            >
              {entries.map(([key, childValue]) => (
                <AccordionItem key={`${fieldKey}-${key}`} value={key}>
                  <AccordionHeader>{formatLabel(key)}</AccordionHeader>
                  <AccordionPanel>
                    <SchemaRenderer
                      value={childValue}
                      path={[...path, key]}
                      depth={depth + 1}
                      label={key}
                    />
                  </AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        );
      }

      return (
        <Card className={styles.nestedCard}>
          {label && (
            <CardHeader
              header={
                <Text className={styles.cardHeader} weight="semibold">
                  {formatLabel(label)}
                </Text>
              }
            />
          )}
          {entries.map(([key, childValue]) => (
            <SchemaRenderer
              key={`${fieldKey}-${key}`}
              value={childValue}
              path={[...path, key]}
              depth={depth + 1}
              label={key}
            />
          ))}
        </Card>
      );
    }

    default:
      return null;
  }
}
