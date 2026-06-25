export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export type JsonType =
  | "string"
  | "number"
  | "boolean"
  | "null"
  | "array"
  | "object";

export type JsonPath = (string | number)[];

export const DIRECTIVE_KEY = "$ui";

export type UiControlType =
  | "input"
  | "textarea"
  | "search"
  | "email"
  | "password"
  | "url"
  | "tel"
  | "date"
  | "time"
  | "datetime"
  | "number"
  | "spinbutton"
  | "switch"
  | "checkbox"
  | "select"
  | "dropdown"
  | "combobox"
  | "radio"
  | "slider"
  | "rating"
  | "color"
  | "colorpicker"
  | "swatch"
  | "tagpicker"
  | "tags"
  | "badge"
  | "avatar"
  | "persona"
  | "text"
  | "progress"
  | "infolabel"
  | "tabs"
  | "nav"
  | "breadcrumb"
  | "menu"
  | "toolbar"
  | "button"
  | "splitbutton"
  | "link"
  | "divider"
  | "messagebar"
  | "table"
  | "datagrid"
  | "tree"
  | "dialog"
  | "drawer"
  | "toast"
  | "skeleton";

export interface UiDirective {
  [DIRECTIVE_KEY]: UiControlType;
  value: JsonValue;
  [key: string]: JsonValue;
}

export function detectType(value: unknown): JsonType {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  switch (typeof value) {
    case "string":
      return "string";
    case "number":
      return "number";
    case "boolean":
      return "boolean";
    case "object":
      return "object";
    default:
      return "string";
  }
}

export function isUiDirective(value: unknown): value is UiDirective {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }
  const obj = value as Record<string, JsonValue>;
  const ui = obj[DIRECTIVE_KEY];
  return typeof ui === "string" && ui.length > 0;
}

export function stripDirectives(value: JsonValue): JsonValue {
  if (isUiDirective(value)) {
    return stripDirectives(value.value);
  }

  if (Array.isArray(value)) {
    return value.map((item) => stripDirectives(item));
  }

  if (value !== null && typeof value === "object") {
    const obj = value as Record<string, JsonValue>;
    const result: Record<string, JsonValue> = {};
    for (const [key, child] of Object.entries(obj)) {
      result[key] = stripDirectives(child);
    }
    return result;
  }

  return value;
}

export function pathToKey(path: JsonPath): string {
  return path.map(String).join(".");
}

export function getValueAtPath(obj: JsonValue, path: JsonPath): JsonValue {
  if (path.length === 0) return obj;

  let current: JsonValue = obj;
  for (const segment of path) {
    if (current === null || typeof current !== "object") {
      return null;
    }
    if (Array.isArray(current)) {
      current = current[segment as number] ?? null;
    } else {
      current = (current as Record<string, JsonValue>)[String(segment)] ?? null;
    }
  }
  return current;
}

export function setValueAtPath(
  obj: JsonValue,
  path: JsonPath,
  value: JsonValue,
): JsonValue {
  if (path.length === 0) return value;

  const [head, ...rest] = path;

  if (Array.isArray(obj)) {
    const copy = [...obj];
    copy[head as number] = setValueAtPath(copy[head as number] ?? null, rest, value);
    return copy;
  }

  if (obj !== null && typeof obj === "object" && !Array.isArray(obj)) {
    const copy = { ...(obj as Record<string, JsonValue>) };
    copy[String(head)] = setValueAtPath(copy[String(head)] ?? null, rest, value);
    return copy;
  }

  return obj;
}

export function formatLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}

export interface DirectiveOption {
  label: string;
  value: string;
}

export function parseDirectiveOptions(options: JsonValue | undefined): DirectiveOption[] {
  if (!Array.isArray(options)) return [];

  return options.flatMap((item) => {
    if (typeof item === "string") {
      return [{ label: item, value: item }];
    }
    if (item !== null && typeof item === "object" && !Array.isArray(item)) {
      const obj = item as Record<string, JsonValue>;
      const value = obj.value ?? obj.label;
      if (typeof value === "string") {
        const label =
          typeof obj.label === "string" ? obj.label : value;
        return [{ label, value }];
      }
    }
    return [];
  });
}

export function directiveString(value: JsonValue | undefined, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

export function directiveNumber(
  value: JsonValue | undefined,
  fallback: number,
): number {
  return typeof value === "number" && !Number.isNaN(value) ? value : fallback;
}

export function directiveBoolean(value: JsonValue | undefined, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

export function directiveStringArray(value: JsonValue | undefined): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

export interface PersonaDirectiveValue {
  name: string;
  secondaryText?: string;
  tertiaryText?: string;
  presence?: "available" | "away" | "busy" | "offline" | "out-of-office" | "unknown";
  image?: string;
}

export function parsePersonaValue(value: JsonValue | undefined): PersonaDirectiveValue {
  if (value !== null && typeof value === "object" && !Array.isArray(value)) {
    const obj = value as Record<string, JsonValue>;
    const name = typeof obj.name === "string" ? obj.name : "Unknown";
    const secondaryText =
      typeof obj.secondaryText === "string" ? obj.secondaryText : undefined;
    const tertiaryText =
      typeof obj.tertiaryText === "string" ? obj.tertiaryText : undefined;
    const presence =
      typeof obj.presence === "string"
        ? (obj.presence as PersonaDirectiveValue["presence"])
        : undefined;
    const image = typeof obj.image === "string" ? obj.image : undefined;
    return { name, secondaryText, tertiaryText, presence, image };
  }

  if (typeof value === "string") {
    return { name: value };
  }

  return { name: "Unknown" };
}
