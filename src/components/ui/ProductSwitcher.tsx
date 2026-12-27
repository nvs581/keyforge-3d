"use client";

import { Keyboard, Lock } from "lucide-react";
import { PRODUCT_LIST } from "@/lib/productRegistry";
import { useConfigStore } from "@/store/useConfigStore";

export function ProductSwitcher() {
  const activeProductId = useConfigStore((s) => s.activeProductId);
  const setActiveProductId = useConfigStore((s) => s.setActiveProductId);

  return (
    <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-zinc-950/80 p-1 backdrop-blur-md">
      {PRODUCT_LIST.map((product) => {
        const active = activeProductId === product.id;
        return (
          <button
            key={product.id}
            type="button"
            disabled={!product.available}
            onClick={() => product.available && setActiveProductId(product.id)}
            title={
              product.available
                ? product.name
                : `${product.name} (Coming in Phase 3)`
            }
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
              active
                ? "bg-white/15 text-white"
                : product.available
                  ? "text-zinc-400 hover:text-zinc-200"
                  : "cursor-not-allowed text-zinc-600"
            }`}
          >
            {product.available ? (
              <Keyboard className="h-3.5 w-3.5 text-indigo-400" />
            ) : (
              <Lock className="h-3 w-3" />
            )}
            <span className={product.available ? "" : "hidden lg:inline"}>
              {product.shortName}
            </span>
          </button>
        );
      })}
    </div>
  );
}
