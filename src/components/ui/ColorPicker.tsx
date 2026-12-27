"use client";

interface ColorPickerProps {
  label: string;
  value: string;
  swatches: string[];
  onChange: (color: string) => void;
}

export function ColorPicker({
  label,
  value,
  swatches,
  onChange,
}: ColorPickerProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-300">{label}</span>
        <span className="font-mono text-[11px] uppercase text-zinc-500">
          {value}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {swatches.map((hex) => {
          const active = value.toLowerCase() === hex.toLowerCase();
          return (
            <button
              key={hex}
              type="button"
              onClick={() => onChange(hex)}
              title={hex}
              aria-label={`${label} ${hex}`}
              className={`h-6 w-6 rounded-full border transition-transform hover:scale-110 ${
                active
                  ? "scale-110 border-white ring-2 ring-indigo-500/70"
                  : "border-white/15"
              }`}
              style={{ backgroundColor: hex }}
            />
          );
        })}
        <label
          title="Custom color"
          className="relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-dashed border-zinc-600 text-[10px] text-zinc-400 hover:border-zinc-400 hover:text-zinc-200"
        >
          +
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="sr-only"
          />
        </label>
      </div>
    </div>
  );
}
