"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { BrowserDataProvider } from "./browser-provider";
import { BackendDataProvider } from "./backend-provider";
import type { BackendAvailability } from "./backend-status";
import { useBackendAvailability } from "./use-backend-availability";
import type { BackendMode, DataProvider } from "./provider";

interface DataProviderContextValue {
  mode: BackendMode;
  provider: DataProvider;
  setMode: (mode: BackendMode) => void;
  backendAvailability: BackendAvailability;
  refreshBackendAvailability: () => Promise<BackendAvailability>;
}

const DataProviderContext = createContext<DataProviderContextValue | null>(null);

const browserProvider = new BrowserDataProvider();
const backendProvider = new BackendDataProvider();

function resolveInitialMode(): BackendMode {
  const envMode = process.env.NEXT_PUBLIC_BACKEND_MODE;
  return envMode === "full-stack" ? "full-stack" : "demo";
}

export function DataProviderProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<BackendMode>(resolveInitialMode);
  const { availability, refresh } = useBackendAvailability(mode === "full-stack");

  const provider = mode === "demo" ? browserProvider : backendProvider;

  const setMode = useCallback((nextMode: BackendMode) => {
    setModeState(nextMode);
  }, []);

  const value = useMemo(
    () => ({
      mode,
      provider,
      setMode,
      backendAvailability: availability,
      refreshBackendAvailability: refresh,
    }),
    [mode, provider, setMode, availability, refresh],
  );

  return (
    <DataProviderContext.Provider value={value}>
      {children}
    </DataProviderContext.Provider>
  );
}

export function useDataProvider() {
  const context = useContext(DataProviderContext);
  if (!context) {
    throw new Error("useDataProvider must be used within DataProviderProvider");
  }
  return context;
}

export type { BackendMode, DataProvider } from "./provider";
export type { BackendAvailability, BackendAvailabilityState } from "./backend-status";
export { EXPORT_MODE_LABELS, BACKEND_STATUS_MESSAGES } from "./backend-status";
