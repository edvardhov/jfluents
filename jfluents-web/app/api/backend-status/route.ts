import { NextResponse } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:8000";
const BACKEND_ENABLED = process.env.BACKEND_ENABLED === "true";

const NOT_CONFIGURED_MESSAGE =
  "Backend export is not set up for this deployment. Start the API with docker compose or set BACKEND_ENABLED=true — see README.";

const UNREACHABLE_MESSAGE =
  "Backend server is not running. Start the FastAPI service (port 8000) or run docker compose up.";

export async function GET() {
  try {
    const response = await fetch(`${API_URL}/health`, {
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });

    if (response.ok) {
      return NextResponse.json({
        state: "available",
        message: null,
      });
    }

    return NextResponse.json({
      state: BACKEND_ENABLED ? "unreachable" : "not-configured",
      message: BACKEND_ENABLED
        ? `Backend responded with status ${response.status}. ${UNREACHABLE_MESSAGE}`
        : NOT_CONFIGURED_MESSAGE,
    });
  } catch {
    return NextResponse.json({
      state: BACKEND_ENABLED ? "unreachable" : "not-configured",
      message: BACKEND_ENABLED ? UNREACHABLE_MESSAGE : NOT_CONFIGURED_MESSAGE,
    });
  }
}
