"use client";

import { useMemo } from "react";
import { FluentProvider, Toaster, makeStyles, tokens } from "@fluentui/react-components";
import { SchemaProvider } from "@/context/SchemaContext";
import { OnboardingProvider } from "@/context/OnboardingContext";
import { ThemeModeProvider, useThemeMode } from "@/context/ThemeModeContext";
import { DataProviderProvider } from "@/lib/data-provider";
import { APP_TOASTER_ID } from "@/lib/app-toast";
import { createJfluentsTheme } from "@/lib/theme/jfluents-theme";
import { FluentRegistry } from "@/app/registry";
import { OnboardingDialog } from "@/components/OnboardingDialog";
import { OnboardingTour } from "@/components/OnboardingTour";

const useStyles = makeStyles({
  root: {
    minHeight: "100dvh",
    backgroundColor: tokens.colorNeutralBackground1,
    color: tokens.colorNeutralForeground1,
    fontFamily: tokens.fontFamilyBase,
  },
});

function ThemedShell({ children }: { children: React.ReactNode }) {
  const { mode } = useThemeMode();
  const theme = useMemo(() => createJfluentsTheme(mode), [mode]);
  const styles = useStyles();

  return (
    <FluentRegistry>
      <FluentProvider theme={theme}>
        <OnboardingProvider>
          <DataProviderProvider>
            <SchemaProvider>
              <div className={styles.root}>{children}</div>
              <Toaster toasterId={APP_TOASTER_ID} />
              <OnboardingDialog />
              <OnboardingTour />
            </SchemaProvider>
          </DataProviderProvider>
        </OnboardingProvider>
      </FluentProvider>
    </FluentRegistry>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeModeProvider>
      <ThemedShell>{children}</ThemedShell>
    </ThemeModeProvider>
  );
}
