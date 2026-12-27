import { create } from "zustand";
import {
  DEFAULT_KEYBOARD_CONFIG,
  KEYBOARD_PRESETS,
} from "@/components/products/keyboard/keyboardPresets";
import type {
  CameraPresetId,
  KeyboardConfig,
} from "@/components/products/keyboard/keyboardSchema";
import {
  DEFAULT_LAMP_CONFIG,
  type DeskLampConfig,
} from "@/components/products/lamp/deskLampSchema";
import {
  DEFAULT_PC_CASE_CONFIG,
  type PcCaseConfig,
} from "@/components/products/pccase/pcCaseSchema";

// Transient pressed-key map read directly inside R3F useFrame loops (zero React re-renders)
export const pressedKeyMap = new Map<string, boolean>();

interface ConfigStore {
  activeProductId: string;
  keyboard: KeyboardConfig;
  lamp: DeskLampConfig;
  pcCase: PcCaseConfig;

  // 3D Inspection: Exploded view & per-part lift / hide
  explodedAmount: number; // 0 to 1
  hiddenParts: string[];
  liftedPart: string | null;

  activePresetId: string | null;
  cameraPreset: CameraPresetId;
  cameraTrigger: number;
  lastTypedKey: string | null;
  exportPngHandler: (() => void) | null;

  setActiveProductId: (id: string) => void;
  updateKeyboard: (patch: Partial<KeyboardConfig>) => void;
  updateLamp: (patch: Partial<DeskLampConfig>) => void;
  updatePcCase: (patch: Partial<PcCaseConfig>) => void;

  setExplodedAmount: (val: number) => void;
  toggleHiddenPart: (partId: string) => void;
  toggleLiftedPart: (partId: string) => void;
  resetInspection: () => void;

  applyPreset: (presetId: string) => void;
  hydrateFromUrl: (product: string, config: KeyboardConfig) => void;
  setCameraPreset: (preset: CameraPresetId) => void;
  setLastTypedKey: (label: string | null) => void;
  setExportPngHandler: (fn: (() => void) | null) => void;
  resetAll: () => void;
}

export const useConfigStore = create<ConfigStore>((set) => ({
  activeProductId: "keyboard-65",
  keyboard: { ...DEFAULT_KEYBOARD_CONFIG },
  lamp: { ...DEFAULT_LAMP_CONFIG },
  pcCase: { ...DEFAULT_PC_CASE_CONFIG },

  explodedAmount: 0,
  hiddenParts: [],
  liftedPart: null,

  activePresetId: KEYBOARD_PRESETS[0].id,
  cameraPreset: "hero",
  cameraTrigger: 0,
  lastTypedKey: null,
  exportPngHandler: null,

  setActiveProductId: (id) =>
    set((state) => ({
      activeProductId: id,
      explodedAmount: 0,
      hiddenParts: [],
      liftedPart: null,
      cameraPreset: "hero",
      cameraTrigger: state.cameraTrigger + 1,
    })),

  updateKeyboard: (patch) =>
    set((state) => ({
      keyboard: { ...state.keyboard, ...patch },
      activePresetId: null,
    })),

  updateLamp: (patch) =>
    set((state) => ({
      lamp: { ...state.lamp, ...patch },
    })),

  updatePcCase: (patch) =>
    set((state) => ({
      pcCase: { ...state.pcCase, ...patch },
    })),

  setExplodedAmount: (val) =>
    set({ explodedAmount: Math.max(0, Math.min(1, val)) }),

  toggleHiddenPart: (partId) =>
    set((state) => ({
      hiddenParts: state.hiddenParts.includes(partId)
        ? state.hiddenParts.filter((id) => id !== partId)
        : [...state.hiddenParts, partId],
      liftedPart: state.liftedPart === partId ? null : state.liftedPart,
    })),

  toggleLiftedPart: (partId) =>
    set((state) => ({
      liftedPart: state.liftedPart === partId ? null : partId,
    })),

  resetInspection: () =>
    set({ explodedAmount: 0, hiddenParts: [], liftedPart: null }),

  applyPreset: (presetId) => {
    const found = KEYBOARD_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    set((state) => ({
      keyboard: {
        ...found.config,
        soundEnabled: state.keyboard.soundEnabled,
      },
      activePresetId: found.id,
    }));
  },

  hydrateFromUrl: (product, config) =>
    set({
      activeProductId: product,
      keyboard: config,
      activePresetId: null,
    }),

  setCameraPreset: (preset) =>
    set((state) => ({
      cameraPreset: preset,
      cameraTrigger: state.cameraTrigger + 1,
    })),

  setLastTypedKey: (label) => set({ lastTypedKey: label }),

  setExportPngHandler: (fn) => set({ exportPngHandler: fn }),

  resetAll: () =>
    set((state) => ({
      keyboard: { ...DEFAULT_KEYBOARD_CONFIG },
      lamp: { ...DEFAULT_LAMP_CONFIG },
      pcCase: { ...DEFAULT_PC_CASE_CONFIG },
      explodedAmount: 0,
      hiddenParts: [],
      liftedPart: null,
      activePresetId: KEYBOARD_PRESETS[0].id,
      cameraPreset: "hero",
      cameraTrigger: state.cameraTrigger + 1,
    })),
}));
