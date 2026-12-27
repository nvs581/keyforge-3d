import type { KeyboardSize } from "./keyLayout";
import type { LayoutFormat, LegendPosition } from "./legendTexture";

export type { LayoutFormat, LegendPosition };

export type CaseFinish = "matte" | "anodized" | "glossy" | "polycarbonate";
export type SwitchType = "linear" | "tactile" | "clicky";
export type RgbMode = "off" | "static" | "breathing";
export type CameraPresetId = "hero" | "top" | "side" | "macro";
export type KeyboardPartId =
  | "keycaps"
  | "switches"
  | "plate"
  | "pcb"
  | "case";

export interface KeyboardConfig {
  size: KeyboardSize;
  caseColor: string;
  caseFinish: CaseFinish;
  alphaColor: string;
  modifierColor: string;
  accentColor: string;
  deskMatColor: string;
  rgbMode: RgbMode;
  rgbColor: string;
  switchType: SwitchType;
  soundEnabled: boolean;
  // Lettering / Legends
  layoutFormat: LayoutFormat;
  legendPosition: LegendPosition;
  // Add-on hardware parts
  hasRotaryKnob: boolean;
  hasOledScreen: boolean;
  hasWristRest: boolean;
  hasCoiledCable: boolean;
}

export const KEYBOARD_SIZES: { id: KeyboardSize; label: string; keys: string }[] = [
  { id: "60%", label: "60%", keys: "61 keys" },
  { id: "65%", label: "65%", keys: "68 keys" },
  { id: "75%", label: "75%", keys: "83 keys" },
  { id: "80%", label: "TKL 80%", keys: "87 keys" },
  { id: "100%", label: "100% Full", keys: "104 keys" },
];

export const KEYBOARD_PARTS: { id: KeyboardPartId; label: string; description: string }[] = [
  { id: "keycaps", label: "Keycaps", description: "Double-shot PBT sculpted keycaps" },
  { id: "switches", label: "Mechanical Switches", description: "Hot-swap switch housings & stems" },
  { id: "plate", label: "Switch Plate", description: "Brushed aluminum mounting plate" },
  { id: "pcb", label: "Hot-Swap PCB", description: "Matte black PCB with gold pads" },
  { id: "case", label: "CNC Case & Underglow", description: "Machined chassis + RGB diffuser" },
];

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface MaterialFinishSpec {
  id: CaseFinish;
  label: string;
  roughness: number;
  metalness: number;
  opacity?: number;
  transparent?: boolean;
}

export const CASE_FINISHES: MaterialFinishSpec[] = [
  { id: "matte", label: "Matte Alu", roughness: 0.62, metalness: 0.35 },
  { id: "anodized", label: "Anodized", roughness: 0.28, metalness: 0.85 },
  { id: "glossy", label: "Glossy", roughness: 0.12, metalness: 0.25 },
  {
    id: "polycarbonate",
    label: "Frosted PC",
    roughness: 0.35,
    metalness: 0.05,
    opacity: 0.84,
    transparent: true,
  },
];

export const CASE_FINISH_MAP: Record<CaseFinish, MaterialFinishSpec> =
  CASE_FINISHES.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<CaseFinish, MaterialFinishSpec>
  );

export const KEYBOARD_CAMERA_PRESETS: CameraPreset[] = [
  {
    id: "hero",
    label: "Hero",
    position: [4.8, 4.8, 6.2],
    target: [0, 0.2, 0],
  },
  {
    id: "top",
    label: "Top-Down",
    position: [0, 8.2, 0.55],
    target: [0, 0, 0],
  },
  {
    id: "side",
    label: "Profile",
    position: [7.6, 1.8, 1.6],
    target: [0, 0.25, 0],
  },
  {
    id: "macro",
    label: "Macro",
    position: [-2.8, 2.2, 3.0],
    target: [-1.4, 0.25, -0.2],
  },
];

export const COLOR_SWATCHES = {
  case: [
    "#18181b",
    "#27272a",
    "#d4d4d8",
    "#e7e2d5",
    "#1e293b",
    "#2f4238",
    "#4c1d95",
    "#7f1d1d",
  ],
  alphas: [
    "#27272a",
    "#f4f4f5",
    "#ece7db",
    "#1e1b2e",
    "#e8efe5",
    "#cbd5e1",
  ],
  modifiers: [
    "#18181b",
    "#3f3f46",
    "#c5bfb0",
    "#2e2a4a",
    "#5c7a62",
    "#334155",
  ],
  accents: [
    "#6366f1",
    "#f97316",
    "#ef4444",
    "#10b981",
    "#ec4899",
    "#eab308",
    "#38bdf8",
    "#a3b18a",
  ],
  deskMat: [
    "#111114",
    "#1c1917",
    "#172030",
    "#1a2621",
    "#27212e",
    "#d6d3cb",
  ],
  rgb: [
    "#6366f1",
    "#38bdf8",
    "#ec4899",
    "#10b981",
    "#f59e0b",
    "#f43f5e",
  ],
};
