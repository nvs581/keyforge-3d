import type { CameraPreset } from "@/components/products/keyboard/keyboardSchema";

export type LampStyle = "cantilever" | "bar" | "dome";
export type LampPartId = "shade" | "ledCore" | "arm" | "joints" | "base";

export interface DeskLampConfig {
  style: LampStyle;
  bodyColor: string;
  accentColor: string;
  lightOn: boolean;
  lightTemp: "warm" | "neutral" | "cool";
  armAngle: number; // -0.35 to 0.35 radians
  hasWirelessCharger: boolean;
  hasUsbHub: boolean;
}

export const DEFAULT_LAMP_CONFIG: DeskLampConfig = {
  style: "cantilever",
  bodyColor: "#18181b",
  accentColor: "#d97706",
  lightOn: true,
  lightTemp: "warm",
  armAngle: 0,
  hasWirelessCharger: true,
  hasUsbHub: true,
};

export const LAMP_PARTS: { id: LampPartId; label: string; description: string }[] = [
  { id: "shade", label: "Lamp Shade / Housing", description: "Anodized aluminum reflector head" },
  { id: "ledCore", label: "LED Diffuser Core", description: "High-CRI COB LED array & lens" },
  { id: "arm", label: "Articulated Arm", description: "Counterbalanced dual-tube arm" },
  { id: "joints", label: "Machined Hinges", description: "Brass/anodized tension joints" },
  { id: "base", label: "Weighted Base", description: "Cast metal base + accessories" },
];

export const LAMP_CAMERA_PRESETS: CameraPreset[] = [
  { id: "hero", label: "Hero", position: [4.8, 3.8, 5.2], target: [0, 1.5, 0] },
  { id: "top", label: "Top-Down", position: [0, 7.5, 1.2], target: [0, 1.2, 0] },
  { id: "side", label: "Profile", position: [6.4, 2.0, 0.4], target: [0, 1.6, 0] },
  { id: "macro", label: "Head Detail", position: [2.2, 3.2, 2.4], target: [0.5, 2.4, 0] },
];
