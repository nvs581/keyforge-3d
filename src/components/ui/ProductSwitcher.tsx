"use client";

import { Cpu, Keyboard, LampDesk } from "lucide-react";
import { PRODUCT_LIST } from "@/lib/productRegistry";
import { useConfigStore } from "@/store/useConfigStore";

export function ProductSwitcher() {
  const activeProductId = useConfigStore((s) => s.activeProductId);
  const setActiveProductId = useConfigStore((s) => s.setActiveProductId);

  const renderIcon = (id: string) => {
    if (id === "desk-lamp") return <LampDesk className="h-3.5 w-3.5 shrink-0" />;
    if (id === "pc-case") return <Cpu className="h-3.5 w-3.5 shrink-0" />;
    return <Keyboard className="h-3.5 w-3.5 shrink-0" />;
  };

  return (
    <div className="no-scrollbar pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-zinc-950/85 p-1 backdrop-blur-md">
      {PRODUCT_LIST.map((product) => {
        const active = activeProductId === product.id;
        return (
          <button
            key={product.id}
            type="button"
            onClick={() => setActiveProductId(product.id)}
            title={product.name}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-3 sm:py-1 sm:text-xs ${
              active
                ? "bg-indigo-500 text-white shadow-sm"
                : "text-zinc-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            {renderIcon(product.id)}
            <span>{product.shortName}</span>
          </button>
        );
      })}
    </div>
  );
}
