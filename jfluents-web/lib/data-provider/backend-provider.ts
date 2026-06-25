import type { JsonValue } from "@/lib/types";
import { BACKEND_STATUS_MESSAGES } from "./backend-status";
import type { DataProvider, GeneratePydanticOptions } from "./provider";

export class BackendDataProvider implements DataProvider {
  readonly mode = "full-stack" as const;

  async generatePydantic(
    data: JsonValue,
    options?: GeneratePydanticOptions,
  ): Promise<string> {
    const modelName = options?.modelName ?? "GeneratedModel";

    let response: Response;
    try {
      response = await fetch("/api/generate-pydantic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, model_name: modelName }),
      });
    } catch {
      throw new Error(BACKEND_STATUS_MESSAGES.exportUnreachable);
    }

    const payload = (await response.json()) as {
      code?: string;
      error?: string;
      state?: "not-configured" | "unreachable";
    };

    if (!response.ok) {
      if (payload.state === "not-configured") {
        throw new Error(BACKEND_STATUS_MESSAGES.exportNotConfigured);
      }
      if (payload.state === "unreachable" || response.status === 503) {
        throw new Error(BACKEND_STATUS_MESSAGES.exportUnreachable);
      }
      throw new Error(payload.error ?? "Failed to generate Pydantic model");
    }

    if (!payload.code) {
      throw new Error("Backend returned empty Pydantic model");
    }

    return payload.code;
  }
}
