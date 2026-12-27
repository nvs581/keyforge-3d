import type { CameraPreset } from "@/components/products/keyboard/keyboardSchema";

export type CaseSize = "10L" | "15L" | "open";
export type SidePanelType = "glass" | "mesh" | "solid";
export type PcCasePartId =
  | "sidePanel"
  | "topPanel"
  | "gpu"
  | "motherboard"
  | "psu"
  | "frame";

export interface PcCaseConfig {
  size: CaseSize;
  chassisColor: string;
  accentColor: string;
  sidePanel: SidePanelType;
  rgbColor: string;
  fansSpinning: boolean;
  hasTopHandle: boolean;
  hasAioCooler: boolean;
}

export const DEFAULT_PC_CASE_CONFIG: PcCaseConfig = {
  size: "15L",
  chassisColor: "#18181b",
  accentColor: "#6366f1",
  sidePanel: "glass",
  rgbColor: "#38bdf8",
  fansSpinning: true,
  hasTopHandle: true,
  hasAioCooler: true,
};

export const PC_CASE_PARTS: { id: PcCasePartId; label: string; description: string }[] = [
  { id: "sidePanel", label: "Side Panel", description: "Tempered glass / mesh / aluminum" },
  { id: "topPanel", label: "Top Exhaust Panel", description: "Vented top cover & carry handle" },
  { id: "gpu", label: "Triple-Fan GPU", description: "Dedicated graphics card + RGB bar" },
  { id: "motherboard", label: "ITX Motherboard & Cooler", description: "Mini-ITX board, RAM & CPU block" },
  { id: "psu", label: "SFX Power Supply", description: "Modular 850W SFX PSU" },
  { id: "frame", label: "CNC Aluminum Frame", description: "Unibody chassis & front I/O" },
];

export const PC_CASE_CAMERA_PRESETS: CameraPreset[] = [
  { id: "hero", label: "Hero", position: [4.8, 3.4, 5.4], target: [0, 1.35, 0] },
  { id: "top", label: "Top-Down", position: [0, 7.2, 1.2], target: [0, 1.2, 0] },
  { id: "side", label: "Interior", position: [0.3, 1.5, 5.8], target: [0, 1.35, 0] },
  { id: "macro", label: "GPU Detail", position: [2.2, 1.6, 3.2], target: [0.2, 1.1, 0.2] },
];
