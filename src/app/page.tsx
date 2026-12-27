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

  // Hydrate state from URL query params on mount
  useEffect(() => {
    if (window.location.search) {
      const decoded = decodeConfigFromSearchParams(window.location.search);
      hydrateFromUrl(decoded.product, decoded.keyboard);
    }
    hasHydrated.current = true;
  }, [hydrateFromUrl]);

  // Keep URL synced as user customizes
  useEffect(() => {
    if (!hasHydrated.current) return;
    const query = encodeConfigToSearchParams(activeProductId, keyboard);
    window.history.replaceState(null, "", `?${query}`);
  }, [activeProductId, keyboard]);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#09090b]">
      {/* Full-viewport 3D Canvas */}
      <StudioCanvas />

      {/* Floating HUD Overlay */}
      <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-4 sm:p-5">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/80 px-3.5 py-1.5 shadow-lg backdrop-blur-md">
              <Box className="h-4 w-4 text-indigo-400" />
              <span className="text-sm font-semibold tracking-tight text-white">
                KeyForge <span className="text-indigo-400">3D</span>
              </span>
            </div>
            <ProductSwitcher />
          </div>

          <ShareExportBar />
        </header>

        {/* Right-side Config Panel (desktop) */}
        <div className="flex flex-1 items-center justify-end py-3">
          <ConfigPanel />
        </div>

        {/* Bottom Bar: Typing Hint + Camera Presets */}
        <footer className="mb-12 flex items-center justify-center sm:mb-0">
          <div className="flex flex-col items-center gap-2.5">
            <div className="hidden items-center gap-2 rounded-full border border-white/5 bg-zinc-950/60 px-3 py-1 text-[11px] text-zinc-400 backdrop-blur-sm sm:flex">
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
          </div>
        </footer>
      </div>
    </main>
  );
}
