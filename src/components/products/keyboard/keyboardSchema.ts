export type CaseFinish = "matte" | "anodized" | "glossy" | "polycarbonate";
export type SwitchType = "linear" | "tactile" | "clicky";
export type RgbMode = "off" | "static" | "breathing";
export type CameraPresetId = "hero" | "top" | "side" | "macro";

export interface KeyboardConfig {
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
}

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
    position: [4.2, 4.4, 5.4],
    target: [0, 0.1, 0],
  },
  {
    id: "top",
    label: "Top-Down",
    position: [0, 7.2, 0.45],
    target: [0, 0, 0],
  },
  {
    id: "side",
    label: "Profile",
    position: [6.8, 1.4, 1.4],
    target: [0, 0.15, 0],
  },
  {
    id: "macro",
    label: "Macro",
    position: [-2.6, 2.0, 2.8],
    target: [-1.4, 0.25, -0.2],
  },
];

export const COLOR_SWATCHES = {
  case: [
    "#18181b", // Obsidian
    "#27272a", // Gunmetal
    "#d4d4d8", // Silver
    "#e7e2d5", // Retro Cream
    "#1e293b", // Midnight Navy
    "#2f4238", // Forest Green
    "#4c1d95", // Deep Violet
    "#7f1d1d", // Crimson
  ],
  alphas: [
    "#27272a", // Charcoal
    "#f4f4f5", // Pure White
    "#ece7db", // Warm Beige
    "#1e1b2e", // Night Indigo
    "#e8efe5", // Matcha Cream
    "#cbd5e1", // Ice Slate
  ],
  modifiers: [
    "#18181b", // Jet Black
    "#3f3f46", // Slate Gray
    "#c5bfb0", // Retro Taupe
    "#2e2a4a", // Tokyo Dusk
    "#5c7a62", // Matcha Leaf
    "#334155", // Steel Blue
  ],
  accents: [
    "#6366f1", // Indigo
    "#f97316", // Safety Orange
    "#ef4444", // Crimson
    "#10b981", // Emerald
    "#ec4899", // Neon Pink
    "#eab308", // Cyber Yellow
    "#38bdf8", // Sky Cyan
    "#a3b18a", // Sage
  ],
  deskMat: [
    "#111114", // Stealth Black
    "#1c1917", // Warm Charcoal
    "#172030", // Deep Navy
    "#1a2621", // Moss Dark
    "#27212e", // Plum Dark
    "#d6d3cb", // Light Linen
  ],
  rgb: [
    "#6366f1", // Indigo
    "#38bdf8", // Cyan
    "#ec4899", // Magenta
    "#10b981", // Mint
    "#f59e0b", // Amber
    "#f43f5e", // Rose
  ],
};
