import { generatePydanticStub } from "@/lib/pydantic-stub";
import type { JsonValue } from "@/lib/types";
import type { DataProvider, GeneratePydanticOptions } from "./provider";

export class BrowserDataProvider implements DataProvider {
  readonly mode = "demo" as const;

  async generatePydantic(
    data: JsonValue,
    options?: GeneratePydanticOptions,
  ): Promise<string> {
    const modelName = options?.modelName ?? "GeneratedModel";
    await new Promise((resolve) => setTimeout(resolve, 400));
    return generatePydanticStub(data, modelName);
  }
}
