"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { Box, Keyboard } from "lucide-react";
import { ConfigPanel } from "@/components/ui/ConfigPanel";
import { CameraToolbar } from "@/components/ui/CameraToolbar";
import { ShareExportBar } from "@/components/ui/ShareExportBar";
import { ProductSwitcher } from "@/components/ui/ProductSwitcher";
import { useConfigStore } from "@/store/useConfigStore";
import {
  decodeConfigFromSearchParams,
  encodeConfigToSearchParams,
} from "@/lib/urlSerializer";

const StudioCanvas = dynamic(
  () =>
    import("@/components/studio/StudioCanvas").then((mod) => mod.StudioCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#09090b]">
        <div className="flex flex-col items-center gap-3 text-zinc-400">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
          <p className="text-xs font-medium tracking-wide">
            Initializing 3D Studio...
          </p>
        </div>
      </div>
    ),
  }
);

export default function HomePage() {
  const activeProductId = useConfigStore((s) => s.activeProductId);
  const keyboard = useConfigStore((s) => s.keyboard);
  const lastTypedKey = useConfigStore((s) => s.lastTypedKey);
  const hydrateFromUrl = useConfigStore((s) => s.hydrateFromUrl);
  const hasHydrated = useRef(false);

  useEffect(() => {
    if (window.location.search) {
      const decoded = decodeConfigFromSearchParams(window.location.search);
      hydrateFromUrl(decoded.product, decoded.keyboard);
    }
    hasHydrated.current = true;
  }, [hydrateFromUrl]);

  useEffect(() => {
    if (!hasHydrated.current) return;
    const query = encodeConfigToSearchParams(activeProductId, keyboard);
    window.history.replaceState(null, "", `?${query}`);
  }, [activeProductId, keyboard]);

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden bg-[#09090b]">
      {/* Full-viewport 3D Canvas (touch-none prevents mobile page bounce) */}
      <div className="h-full w-full touch-none">
        <StudioCanvas />
      </div>

      {/* Mobile-First Floating HUD Overlay */}
      <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3 sm:p-4 lg:p-5">
        {/* Top Bar: Mobile stacks product switcher cleanly below brand + actions */}
        <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/85 px-3 py-1.5 shadow-lg backdrop-blur-md sm:px-3.5">
              <Box className="h-4 w-4 text-indigo-400" />
              <span className="text-xs font-semibold tracking-tight text-white sm:text-sm">
                KeyForge <span className="text-indigo-400">3D</span>
              </span>
            </div>

            {/* Mobile-only Share/Export inline with Brand */}
            <div className="md:hidden">
              <ShareExportBar />
            </div>
          </div>

          <div className="flex justify-center md:justify-start">
            <ProductSwitcher />
          </div>

          {/* Desktop Share/Export */}
          <div className="hidden md:block">
            <ShareExportBar />
          </div>
        </header>

        {/* Right-side Config Panel (Desktop/Tablet landscape) */}
        <div className="flex flex-1 items-center justify-end py-2">
          <ConfigPanel />
        </div>

        {/* Bottom Bar: Camera Presets (lifted cleanly above mobile bottom-sheet trigger) */}
        <footer className="mb-14 flex flex-col items-center justify-center gap-2 md:mb-0">
          <div className="hidden items-center gap-2 rounded-full border border-white/5 bg-zinc-950/60 px-3 py-1 text-[11px] text-zinc-400 backdrop-blur-sm lg:flex">
            <Keyboard className="h-3 w-3 text-indigo-400" />
            <span>
              Drag to orbit · Scroll to zoom · Type or click keys to test
              switches
            </span>
            {lastTypedKey && (
              <span className="ml-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-indigo-300">
                {lastTypedKey}
              </span>
            )}
          </div>
          <CameraToolbar />
        </footer>
      </div>
    </main>
  );
}
