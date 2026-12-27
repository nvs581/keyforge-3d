"use client";

import { Camera, RotateCcw } from "lucide-react";
import { useConfigStore } from "@/store/useConfigStore";
import { getProductDefinition } from "@/lib/productRegistry";

export function CameraToolbar() {
  const activeProductId = useConfigStore((s) => s.activeProductId);
  const cameraPreset = useConfigStore((s) => s.cameraPreset);
  const setCameraPreset = useConfigStore((s) => s.setCameraPreset);
  const resetAll = useConfigStore((s) => s.resetAll);

  const product = getProductDefinition(activeProductId);

  return (
    <div className="no-scrollbar pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-zinc-950/85 p-1 shadow-2xl backdrop-blur-md sm:p-1.5">
      <div className="hidden items-center gap-1.5 pl-2.5 pr-1 text-zinc-400 sm:flex">
        <Camera className="h-3.5 w-3.5" />
      </div>
      {product.cameraPresets.map((preset) => {
        const active = cameraPreset === preset.id;
        return (
          <button
            key={preset.id}
            type="button"
            onClick={() => setCameraPreset(preset.id)}
            className={`shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 sm:text-xs ${
              active
                ? "bg-white text-zinc-950 shadow-sm"
                : "text-zinc-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            {preset.label}
          </button>
        );
      })}
      <div className="mx-0.5 h-4 w-px shrink-0 bg-white/10" />
      <button
        type="button"
        onClick={resetAll}
        title="Reset build & camera"
        aria-label="Reset build and camera"
        className="flex shrink-0 items-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-medium text-zinc-400 transition-colors hover:bg-white/10 hover:text-white sm:px-2.5 sm:text-xs"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Reset</span>
      </button>
    </div>
  );
}
