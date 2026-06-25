"use client";

import { useMemo } from "react";
import {
  Avatar,
  Badge,
  Checkbox,
  ColorArea,
  ColorPicker,
  ColorSlider,
  AlphaSlider,
  ColorSwatch,
  Combobox,
  Dropdown,
  Field,
  InfoLabel,
  Input,
  Option,
  Persona,
  ProgressBar,
  Radio,
  RadioGroup,
  Rating,
  SearchBox,
  Select,
  Slider,
  SpinButton,
  SwatchPicker,
  SwatchPickerRow,
  Switch,
  Tag,
  TagGroup,
  TagPicker,
  TagPickerControl,
  TagPickerGroup,
  TagPickerInput,
  TagPickerList,
  TagPickerOption,
  Text,
  Textarea,
  makeStyles,
} from "@fluentui/react-components";
import {
  hexToHsv,
  hsvToHex,
  parseHexColor,
} from "@/lib/color-utils";
import {
  directiveBoolean,
  directiveNumber,
  directiveString,
  directiveStringArray,
  formatLabel,
  parseDirectiveOptions,
  parsePersonaValue,
  type JsonPath,
  type JsonValue,
  type UiDirective,
} from "@/lib/types";
import {
  LayoutDirectiveField,
  LAYOUT_UI_CONTROLS,
} from "@/components/LayoutDirectiveField";

const useStyles = makeStyles({
  field: {
    marginBottom: "14px",
  },
  colorPicker: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "280px",
  },
  colorPreview: {
    width: "100%",
    height: "32px",
    borderRadius: "8px",
    border: "1px solid var(--colorNeutralStroke1)",
  },
  colorInputRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  nativeColorInput: {
    width: "48px",
    height: "36px",
    padding: 0,
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },
  readOnlyText: {
    padding: "8px 0",
  },
});

interface DirectiveFieldProps {
  directive: UiDirective;
  label?: string;
  path?: JsonPath;
  onValueChange: (next: JsonValue) => void;
}

function resolveFieldLabel(directive: UiDirective, label?: string) {
  return (
    directiveString(directive.label) ||
    (label ? formatLabel(label) : undefined)
  );
}

function resolvePlaceholder(directive: UiDirective) {
  return directiveString(directive.placeholder);
}

function ColorPickerField({
  directive,
  fieldLabel,
  onValueChange,
}: {
  directive: UiDirective;
  fieldLabel?: string;
  onValueChange: (next: JsonValue) => void;
}) {
  const styles = useStyles();
  const hex = parseHexColor(directiveString(directive.value), "#10b981");
  const hsv = useMemo(() => hexToHsv(hex), [hex]);

  return (
    <Field className={styles.field} label={fieldLabel}>
      <div className={styles.colorPicker}>
        <ColorPicker
          color={hsv}
          onColorChange={(_, data) => onValueChange(hsvToHex(data.color))}
        >
          <ColorSlider />
          <AlphaSlider />
          <ColorArea />
        </ColorPicker>
        <div
          className={styles.colorPreview}
          style={{ backgroundColor: hex }}
        />
        <Input
          appearance="outline"
          value={hex}
          onChange={(_, data) => onValueChange(parseHexColor(data.value, hex))}
        />
      </div>
    </Field>
  );
}

function SwatchField({
  directive,
  fieldLabel,
  onValueChange,
}: {
  directive: UiDirective;
  fieldLabel?: string;
  onValueChange: (next: JsonValue) => void;
}) {
  const styles = useStyles();
  const hex = parseHexColor(directiveString(directive.value), "#10b981");
  const swatches = parseDirectiveOptions(directive.options).map((opt) => ({
    label: opt.label,
    value: opt.value.replace("#", ""),
    color: parseHexColor(opt.value),
  }));

  if (swatches.length === 0) {
    swatches.push(
      { label: "Emerald", value: "10b981", color: "#10b981" },
      { label: "Blue", value: "0078d4", color: "#0078d4" },
      { label: "Red", value: "d13438", color: "#d13438" },
      { label: "Orange", value: "f7630c", color: "#f7630c" },
      { label: "Purple", value: "8764b8", color: "#8764b8" },
    );
  }

  const selectedValue = hex.replace("#", "");

  return (
    <Field className={styles.field} label={fieldLabel}>
      <SwatchPicker
        layout="grid"
        selectedValue={selectedValue}
        onSelectionChange={(_, data) =>
          onValueChange(parseHexColor(data.selectedSwatch))
        }
      >
        <SwatchPickerRow>
          {swatches.map((swatch) => (
            <ColorSwatch
              key={swatch.value}
              value={swatch.value}
              color={swatch.color}
              aria-label={swatch.label}
            />
          ))}
        </SwatchPickerRow>
      </SwatchPicker>
    </Field>
  );
}

function TagPickerField({
  directive,
  fieldLabel,
  onValueChange,
}: {
  directive: UiDirective;
  fieldLabel?: string;
  onValueChange: (next: JsonValue) => void;
}) {
  const styles = useStyles();
  const selected = directiveStringArray(directive.value);
  const options = parseDirectiveOptions(directive.options).map((opt) => opt.value);
  const suggestions =
    options.length > 0
      ? options
      : ["React", "TypeScript", "Fluent UI", "Next.js", "Python"];

  return (
    <Field className={styles.field} label={fieldLabel}>
      <TagPicker
        selectedOptions={selected}
        onOptionSelect={(_, data) => {
          if (data.value === "no-options") return;
          onValueChange(data.selectedOptions);
        }}
      >
        <TagPickerControl>
          <TagPickerGroup>
            {selected.map((option) => (
              <Tag
                key={option}
                shape="rounded"
                value={option}
                dismissible
                dismissIcon={{ "aria-label": `Remove ${option}` }}
              >
                {option}
              </Tag>
            ))}
          </TagPickerGroup>
          <TagPickerInput placeholder={resolvePlaceholder(directive) || "Add tags"} />
        </TagPickerControl>
        <TagPickerList>
          {suggestions
            .filter((option) => !selected.includes(option))
            .map((option) => (
              <TagPickerOption key={option} value={option}>
                {option}
              </TagPickerOption>
            ))}
        </TagPickerList>
      </TagPicker>
    </Field>
  );
}

function TagsField({
  directive,
  fieldLabel,
  onValueChange,
}: {
  directive: UiDirective;
  fieldLabel?: string;
  onValueChange: (next: JsonValue) => void;
}) {
  const styles = useStyles();
  const tags = directiveStringArray(directive.value);

  return (
    <Field className={styles.field} label={fieldLabel}>
      <TagGroup
        dismissible
        onDismiss={(_, data) => {
          const index = Number(data.value);
          if (Number.isNaN(index)) return;
          onValueChange(tags.filter((_, i) => i !== index));
        }}
      >
        {tags.map((tag, index) => (
          <Tag
            key={`${tag}-${index}`}
            value={String(index)}
            shape="rounded"
            appearance="brand"
            dismissible
            dismissIcon={{ "aria-label": "Remove tag" }}
          >
            {tag}
          </Tag>
        ))}
      </TagGroup>
      <Input
        appearance="outline"
        placeholder={resolvePlaceholder(directive) || "Type and press Enter to add"}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          const raw = event.currentTarget.value.trim();
          if (!raw) return;
          onValueChange([...tags, raw]);
          event.currentTarget.value = "";
        }}
      />
    </Field>
  );
}

export function DirectiveField({
  directive,
  label,
  path = [],
  onValueChange,
}: DirectiveFieldProps) {
  const styles = useStyles();
  const control = directive.$ui;
  const options = parseDirectiveOptions(directive.options);
  const fieldLabel = resolveFieldLabel(directive, label);
  const placeholder = resolvePlaceholder(directive);

  const updateValue = (next: JsonValue) => {
    onValueChange(next);
  };

  if (LAYOUT_UI_CONTROLS.has(control)) {
    return (
      <LayoutDirectiveField
        control={control}
        directive={directive}
        fieldLabel={fieldLabel}
        path={path}
        onValueChange={updateValue}
      />
    );
  }

  switch (control) {
    case "input": {
      const current = directiveString(directive.value);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Input
            appearance="outline"
            value={current}
            placeholder={placeholder}
            onChange={(_, data) => updateValue(data.value)}
          />
        </Field>
      );
    }

    case "search": {
      const current = directiveString(directive.value);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <SearchBox
            appearance="outline"
            value={current}
            placeholder={placeholder || "Search"}
            onChange={(_, data) => updateValue(data.value)}
          />
        </Field>
      );
    }

    case "select": {
      const current = directiveString(directive.value);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Select
            appearance="outline"
            value={current}
            onChange={(_, data) => updateValue(data.value)}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
        </Field>
      );
    }

    case "spinbutton": {
      const current = directiveNumber(directive.value, 0);
      const min = directiveNumber(directive.min, Number.MIN_SAFE_INTEGER);
      const max = directiveNumber(directive.max, Number.MAX_SAFE_INTEGER);
      const step = directiveNumber(directive.step, Number.isInteger(current) ? 1 : 0.01);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <SpinButton
            appearance="outline"
            value={current}
            min={min}
            max={max}
            step={step}
            onChange={(_, data) => {
              const raw = data.value;
              if (raw === undefined || raw === null) return;
              const parsed = parseFloat(String(raw));
              if (!Number.isNaN(parsed)) {
                updateValue(parsed);
              }
            }}
          />
        </Field>
      );
    }

    case "number": {
      const current = directiveNumber(directive.value, 0);
      const min = directive.min !== undefined ? directiveNumber(directive.min, 0) : undefined;
      const max = directive.max !== undefined ? directiveNumber(directive.max, 100) : undefined;
      const step = directiveNumber(directive.step, 1);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Input
            appearance="outline"
            type="number"
            value={String(current)}
            min={min}
            max={max}
            step={step}
            placeholder={placeholder}
            onChange={(_, data) => {
              const parsed = parseFloat(data.value);
              updateValue(Number.isNaN(parsed) ? 0 : parsed);
            }}
          />
        </Field>
      );
    }

    case "switch": {
      const checked = directiveBoolean(directive.value, false);
      const switchLabel =
        directiveString(directive.label) ||
        (label ? formatLabel(label) : checked ? "Enabled" : "Disabled");
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Switch
            checked={checked}
            label={switchLabel}
            onChange={(_, data) => updateValue(data.checked)}
          />
        </Field>
      );
    }

    case "dropdown": {
      const current = directiveString(directive.value);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Dropdown
            appearance="outline"
            placeholder={placeholder || "Select an option"}
            selectedOptions={current ? [current] : []}
            value={current}
            onOptionSelect={(_, data) => {
              if (data.optionValue) {
                updateValue(data.optionValue);
              }
            }}
          >
            {options.map((opt) => (
              <Option key={opt.value} value={opt.value} text={opt.label}>
                {opt.label}
              </Option>
            ))}
          </Dropdown>
        </Field>
      );
    }

    case "combobox": {
      const current = directiveString(directive.value);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Combobox
            appearance="outline"
            placeholder={placeholder || "Type or select"}
            selectedOptions={current ? [current] : []}
            value={current}
            freeform
            onOptionSelect={(_, data) => {
              if (data.optionValue) {
                updateValue(data.optionValue);
              }
            }}
            onChange={(event) => {
              updateValue(event.target.value);
            }}
          >
            {options.map((opt) => (
              <Option key={opt.value} value={opt.value} text={opt.label}>
                {opt.label}
              </Option>
            ))}
          </Combobox>
        </Field>
      );
    }

    case "radio": {
      const current = directiveString(directive.value);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <RadioGroup
            value={current}
            onChange={(_, data) => updateValue(data.value)}
          >
            {options.map((opt) => (
              <Radio key={opt.value} value={opt.value} label={opt.label} />
            ))}
          </RadioGroup>
        </Field>
      );
    }

    case "slider": {
      const current = directiveNumber(directive.value, 0);
      const min = directiveNumber(directive.min, 0);
      const max = directiveNumber(directive.max, 100);
      const step = directiveNumber(directive.step, 1);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Slider
            min={min}
            max={max}
            step={step}
            value={current}
            onChange={(_, data) => updateValue(data.value)}
          />
        </Field>
      );
    }

    case "rating": {
      const current = directiveNumber(directive.value, 0);
      const max = directiveNumber(directive.max, 5);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Rating
            max={max}
            value={current}
            onChange={(_, data) => updateValue(data.value)}
          />
        </Field>
      );
    }

    case "checkbox": {
      const checked = directiveBoolean(directive.value, false);
      const checkboxLabel =
        directiveString(directive.label) ||
        (label ? formatLabel(label) : "Enabled");
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Checkbox
            checked={checked}
            label={checkboxLabel}
            onChange={(_, data) => updateValue(data.checked === true)}
          />
        </Field>
      );
    }

    case "textarea": {
      const current = directiveString(directive.value);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Textarea
            appearance="outline"
            value={current}
            placeholder={placeholder}
            resize="vertical"
            onChange={(_, data) => updateValue(data.value)}
          />
        </Field>
      );
    }

    case "date":
    case "email":
    case "password":
    case "url":
    case "tel":
    case "time":
    case "datetime": {
      const current = directiveString(directive.value);
      const inputType = control === "datetime" ? "datetime-local" : control;
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Input
            appearance="outline"
            type={inputType}
            value={current}
            placeholder={placeholder}
            onChange={(_, data) => updateValue(data.value)}
          />
        </Field>
      );
    }

    case "color": {
      const current = parseHexColor(directiveString(directive.value), "#10b981");
      return (
        <Field className={styles.field} label={fieldLabel}>
          <div className={styles.colorInputRow}>
            <input
              className={styles.nativeColorInput}
              type="color"
              value={current}
              aria-label={fieldLabel || "Color"}
              onChange={(event) => updateValue(event.target.value)}
            />
            <Input
              appearance="outline"
              value={current}
              placeholder={placeholder || "#10b981"}
              onChange={(_, data) =>
                updateValue(parseHexColor(data.value, current))
              }
            />
          </div>
        </Field>
      );
    }

    case "colorpicker":
      return (
        <ColorPickerField
          directive={directive}
          fieldLabel={fieldLabel}
          onValueChange={updateValue}
        />
      );

    case "swatch":
      return (
        <SwatchField
          directive={directive}
          fieldLabel={fieldLabel}
          onValueChange={updateValue}
        />
      );

    case "tagpicker":
      return (
        <TagPickerField
          directive={directive}
          fieldLabel={fieldLabel}
          onValueChange={updateValue}
        />
      );

    case "tags":
      return (
        <TagsField
          directive={directive}
          fieldLabel={fieldLabel}
          onValueChange={updateValue}
        />
      );

    case "badge": {
      const current = directiveString(directive.value, "Badge");
      const appearanceRaw = directiveString(directive.appearance);
      const appearance =
        appearanceRaw === "outline" || appearanceRaw === "ghost" || appearanceRaw === "tint"
          ? appearanceRaw
          : "filled";
      const colorRaw = directiveString(directive.color);
      const badgeColors = [
        "brand",
        "danger",
        "success",
        "warning",
        "informative",
        "important",
        "severe",
        "subtle",
      ] as const;
      const color = badgeColors.includes(colorRaw as (typeof badgeColors)[number])
        ? (colorRaw as (typeof badgeColors)[number])
        : "brand";
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Badge appearance={appearance} color={color}>
            {current}
          </Badge>
        </Field>
      );
    }

    case "avatar": {
      const current = directiveString(directive.value, "?");
      const image = directiveString(directive.image);
      const sizeRaw = directiveString(directive.size);
      const namedSizeMap = {
        small: 24,
        medium: 32,
        large: 48,
        "extra-large": 64,
      } as const;
      const numericSizes = [16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 96, 120, 128] as const;
      const parsedNumeric = Number(sizeRaw);
      const size = namedSizeMap[sizeRaw as keyof typeof namedSizeMap]
        ?? (numericSizes.includes(parsedNumeric as (typeof numericSizes)[number])
          ? (parsedNumeric as (typeof numericSizes)[number])
          : 32);
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Avatar
            name={current}
            image={image ? { src: image } : undefined}
            size={size}
          />
        </Field>
      );
    }

    case "persona": {
      const persona = parsePersonaValue(directive.value);
      const sizeRaw = directiveString(directive.size);
      const personaSizes = [
        "extra-small",
        "small",
        "medium",
        "large",
        "extra-large",
        "huge",
      ] as const;
      const size = personaSizes.includes(sizeRaw as (typeof personaSizes)[number])
        ? (sizeRaw as (typeof personaSizes)[number])
        : "medium";
      const presenceStatuses = [
        "available",
        "away",
        "busy",
        "offline",
        "out-of-office",
        "unknown",
      ] as const;
      const presence =
        persona.presence &&
        presenceStatuses.includes(
          persona.presence as (typeof presenceStatuses)[number],
        )
          ? { status: persona.presence as (typeof presenceStatuses)[number] }
          : undefined;
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Persona
            name={persona.name}
            secondaryText={persona.secondaryText}
            tertiaryText={persona.tertiaryText}
            presence={presence}
            avatar={
              persona.image
                ? { image: { src: persona.image } }
                : { name: persona.name }
            }
            size={size}
          />
        </Field>
      );
    }

    case "text": {
      const current = directiveString(directive.value);
      const weightRaw = directiveString(directive.weight);
      const weights = ["regular", "medium", "semibold", "bold"] as const;
      const weight = weights.includes(weightRaw as (typeof weights)[number])
        ? (weightRaw as (typeof weights)[number])
        : "regular";
      return (
        <Field className={styles.field} label={fieldLabel}>
          <Text className={styles.readOnlyText} weight={weight}>
            {current}
          </Text>
        </Field>
      );
    }

    case "progress": {
      const raw = directiveNumber(directive.value, 0);
      const max = directiveNumber(directive.max, 100);
      const normalized = max > 0 ? raw / max : 0;
      const colorRaw = directiveString(directive.color);
      const progressColors = ["brand", "success", "warning", "error"] as const;
      const color = progressColors.includes(colorRaw as (typeof progressColors)[number])
        ? (colorRaw as (typeof progressColors)[number])
        : "brand";
      return (
        <Field className={styles.field} label={fieldLabel}>
          <ProgressBar value={normalized} max={1} color={color} />
        </Field>
      );
    }

    case "infolabel": {
      const current = directiveString(directive.value);
      const info = directiveString(directive.info, "Additional information");
      return (
        <Field className={styles.field}>
          <InfoLabel label={fieldLabel || "Field"} info={info}>
            <Text className={styles.readOnlyText}>{current}</Text>
          </InfoLabel>
        </Field>
      );
    }

    default:
      return null;
  }
}
