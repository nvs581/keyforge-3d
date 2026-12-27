"use client";

import { useState } from "react";
import {
  ArrowUpFromLine,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Layers,
  Palette,
  RotateCcw,
  Volume2,
  VolumeX,
  Wrench,
} from "lucide-react";
import {
  CASE_FINISHES,
  COLOR_SWATCHES,
  KEYBOARD_SIZES,
  type LayoutFormat,
  type LegendPosition,
  type RgbMode,
  type SwitchType,
} from "@/components/products/keyboard/keyboardSchema";
import { KEYBOARD_PRESETS } from "@/components/products/keyboard/keyboardPresets";
import type { LampStyle } from "@/components/products/lamp/deskLampSchema";
import type {
  CaseSize,
  SidePanelType,
} from "@/components/products/pccase/pcCaseSchema";
import { ColorPicker } from "@/components/ui/ColorPicker";
import { getProductDefinition } from "@/lib/productRegistry";
import { useConfigStore } from "@/store/useConfigStore";
import { soundEngine } from "@/lib/soundEngine";

type PanelTab = "build" | "style" | "inspect";

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
        checked
          ? "border-indigo-500/60 bg-indigo-500/15 text-white"
          : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
      }`}
    >
      <span>{label}</span>
      <span
        className={`h-4 w-7 rounded-full p-0.5 transition-colors ${
          checked ? "bg-indigo-500" : "bg-zinc-700"
        }`}
      >
        <span
          className={`block h-3 w-3 rounded-full bg-white transition-transform ${
            checked ? "translate-x-3" : "translate-x-0"
          }`}
        />
      </span>
    </button>
  );
}

export function ConfigPanel() {
  const [tab, setTab] = useState<PanelTab>("build");
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeProductId = useConfigStore((s) => s.activeProductId);
  const keyboard = useConfigStore((s) => s.keyboard);
  const lamp = useConfigStore((s) => s.lamp);
  const pcCase = useConfigStore((s) => s.pcCase);

  const explodedAmount = useConfigStore((s) => s.explodedAmount);
  const hiddenParts = useConfigStore((s) => s.hiddenParts);
  const liftedPart = useConfigStore((s) => s.liftedPart);

  const activePresetId = useConfigStore((s) => s.activePresetId);
  const updateKeyboard = useConfigStore((s) => s.updateKeyboard);
  const updateLamp = useConfigStore((s) => s.updateLamp);
  const updatePcCase = useConfigStore((s) => s.updatePcCase);
  const applyPreset = useConfigStore((s) => s.applyPreset);

  const setExplodedAmount = useConfigStore((s) => s.setExplodedAmount);
  const toggleHiddenPart = useConfigStore((s) => s.toggleHiddenPart);
  const toggleLiftedPart = useConfigStore((s) => s.toggleLiftedPart);
  const resetInspection = useConfigStore((s) => s.resetInspection);

  const product = getProductDefinition(activeProductId);

  const content = (
    <div className="flex flex-col gap-4 p-4">
      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-white/5 p-1">
        {(
          [
            { id: "build", label: "Build", icon: Wrench },
            { id: "style", label: "Style", icon: Palette },
            { id: "inspect", label: "3D Layers", icon: Layers },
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

      {/* TAB: 3D LAYERS / EXPLODED VIEW (Works for ALL 3 Products!) */}
      {tab === "inspect" && (
        <div className="space-y-4">
          <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white">
                Exploded View
              </span>
              <span className="font-mono text-xs text-indigo-300">
                {Math.round(explodedAmount * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={explodedAmount}
              onChange={(e) => setExplodedAmount(parseFloat(e.target.value))}
              className="w-full accent-indigo-500"
            />
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => setExplodedAmount(explodedAmount > 0.1 ? 0 : 1)}
                className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-zinc-200 hover:bg-white/15"
              >
                {explodedAmount > 0.1 ? "Assemble" : "Explode All"}
              </button>
              <button
                type="button"
                onClick={resetInspection}
                className="flex items-center gap-1 text-[11px] text-zinc-400 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" /> Reset Layers
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Inspect, Lift or Remove Parts
            </p>
            {product.parts.map((part) => {
              const isHidden = hiddenParts.includes(part.id);
              const isLifted = liftedPart === part.id;
              return (
                <div
                  key={part.id}
                  className={`flex items-center justify-between rounded-xl border p-2.5 transition-colors ${
                    isLifted
                      ? "border-indigo-500/60 bg-indigo-500/10"
                      : isHidden
                        ? "border-white/5 bg-white/[0.01] opacity-55"
                        : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-xs font-semibold text-white">
                      {part.label}
                    </p>
                    <p className="truncate text-[10px] text-zinc-400">
                      {part.description}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      disabled={isHidden}
                      onClick={() => toggleLiftedPart(part.id)}
                      title={isLifted ? "Lower part" : "Lift part to inspect"}
                      className={`rounded-lg p-1.5 transition-colors disabled:opacity-30 ${
                        isLifted
                          ? "bg-indigo-500 text-white"
                          : "bg-white/5 text-zinc-300 hover:bg-white/15"
                      }`}
                    >
                      <ArrowUpFromLine className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleHiddenPart(part.id)}
                      title={isHidden ? "Show part" : "Hide / remove part"}
                      className={`rounded-lg p-1.5 transition-colors ${
                        isHidden
                          ? "bg-rose-500/20 text-rose-300"
                          : "bg-white/5 text-zinc-300 hover:bg-white/15"
                      }`}
                    >
                      {isHidden ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== KEYBOARD CONTROLS ==================== */}
      {activeProductId === "keyboard-65" && tab === "build" && (
        <div className="space-y-4">
          {/* Form Factor / Size */}
          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              Keyboard Size
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {KEYBOARD_SIZES.map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => updateKeyboard({ size: sz.id })}
                  className={`rounded-lg border px-2 py-1.5 text-center transition-colors ${
                    keyboard.size === sz.id
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <div className="text-xs font-semibold">{sz.label}</div>
                  <div className="text-[10px] text-zinc-500">{sz.keys}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Lettering Format */}
          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              Lettering Format
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "qwerty", label: "QWERTY" },
                  { id: "dvorak", label: "Dvorak" },
                  { id: "colemak", label: "Colemak" },
                  { id: "azerty", label: "AZERTY" },
                  { id: "katakana", label: "Katakana" },
                ] as { id: LayoutFormat; label: string }[]
              ).map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => updateKeyboard({ layoutFormat: fmt.id })}
                  className={`rounded-lg border py-1.5 text-xs font-medium transition-colors ${
                    keyboard.layoutFormat === fmt.id
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Legend Position */}
          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              Legend Position
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: "top-left", label: "Top-Left" },
                  { id: "center", label: "Centered" },
                  { id: "front", label: "Side / Front" },
                  { id: "blank", label: "Stealth Blank" },
                ] as { id: LegendPosition; label: string }[]
              ).map((pos) => (
                <button
                  key={pos.id}
                  type="button"
                  onClick={() => updateKeyboard({ legendPosition: pos.id })}
                  className={`rounded-lg border py-1.5 text-xs font-medium transition-colors ${
                    keyboard.legendPosition === pos.id
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>

          {/* Hardware Add-Ons */}
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">
              Hardware Add-Ons
            </span>
            <ToggleRow
              label="Rotary Encoder Knob"
              checked={keyboard.hasRotaryKnob}
              onChange={(hasRotaryKnob) => updateKeyboard({ hasRotaryKnob })}
            />
            <ToggleRow
              label="OLED Status Screen"
              checked={keyboard.hasOledScreen}
              onChange={(hasOledScreen) => updateKeyboard({ hasOledScreen })}
            />
            <ToggleRow
              label="Coiled Aviator Cable"
              checked={keyboard.hasCoiledCable}
              onChange={(hasCoiledCable) => updateKeyboard({ hasCoiledCable })}
            />
            <ToggleRow
              label="Ergonomic Wrist Rest"
              checked={keyboard.hasWristRest}
              onChange={(hasWristRest) => updateKeyboard({ hasWristRest })}
            />
          </div>

          {/* Curated Presets */}
          <div className="space-y-2 pt-1">
            <span className="text-xs font-medium text-zinc-300">
              Quick Presets
            </span>
            <div className="space-y-1.5">
              {KEYBOARD_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className={`flex w-full items-center justify-between rounded-xl border p-2.5 text-left transition-all ${
                    activePresetId === preset.id
                      ? "border-indigo-500/70 bg-indigo-500/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-white">
                      {preset.name}
                    </p>
                    <p className="text-[10px] text-zinc-400">
                      {preset.tagline}
                    </p>
                  </div>
                  <div className="flex -space-x-1.5 pl-2">
                    {preset.previewColors.map((hex, i) => (
                      <span
                        key={i}
                        className="h-4 w-4 rounded-full border border-zinc-900"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeProductId === "keyboard-65" && tab === "style" && (
        <div className="space-y-4">
          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              Case Finish
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {CASE_FINISHES.map((finish) => (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => updateKeyboard({ caseFinish: finish.id })}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    keyboard.caseFinish === finish.id
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {finish.label}
                </button>
              ))}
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
            label="Accent Keys"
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

          <div className="h-px bg-white/10" />

          {/* RGB & Switch Sound */}
          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              RGB Underglow
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(["off", "static", "breathing"] as RgbMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => updateKeyboard({ rgbMode: mode })}
                  className={`rounded-lg border py-1.5 text-xs font-medium capitalize ${
                    keyboard.rgbMode === mode
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 text-zinc-400"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            {keyboard.rgbMode !== "off" && (
              <ColorPicker
                label="RGB Color"
                value={keyboard.rgbColor}
                swatches={COLOR_SWATCHES.rgb}
                onChange={(rgbColor) => updateKeyboard({ rgbColor })}
              />
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">
                Switch Acoustics
              </span>
              <button
                type="button"
                onClick={() =>
                  updateKeyboard({ soundEnabled: !keyboard.soundEnabled })
                }
                className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-zinc-200"
              >
                {keyboard.soundEnabled ? (
                  <>
                    <Volume2 className="h-3 w-3 text-emerald-400" /> On
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3 w-3 text-zinc-400" /> Muted
                  </>
                )}
              </button>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(["linear", "tactile", "clicky"] as SwitchType[]).map((sw) => (
                <button
                  key={sw}
                  type="button"
                  onClick={() => {
                    updateKeyboard({ switchType: sw });
                    if (keyboard.soundEnabled) soundEngine.playKeyDown(sw);
                  }}
                  className={`rounded-lg border py-1.5 text-xs font-medium capitalize ${
                    keyboard.switchType === sw
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 text-zinc-400"
                  }`}
                >
                  {sw}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== DESK LAMP CONTROLS ==================== */}
      {activeProductId === "desk-lamp" && tab === "build" && (
        <div className="space-y-4">
          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              Shade Style
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "cantilever", label: "Cantilever" },
                  { id: "bar", label: "Light Bar" },
                  { id: "dome", label: "Studio Dome" },
                ] as { id: LampStyle; label: string }[]
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => updateLamp({ style: st.id })}
                  className={`rounded-lg border py-1.5 text-xs font-medium ${
                    lamp.style === st.id
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 text-zinc-400"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">
                Arm Articulation
              </span>
              <span className="font-mono text-[11px] text-zinc-400">
                {Math.round((lamp.armAngle * 180) / Math.PI)}°
              </span>
            </div>
            <input
              type="range"
              min={-0.35}
              max={0.35}
              step={0.01}
              value={lamp.armAngle}
              onChange={(e) =>
                updateLamp({ armAngle: parseFloat(e.target.value) })
              }
              className="w-full accent-indigo-500"
            />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              Color Temperature
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(["warm", "neutral", "cool"] as const).map((temp) => (
                <button
                  key={temp}
                  type="button"
                  onClick={() => updateLamp({ lightTemp: temp })}
                  className={`rounded-lg border py-1.5 text-xs font-medium capitalize ${
                    lamp.lightTemp === temp
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 text-zinc-400"
                  }`}
                >
                  {temp}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">
              Features & Add-Ons
            </span>
            <ToggleRow
              label="LED Light Power"
              checked={lamp.lightOn}
              onChange={(lightOn) => updateLamp({ lightOn })}
            />
            <ToggleRow
              label="Qi Wireless Charging Pad"
              checked={lamp.hasWirelessCharger}
              onChange={(hasWirelessCharger) =>
                updateLamp({ hasWirelessCharger })
              }
            />
            <ToggleRow
              label="Integrated USB-C Hub"
              checked={lamp.hasUsbHub}
              onChange={(hasUsbHub) => updateLamp({ hasUsbHub })}
            />
          </div>
        </div>
      )}

      {activeProductId === "desk-lamp" && tab === "style" && (
        <div className="space-y-4">
          <ColorPicker
            label="Lamp Body"
            value={lamp.bodyColor}
            swatches={COLOR_SWATCHES.case}
            onChange={(bodyColor) => updateLamp({ bodyColor })}
          />
          <ColorPicker
            label="Hinge & Hardware Accent"
            value={lamp.accentColor}
            swatches={COLOR_SWATCHES.accents}
            onChange={(accentColor) => updateLamp({ accentColor })}
          />
          <ColorPicker
            label="Desk Mat"
            value={keyboard.deskMatColor}
            swatches={COLOR_SWATCHES.deskMat}
            onChange={(deskMatColor) => updateKeyboard({ deskMatColor })}
          />
        </div>
      )}

      {/* ==================== ITX PC CASE CONTROLS ==================== */}
      {activeProductId === "pc-case" && tab === "build" && (
        <div className="space-y-4">
          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              Chassis Volume
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "10L", label: "10L Slim" },
                  { id: "15L", label: "15L Tower" },
                  { id: "open", label: "Open Frame" },
                ] as { id: CaseSize; label: string }[]
              ).map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => updatePcCase({ size: sz.id })}
                  className={`rounded-lg border py-1.5 text-xs font-medium ${
                    pcCase.size === sz.id
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 text-zinc-400"
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-medium text-zinc-300">
              Side Panel Material
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "glass", label: "Glass" },
                  { id: "mesh", label: "Mesh" },
                  { id: "solid", label: "Solid Alu" },
                ] as { id: SidePanelType; label: string }[]
              ).map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => updatePcCase({ sidePanel: sp.id })}
                  className={`rounded-lg border py-1.5 text-xs font-medium ${
                    pcCase.sidePanel === sp.id
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-white/10 text-zinc-400"
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-zinc-300">
              Hardware Add-Ons
            </span>
            <ToggleRow
              label="Top Carry Handle"
              checked={pcCase.hasTopHandle}
              onChange={(hasTopHandle) => updatePcCase({ hasTopHandle })}
            />
            <ToggleRow
              label="AIO Liquid Cooler"
              checked={pcCase.hasAioCooler}
              onChange={(hasAioCooler) => updatePcCase({ hasAioCooler })}
            />
            <ToggleRow
              label="Spinning GPU Fans"
              checked={pcCase.fansSpinning}
              onChange={(fansSpinning) => updatePcCase({ fansSpinning })}
            />
          </div>
        </div>
      )}

      {activeProductId === "pc-case" && tab === "style" && (
        <div className="space-y-4">
          <ColorPicker
            label="Chassis Aluminum"
            value={pcCase.chassisColor}
            swatches={COLOR_SWATCHES.case}
            onChange={(chassisColor) => updatePcCase({ chassisColor })}
          />
          <ColorPicker
            label="Handle & Accent"
            value={pcCase.accentColor}
            swatches={COLOR_SWATCHES.accents}
            onChange={(accentColor) => updatePcCase({ accentColor })}
          />
          <ColorPicker
            label="Internal RGB"
            value={pcCase.rgbColor}
            swatches={COLOR_SWATCHES.rgb}
            onChange={(rgbColor) => updatePcCase({ rgbColor })}
          />
          <ColorPicker
            label="Desk Mat"
            value={keyboard.deskMatColor}
            swatches={COLOR_SWATCHES.deskMat}
            onChange={(deskMatColor) => updateKeyboard({ deskMatColor })}
          />
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside className="pointer-events-auto hidden max-h-[calc(100dvh-8rem)] w-72 flex-col overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950/85 shadow-2xl backdrop-blur-md md:flex lg:w-80">
        {content}
      </aside>

      {/* Mobile-First Bottom Sheet */}
      <div className="pointer-events-auto fixed inset-x-0 bottom-0 z-30 md:hidden">
        <div className="rounded-t-2xl border-t border-white/15 bg-zinc-950/95 pb-[env(safe-area-inset-bottom)] shadow-2xl backdrop-blur-xl">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex w-full flex-col items-center gap-1.5 px-4 pb-3 pt-2 text-xs font-semibold text-zinc-100"
          >
            <span className="h-1 w-10 rounded-full bg-white/20" />
            <div className="flex w-full items-center justify-between">
              <span>Customize {product.shortName}</span>
              {mobileOpen ? (
                <ChevronDown className="h-4 w-4 text-zinc-400" />
              ) : (
                <ChevronUp className="h-4 w-4 text-zinc-400" />
              )}
            </div>
          </button>
          {mobileOpen && (
            <div className="max-h-[60dvh] overflow-y-auto border-t border-white/10">
              {content}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
