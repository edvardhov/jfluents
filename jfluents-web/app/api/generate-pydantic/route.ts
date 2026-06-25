import { NextResponse } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:8000";
const BACKEND_ENABLED = process.env.BACKEND_ENABLED === "true";

const UNREACHABLE_MESSAGE =
  "Backend server is not running. Start the FastAPI service (port 8000) or run docker compose up.";

const NOT_CONFIGURED_MESSAGE =
  "Backend export is not set up for this deployment. Start the API with docker compose or set BACKEND_ENABLED=true — see README.";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const response = await fetch(`${API_URL}/generate/pydantic`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });

    const payload = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: payload.detail ?? payload.error ?? "Backend generation failed" },
        { status: response.status },
      );
    }

    return NextResponse.json(payload);
  } catch {
    const state = BACKEND_ENABLED ? "unreachable" : "not-configured";
    return NextResponse.json(
      {
        error: BACKEND_ENABLED ? UNREACHABLE_MESSAGE : NOT_CONFIGURED_MESSAGE,
        state,
      },
      { status: 503 },
    );
  }
}
