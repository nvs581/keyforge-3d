"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Palette,
  Sliders,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  CASE_FINISHES,
  COLOR_SWATCHES,
  type RgbMode,
  type SwitchType,
} from "@/components/products/keyboard/keyboardSchema";
import { KEYBOARD_PRESETS } from "@/components/products/keyboard/keyboardPresets";
import { ColorPicker } from "@/components/ui/ColorPicker";
import { useConfigStore } from "@/store/useConfigStore";
import { soundEngine } from "@/lib/soundEngine";

type PanelTab = "presets" | "colors" | "fx";

export function ConfigPanel() {
  const [tab, setTab] = useState<PanelTab>("presets");
  const [mobileOpen, setMobileOpen] = useState(false);

  const keyboard = useConfigStore((s) => s.keyboard);
  const activePresetId = useConfigStore((s) => s.activePresetId);
  const updateKeyboard = useConfigStore((s) => s.updateKeyboard);
  const applyPreset = useConfigStore((s) => s.applyPreset);

  const content = (
    <div className="flex flex-col gap-5 p-4">
      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-white/5 p-1">
        {(
          [
            { id: "presets", label: "Presets", icon: Sparkles },
            { id: "colors", label: "Materials", icon: Palette },
            { id: "fx", label: "RGB & Sound", icon: Sliders },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-zinc-800 text-white shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Presets */}
      {tab === "presets" && (
        <div className="space-y-2.5">
          {KEYBOARD_PRESETS.map((preset) => {
            const active = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition-all ${
                  active
                    ? "border-indigo-500/70 bg-indigo-500/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                <div>
                  <p className="text-xs font-semibold text-white">
                    {preset.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-400">
                    {preset.tagline}
                  </p>
                </div>
                <div className="flex -space-x-1.5 pl-2">
                  {preset.previewColors.map((hex, i) => (
                    <span
                      key={i}
                      className="h-5 w-5 rounded-full border border-zinc-900 shadow-sm"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Tab 2: Materials & Colors */}
      {tab === "colors" && (
        <div className="space-y-4">
          {/* Case Finish */}
          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              Case Finish
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {CASE_FINISHES.map((finish) => {
                const active = keyboard.caseFinish === finish.id;
                return (
                  <button
                    key={finish.id}
                    type="button"
                    onClick={() => updateKeyboard({ caseFinish: finish.id })}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-indigo-500 bg-indigo-500/15 text-white"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                    }`}
                  >
                    {finish.label}
                  </button>
                );
              })}
            </div>
          </div>

          <ColorPicker
            label="Case Color"
            value={keyboard.caseColor}
            swatches={COLOR_SWATCHES.case}
            onChange={(caseColor) => updateKeyboard({ caseColor })}
          />
          <ColorPicker
            label="Alpha Keycaps"
            value={keyboard.alphaColor}
            swatches={COLOR_SWATCHES.alphas}
            onChange={(alphaColor) => updateKeyboard({ alphaColor })}
          />
          <ColorPicker
            label="Modifier Keycaps"
            value={keyboard.modifierColor}
            swatches={COLOR_SWATCHES.modifiers}
            onChange={(modifierColor) => updateKeyboard({ modifierColor })}
          />
          <ColorPicker
            label="Accent Keys (Esc / Enter / Arrows)"
            value={keyboard.accentColor}
            swatches={COLOR_SWATCHES.accents}
            onChange={(accentColor) => updateKeyboard({ accentColor })}
          />
          <ColorPicker
            label="Desk Mat"
            value={keyboard.deskMatColor}
            swatches={COLOR_SWATCHES.deskMat}
            onChange={(deskMatColor) => updateKeyboard({ deskMatColor })}
          />
        </div>
      )}

      {/* Tab 3: RGB & Switch Audio */}
      {tab === "fx" && (
        <div className="space-y-5">
          {/* RGB Underglow */}
          <div className="space-y-2.5">
            <span className="text-xs font-medium text-zinc-300">
              RGB Underglow
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(["off", "static", "breathing"] as RgbMode[]).map((mode) => {
                const active = keyboard.rgbMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => updateKeyboard({ rgbMode: mode })}
                    className={`rounded-lg border py-1.5 text-xs font-medium capitalize transition-colors ${
                      active
                        ? "border-indigo-500 bg-indigo-500/15 text-white"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
            {keyboard.rgbMode !== "off" && (
              <div className="pt-1">
                <ColorPicker
                  label="Underglow Color"
                  value={keyboard.rgbColor}
                  swatches={COLOR_SWATCHES.rgb}
                  onChange={(rgbColor) => updateKeyboard({ rgbColor })}
                />
              </div>
            )}
          </div>

          <div className="h-px bg-white/10" />

          {/* Switch Sound */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">
                Switch Acoustics (Web Audio)
              </span>
              <button
                type="button"
                onClick={() =>
                  updateKeyboard({ soundEnabled: !keyboard.soundEnabled })
                }
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  keyboard.soundEnabled
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "bg-white/5 text-zinc-400"
                }`}
              >
                {keyboard.soundEnabled ? (
                  <>
                    <Volume2 className="h-3 w-3" /> On
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3 w-3" /> Muted
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {(["linear", "tactile", "clicky"] as SwitchType[]).map((sw) => {
                const active = keyboard.switchType === sw;
                return (
                  <button
                    key={sw}
                    type="button"
                    onClick={() => {
                      updateKeyboard({ switchType: sw });
                      if (keyboard.soundEnabled) {
                        soundEngine.playKeyDown(sw);
                      }
                    }}
                    className={`rounded-lg border py-1.5 text-xs font-medium capitalize transition-colors ${
                      active
                        ? "border-indigo-500 bg-indigo-500/15 text-white"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {sw}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => soundEngine.playKeyDown(keyboard.switchType)}
              className="w-full rounded-lg border border-white/10 bg-white/5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/10"
            >
              Test Switch Sound
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Floating Side Panel */}
      <aside className="pointer-events-auto hidden max-h-[calc(100vh-7.5rem)] w-80 flex-col overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950/80 shadow-2xl backdrop-blur-md md:flex">
        {content}
      </aside>

      {/* Mobile Bottom Sheet */}
      <div className="pointer-events-auto fixed inset-x-0 bottom-0 z-30 md:hidden">
        <div className="rounded-t-2xl border-t border-white/10 bg-zinc-950/95 shadow-2xl backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-3 text-xs font-semibold text-zinc-200"
          >
            <span>Customize Keyboard</span>
            {mobileOpen ? (
              <ChevronDown className="h-4 w-4 text-zinc-400" />
            ) : (
              <ChevronUp className="h-4 w-4 text-zinc-400" />
            )}
          </button>
          {mobileOpen && (
            <div className="max-h-[55vh] overflow-y-auto border-t border-white/10">
              {content}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
