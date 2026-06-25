"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "jfluents.onboarding.seen";

export const TOUR_STEPS = [
  {
    id: "toolbar",
    target: "[data-tour='toolbar']",
    title: "Toolbar & export",
    body: "Switch themes, choose Browser or Backend export source, export your JSON as a Pydantic Python model, and reopen this guide anytime.",
  },
  {
    id: "json-editor",
    target: "[data-tour='json-editor']",
    title: "JSON input",
    body: "Paste any JSON data instance or load a template. Use $ui directives on objects to pick specific Fluent UI controls like Dropdown, Combobox, or Slider.",
  },
  {
    id: "preview",
    target: "[data-tour='preview']",
    title: "Fluent UI preview",
    body: "Your JSON renders as interactive Microsoft Fluent UI v9 components. Edits here sync back to the JSON editor in real time.",
  },
] as const;

interface OnboardingContextValue {
  welcomeOpen: boolean;
  tourStep: number | null;
  openWelcome: () => void;
  closeWelcome: () => void;
  startTour: () => void;
  nextTourStep: () => void;
  prevTourStep: () => void;
  endTour: () => void;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [tourStep, setTourStep] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem(STORAGE_KEY);
    if (!seen) {
      setWelcomeOpen(true);
    }
    setHydrated(true);
  }, []);

  const markSeen = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, "1");
  }, []);

  const openWelcome = useCallback(() => {
    setWelcomeOpen(true);
  }, []);

  const closeWelcome = useCallback(() => {
    setWelcomeOpen(false);
    markSeen();
  }, [markSeen]);

  const startTour = useCallback(() => {
    setWelcomeOpen(false);
    markSeen();
    setTourStep(0);
  }, [markSeen]);

  const nextTourStep = useCallback(() => {
    setTourStep((prev) => {
      if (prev === null) return null;
      if (prev >= TOUR_STEPS.length - 1) {
        return null;
      }
      return prev + 1;
    });
  }, []);

  const prevTourStep = useCallback(() => {
    setTourStep((prev) => {
      if (prev === null || prev <= 0) return prev;
      return prev - 1;
    });
  }, []);

  const endTour = useCallback(() => {
    setTourStep(null);
    markSeen();
  }, [markSeen]);

  const value = useMemo(
    () => ({
      welcomeOpen: hydrated && welcomeOpen,
      tourStep: hydrated ? tourStep : null,
      openWelcome,
      closeWelcome,
      startTour,
      nextTourStep,
      prevTourStep,
      endTour,
    }),
    [
      hydrated,
      welcomeOpen,
      tourStep,
      openWelcome,
      closeWelcome,
      startTour,
      nextTourStep,
      prevTourStep,
      endTour,
    ],
  );

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return context;
}
