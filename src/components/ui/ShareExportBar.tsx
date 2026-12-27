"use client";

import { useState } from "react";
import { Check, Download, Link2 } from "lucide-react";
import { useConfigStore } from "@/store/useConfigStore";
import { encodeConfigToSearchParams } from "@/lib/urlSerializer";

export function ShareExportBar() {
  const [copied, setCopied] = useState(false);
  const activeProductId = useConfigStore((s) => s.activeProductId);
  const keyboard = useConfigStore((s) => s.keyboard);
  const exportPngHandler = useConfigStore((s) => s.exportPngHandler);

  const handleCopyLink = async () => {
    const query = encodeConfigToSearchParams(activeProductId, keyboard);
    const shareUrl = `${window.location.origin}${window.location.pathname}?${query}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      window.history.replaceState(null, "", `?${query}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="pointer-events-auto flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopyLink}
        className="flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950/80 px-3.5 py-2 text-xs font-medium text-zinc-200 shadow-lg backdrop-blur-md transition-colors hover:border-white/20 hover:bg-zinc-900"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-emerald-300">Link Copied</span>
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5 text-zinc-400" />
            <span>Share Build</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={() => exportPngHandler?.()}
        disabled={!exportPngHandler}
        className="flex items-center gap-1.5 rounded-full bg-indigo-500 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-400 disabled:opacity-50"
      >
        <Download className="h-3.5 w-3.5" />
        <span>Export PNG</span>
      </button>
    </div>
  );
}
