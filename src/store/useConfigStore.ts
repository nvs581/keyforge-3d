import { create } from "zustand";
import {
  DEFAULT_KEYBOARD_CONFIG,
  KEYBOARD_PRESETS,
} from "@/components/products/keyboard/keyboardPresets";
import type {
  CameraPresetId,
  KeyboardConfig,
} from "@/components/products/keyboard/keyboardSchema";

// Transient pressed-key map read directly inside R3F useFrame loops (zero React re-renders)
export const pressedKeyMap = new Map<string, boolean>();

interface ConfigStore {
  activeProductId: string;
  keyboard: KeyboardConfig;
  activePresetId: string | null;
  cameraPreset: CameraPresetId;
  cameraTrigger: number;
  lastTypedKey: string | null;
  exportPngHandler: (() => void) | null;

  setActiveProductId: (id: string) => void;
  updateKeyboard: (patch: Partial<KeyboardConfig>) => void;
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
  activePresetId: KEYBOARD_PRESETS[0].id,
  cameraPreset: "hero",
  cameraTrigger: 0,
  lastTypedKey: null,
  exportPngHandler: null,

  setActiveProductId: (id) => set({ activeProductId: id }),

  updateKeyboard: (patch) =>
    set((state) => ({
      keyboard: { ...state.keyboard, ...patch },
      activePresetId: null,
    })),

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
      activePresetId: KEYBOARD_PRESETS[0].id,
      cameraPreset: "hero",
      cameraTrigger: state.cameraTrigger + 1,
    })),
}));
