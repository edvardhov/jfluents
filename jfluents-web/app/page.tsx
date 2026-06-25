"use client";

import dynamic from "next/dynamic";
import { ResizableSplitFallback } from "@/components/ResizableSplit";
import { Toolbar } from "@/components/Toolbar";
import { AppProviders } from "@/components/AppProviders";
import { useResponsiveStyles, useSurfaceStyles } from "@/lib/theme/styles";

const ResizableSplit = dynamic(
  () =>
    import("@/components/ResizableSplit").then((mod) => mod.ResizableSplit),
  {
    ssr: false,
    loading: () => <ResizableSplitFallback />,
  }
);

function HomeContent() {
  const responsive = useResponsiveStyles();
  const surface = useSurfaceStyles();

  return (
    <main className={responsive.shell}>
      <Toolbar />
      <div className={surface.accentBar} aria-hidden />
      <ResizableSplit />
    </main>
  );
}

export default function Home() {
  return (
    <AppProviders>
      <HomeContent />
    </AppProviders>
  );
}
