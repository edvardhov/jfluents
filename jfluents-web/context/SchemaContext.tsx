"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_TEMPLATE, JSON_TEMPLATES } from "@/lib/templates";
import {
  setValueAtPath,
  type JsonPath,
  type JsonValue,
} from "@/lib/types";

interface SchemaContextValue {
  rawJson: string;
  formData: JsonValue | null;
  parseError: string | null;
  activeTemplateId: string | null;
  setRawJson: (value: string) => void;
  loadTemplate: (templateId: string) => void;
  updateValueAtPath: (path: JsonPath, value: JsonValue) => void;
}

const SchemaContext = createContext<SchemaContextValue | null>(null);

function parseJsonSafely(raw: string): { data: JsonValue | null; error: string | null } {
  try {
    const parsed = JSON.parse(raw) as JsonValue;
    return { data: parsed, error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid JSON";
    return { data: null, error: message };
  }
}

export function SchemaProvider({ children }: { children: ReactNode }) {
  const initialRaw = JSON.stringify(DEFAULT_TEMPLATE.data, null, 2);
  const [rawJson, setRawJsonState] = useState(initialRaw);
  const [formData, setFormData] = useState<JsonValue | null>(DEFAULT_TEMPLATE.data);
  const [parseError, setParseError] = useState<string | null>(null);
  const [activeTemplateId, setActiveTemplateId] = useState<string | null>(
    DEFAULT_TEMPLATE.id,
  );

  const setRawJson = useCallback((value: string) => {
    setRawJsonState(value);
    const { data, error } = parseJsonSafely(value);
    setParseError(error);
    if (data !== null) {
      setFormData(data);
      setActiveTemplateId(null);
    }
  }, []);

  const loadTemplate = useCallback((templateId: string) => {
    const selected = JSON_TEMPLATES.find((t) => t.id === templateId);
    if (!selected) return;

    const formatted = JSON.stringify(selected.data, null, 2);
    setRawJsonState(formatted);
    setFormData(selected.data);
    setParseError(null);
    setActiveTemplateId(templateId);
  }, []);

  const updateValueAtPath = useCallback((path: JsonPath, value: JsonValue) => {
    setFormData((prev) => {
      if (prev === null) return prev;
      const next = setValueAtPath(prev, path, value);
      setRawJsonState(JSON.stringify(next, null, 2));
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      rawJson,
      formData,
      parseError,
      activeTemplateId,
      setRawJson,
      loadTemplate,
      updateValueAtPath,
    }),
    [
      rawJson,
      formData,
      parseError,
      activeTemplateId,
      setRawJson,
      loadTemplate,
      updateValueAtPath,
    ],
  );

  return (
    <SchemaContext.Provider value={value}>{children}</SchemaContext.Provider>
  );
}

export function useSchema() {
  const context = useContext(SchemaContext);
  if (!context) {
    throw new Error("useSchema must be used within SchemaProvider");
  }
  return context;
}
