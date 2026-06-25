import type { JsonValue } from "@/lib/types";

export type BackendMode = "demo" | "full-stack";

export interface GeneratePydanticOptions {
  modelName?: string;
}

export interface DataProvider {
  readonly mode: BackendMode;
  generatePydantic(
    data: JsonValue,
    options?: GeneratePydanticOptions,
  ): Promise<string>;
}
