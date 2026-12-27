import type { CameraPreset } from "@/components/products/keyboard/keyboardSchema";
import { KEYBOARD_CAMERA_PRESETS } from "@/components/products/keyboard/keyboardSchema";

export interface ProductDefinition {
  id: string;
  name: string;
  shortName: string;
  category: string;
  available: boolean;
  cameraPresets: CameraPreset[];
}

export const PRODUCT_REGISTRY: Record<string, ProductDefinition> = {
  "keyboard-65": {
    id: "keyboard-65",
    name: "65% Mechanical Keyboard",
    shortName: "65% Keyboard",
    category: "Peripherals",
    available: true,
    cameraPresets: KEYBOARD_CAMERA_PRESETS,
  },
  "desk-lamp": {
    id: "desk-lamp",
    name: "Architectural Desk Lamp",
    shortName: "Desk Lamp",
    category: "Coming Soon",
    available: false,
    cameraPresets: KEYBOARD_CAMERA_PRESETS,
  },
  "pc-case": {
    id: "pc-case",
    name: "ITX Aluminum PC Case",
    shortName: "ITX Case",
    category: "Coming Soon",
    available: false,
    cameraPresets: KEYBOARD_CAMERA_PRESETS,
  },
};

export const PRODUCT_LIST: ProductDefinition[] = Object.values(PRODUCT_REGISTRY);

export function getProductDefinition(productId: string): ProductDefinition {
  return PRODUCT_REGISTRY[productId] ?? PRODUCT_REGISTRY["keyboard-65"];
}
