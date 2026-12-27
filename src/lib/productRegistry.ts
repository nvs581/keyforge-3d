import type { CameraPreset } from "@/components/products/keyboard/keyboardSchema";
import {
  KEYBOARD_CAMERA_PRESETS,
  KEYBOARD_PARTS,
} from "@/components/products/keyboard/keyboardSchema";
import {
  LAMP_CAMERA_PRESETS,
  LAMP_PARTS,
} from "@/components/products/lamp/deskLampSchema";
import {
  PC_CASE_CAMERA_PRESETS,
  PC_CASE_PARTS,
} from "@/components/products/pccase/pcCaseSchema";

export interface ProductPartMeta {
  id: string;
  label: string;
  description: string;
}

export interface ProductDefinition {
  id: "keyboard-65" | "desk-lamp" | "pc-case";
  name: string;
  shortName: string;
  category: string;
  available: boolean;
  cameraPresets: CameraPreset[];
  parts: ProductPartMeta[];
}

export const PRODUCT_REGISTRY: Record<string, ProductDefinition> = {
  "keyboard-65": {
    id: "keyboard-65",
    name: "Custom Mechanical Keyboard",
    shortName: "Keyboard",
    category: "Peripherals",
    available: true,
    cameraPresets: KEYBOARD_CAMERA_PRESETS,
    parts: KEYBOARD_PARTS,
  },
  "desk-lamp": {
    id: "desk-lamp",
    name: "Architectural Desk Lamp",
    shortName: "Desk Lamp",
    category: "Lighting",
    available: true,
    cameraPresets: LAMP_CAMERA_PRESETS,
    parts: LAMP_PARTS,
  },
  "pc-case": {
    id: "pc-case",
    name: "ITX Aluminum PC Case",
    shortName: "ITX Case",
    category: "Hardware",
    available: true,
    cameraPresets: PC_CASE_CAMERA_PRESETS,
    parts: PC_CASE_PARTS,
  },
};

export const PRODUCT_LIST: ProductDefinition[] = Object.values(PRODUCT_REGISTRY);

export function getProductDefinition(productId: string): ProductDefinition {
  return PRODUCT_REGISTRY[productId] ?? PRODUCT_REGISTRY["keyboard-65"];
}
