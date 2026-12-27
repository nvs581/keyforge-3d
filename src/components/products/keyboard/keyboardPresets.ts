import type { KeyboardConfig } from "./keyboardSchema";

export interface KeyboardPreset {
  id: string;
  name: string;
  tagline: string;
  previewColors: [string, string, string];
  config: KeyboardConfig;
}

export const KEYBOARD_PRESETS: KeyboardPreset[] = [
  {
    id: "obsidian",
    name: "Obsidian Dark",
    tagline: "Stealth anodized black with indigo accents",
    previewColors: ["#18181b", "#27272a", "#6366f1"],
    config: {
      caseColor: "#18181b",
      caseFinish: "anodized",
      alphaColor: "#27272a",
      modifierColor: "#18181b",
      accentColor: "#6366f1",
      deskMatColor: "#111114",
      rgbMode: "breathing",
      rgbColor: "#6366f1",
      switchType: "linear",
      soundEnabled: true,
    },
  },
  {
    id: "retro9009",
    name: "Retro 9009",
    tagline: "Classic 90s beige with sage & crimson",
    previewColors: ["#e7e2d5", "#c5bfb0", "#ef4444"],
    config: {
      caseColor: "#e7e2d5",
      caseFinish: "matte",
      alphaColor: "#ece7db",
      modifierColor: "#c5bfb0",
      accentColor: "#ef4444",
      deskMatColor: "#1c1917",
      rgbMode: "off",
      rgbColor: "#f59e0b",
      switchType: "tactile",
      soundEnabled: true,
    },
  },
  {
    id: "tokyoNight",
    name: "Tokyo Night",
    tagline: "Midnight navy chassis with neon pink glow",
    previewColors: ["#1e293b", "#2e2a4a", "#ec4899"],
    config: {
      caseColor: "#1e293b",
      caseFinish: "anodized",
      alphaColor: "#1e1b2e",
      modifierColor: "#2e2a4a",
      accentColor: "#ec4899",
      deskMatColor: "#172030",
      rgbMode: "breathing",
      rgbColor: "#38bdf8",
      switchType: "linear",
      soundEnabled: true,
    },
  },
  {
    id: "matcha",
    name: "Matcha",
    tagline: "Botanical green & warm cream PBT",
    previewColors: ["#2f4238", "#e8efe5", "#a3b18a"],
    config: {
      caseColor: "#2f4238",
      caseFinish: "matte",
      alphaColor: "#e8efe5",
      modifierColor: "#5c7a62",
      accentColor: "#a3b18a",
      deskMatColor: "#1a2621",
      rgbMode: "static",
      rgbColor: "#10b981",
      switchType: "tactile",
      soundEnabled: true,
    },
  },
  {
    id: "cyberIce",
    name: "Cyber Ice",
    tagline: "Frosted polycarbonate with sky cyan underglow",
    previewColors: ["#d4d4d8", "#f4f4f5", "#38bdf8"],
    config: {
      caseColor: "#d4d4d8",
      caseFinish: "polycarbonate",
      alphaColor: "#f4f4f5",
      modifierColor: "#cbd5e1",
      accentColor: "#38bdf8",
      deskMatColor: "#172030",
      rgbMode: "breathing",
      rgbColor: "#38bdf8",
      switchType: "clicky",
      soundEnabled: true,
    },
  },
];

export const DEFAULT_KEYBOARD_CONFIG: KeyboardConfig = {
  ...KEYBOARD_PRESETS[0].config,
};
