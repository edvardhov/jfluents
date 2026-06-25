"use client";

import { useCallback, useEffect, useState } from "react";
import type { BackendAvailability, BackendAvailabilityState } from "./backend-status";
import { BACKEND_STATUS_MESSAGES } from "./backend-status";

const CHECKING: BackendAvailability = {
  state: "checking",
  message: null,
};

async function fetchBackendAvailability(): Promise<BackendAvailability> {
  try {
    const response = await fetch("/api/backend-status", { cache: "no-store" });
    const payload = (await response.json()) as {
      state?: BackendAvailabilityState;
      message?: string | null;
    };

    const state = payload.state ?? "unreachable";
    if (state === "available") {
      return { state, message: null };
    }

    return {
      state,
      message:
        payload.message ??
        (state === "not-configured"
          ? BACKEND_STATUS_MESSAGES.notConfigured
          : BACKEND_STATUS_MESSAGES.unreachable),
    };
  } catch {
    return {
      state: "unreachable",
      message: BACKEND_STATUS_MESSAGES.unreachable,
    };
  }
}

export function useBackendAvailability(active: boolean) {
  const [availability, setAvailability] = useState<BackendAvailability>(CHECKING);

  const refresh = useCallback(async (): Promise<BackendAvailability> => {
    setAvailability((prev) =>
      prev.state === "available" ? prev : { state: "checking", message: null },
    );
    const next = await fetchBackendAvailability();
    setAvailability(next);
    return next;
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!active) return;
    void refresh();
  }, [active, refresh]);

  return { availability, refresh };
}
