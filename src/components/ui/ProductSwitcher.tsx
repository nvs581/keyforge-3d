"use client";

import { Cpu, Keyboard, LampDesk } from "lucide-react";
import { PRODUCT_LIST } from "@/lib/productRegistry";
import { useConfigStore } from "@/store/useConfigStore";

export function ProductSwitcher() {
  const activeProductId = useConfigStore((s) => s.activeProductId);
  const setActiveProductId = useConfigStore((s) => s.setActiveProductId);

  const renderIcon = (id: string) => {
    if (id === "desk-lamp") return <LampDesk className="h-3.5 w-3.5" />;
    if (id === "pc-case") return <Cpu className="h-3.5 w-3.5" />;
    return <Keyboard className="h-3.5 w-3.5" />;
  };

  return (
    <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/80 p-1 backdrop-blur-md">
      {PRODUCT_LIST.map((product) => {
        const active = activeProductId === product.id;
        return (
          <button
            key={product.id}
            type="button"
            onClick={() => setActiveProductId(product.id)}
            title={product.name}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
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
