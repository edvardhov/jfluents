import type { BackendMode } from "./provider";

export type BackendAvailabilityState =
  | "available"
  | "not-configured"
  | "unreachable"
  | "checking";

export interface BackendAvailability {
  state: BackendAvailabilityState;
  message: string | null;
}

export const EXPORT_MODE_LABELS: Record<
  BackendMode,
  { short: string; source: string; description: string }
> = {
  demo: {
    short: "Browser",
    source: "Browser stub",
    description:
      "Generate a sample Pydantic model in the browser — no server required.",
  },
  "full-stack": {
    short: "Backend",
    source: "FastAPI + datamodel-code-generator",
    description:
      "Generate a production Pydantic model via the FastAPI backend.",
  },
};

export const BACKEND_STATUS_MESSAGES = {
  notConfigured:
    "Backend export is not set up for this deployment. Start the API with docker compose or set BACKEND_ENABLED=true — see README.",
  unreachable:
    "Backend server is not running. Start the FastAPI service (port 8000) or run docker compose up.",
  exportNotConfigured:
    "Cannot export via backend — backend export is not configured for this deployment.",
  exportUnreachable:
    "Cannot export via backend — the FastAPI server is not reachable.",
} as const;
