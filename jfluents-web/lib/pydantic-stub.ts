export function generatePydanticStub(
  data: unknown,
  className = "GeneratedModel",
  indent = 0,
): string {
  const innerPad = "    ".repeat(indent + 1);

  if (data === null) return "None";
  if (Array.isArray(data)) {
    if (data.length === 0) return "list[Any]";
    const itemType = generatePydanticStub(data[0], className, indent);
    return `list[${itemType}]`;
  }

  switch (typeof data) {
    case "string":
      return "str";
    case "number":
      return Number.isInteger(data) ? "int" : "float";
    case "boolean":
      return "bool";
    case "object": {
      const entries = Object.entries(data as Record<string, unknown>);
      if (entries.length === 0) {
        return `{}  # empty object`;
      }
      const fields = entries
        .map(([key, value]) => {
          const safeKey = /^[a-zA-Z_]\w*$/.test(key) ? key : `"${key}"`;
          const typeStr = generatePydanticStub(value, className, indent + 1);
          return `${innerPad}${safeKey}: ${typeStr}`;
        })
        .join("\n");

      if (indent === 0) {
        return `from pydantic import BaseModel\n\n\nclass ${className}(BaseModel):\n${fields}\n`;
      }
      return `dict  # nested object`;
    }
    default:
      return "Any";
  }
}
