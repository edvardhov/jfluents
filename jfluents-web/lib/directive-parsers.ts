import {
  parseDirectiveOptions,
  type JsonValue,
} from "./types";

export interface NavItemDef {
  value: string;
  label: string;
}

export interface TabItemDef {
  value: string;
  label: string;
  content: JsonValue;
}

export interface TreeItemDef {
  value: string;
  label: string;
  children?: TreeItemDef[];
}

export interface TableColumnDef {
  key: string;
  label: string;
}

export interface ToolbarItemDef {
  value: string;
  label: string;
}

export function parseNavItems(items: JsonValue | undefined): NavItemDef[] {
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => {
    if (typeof item === "string") {
      return [{ value: item, label: item }];
    }
    if (item !== null && typeof item === "object" && !Array.isArray(item)) {
      const obj = item as Record<string, JsonValue>;
      const value = obj.value ?? obj.label;
      if (typeof value === "string") {
        return [
          {
            value,
            label: typeof obj.label === "string" ? obj.label : value,
          },
        ];
      }
    }
    return [];
  });
}

export function parseTabItems(items: JsonValue | undefined): TabItemDef[] {
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => {
    if (item === null || typeof item !== "object" || Array.isArray(item)) {
      return [];
    }
    const obj = item as Record<string, JsonValue>;
    const value = obj.value ?? obj.label;
    if (typeof value !== "string") return [];
    const label = typeof obj.label === "string" ? obj.label : value;
    const content = obj.content ?? {};
    return [{ value, label, content }];
  });
}

export function parseTreeItems(items: JsonValue | undefined): TreeItemDef[] {
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => parseTreeItem(item));
}

function parseTreeItem(item: JsonValue): TreeItemDef[] {
  if (typeof item === "string") {
    return [{ value: item, label: item }];
  }
  if (item === null || typeof item !== "object" || Array.isArray(item)) {
    return [];
  }
  const obj = item as Record<string, JsonValue>;
  const value = obj.value ?? obj.label;
  if (typeof value !== "string") return [];
  const label = typeof obj.label === "string" ? obj.label : value;
  const children = Array.isArray(obj.children)
    ? obj.children.flatMap((child) => parseTreeItem(child))
    : undefined;
  return [{ value, label, children }];
}

export function parseTableColumns(columns: JsonValue | undefined): TableColumnDef[] {
  if (!Array.isArray(columns)) return [];

  return columns.flatMap((item) => {
    if (typeof item === "string") {
      return [{ key: item, label: item }];
    }
    if (item !== null && typeof item === "object" && !Array.isArray(item)) {
      const obj = item as Record<string, JsonValue>;
      const key = obj.key ?? obj.value ?? obj.label;
      if (typeof key === "string") {
        const label = typeof obj.label === "string" ? obj.label : key;
        return [{ key, label }];
      }
    }
    return [];
  });
}

export function parseTableRows(rows: JsonValue | undefined): string[][] {
  if (!Array.isArray(rows)) return [];
  return rows.flatMap((row) => {
    if (!Array.isArray(row)) return [];
    return [row.map((cell) => String(cell ?? ""))];
  });
}

export function parseDataGridItems(items: JsonValue | undefined): Record<string, string>[] {
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => {
    if (item === null || typeof item !== "object" || Array.isArray(item)) {
      return [];
    }
    const obj = item as Record<string, JsonValue>;
    const row: Record<string, string> = {};
    for (const [key, value] of Object.entries(obj)) {
      row[key] = value === null || value === undefined ? "" : String(value);
    }
    return [row];
  });
}

export function parseToolbarItems(items: JsonValue | undefined): ToolbarItemDef[] {
  return parseNavItems(items);
}

export function parseMenuItems(items: JsonValue | undefined): string[] {
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => {
    if (typeof item === "string") return [item];
    if (item !== null && typeof item === "object" && !Array.isArray(item)) {
      const obj = item as Record<string, JsonValue>;
      if (typeof obj.label === "string") return [obj.label];
      if (typeof obj.value === "string") return [obj.value];
    }
    return [];
  });
}

export function parseBreadcrumbItems(items: JsonValue | undefined): NavItemDef[] {
  return parseNavItems(items).length > 0
    ? parseNavItems(items)
    : parseDirectiveOptions(items).map((opt) => ({
        value: opt.value,
        label: opt.label,
      }));
}
