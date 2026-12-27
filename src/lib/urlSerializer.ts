import {
  DEFAULT_KEYBOARD_CONFIG,
  KEYBOARD_PRESETS,
} from "@/components/products/keyboard/keyboardPresets";
import type {
  CaseFinish,
  KeyboardConfig,
  RgbMode,
  SwitchType,
} from "@/components/products/keyboard/keyboardSchema";

export interface SerializedState {
  product: string;
  keyboard: KeyboardConfig;
}

const VALID_FINISHES: CaseFinish[] = [
  "matte",
  "anodized",
  "glossy",
  "polycarbonate",
];
const VALID_RGB_MODES: RgbMode[] = ["off", "static", "breathing"];
const VALID_SWITCHES: SwitchType[] = ["linear", "tactile", "clicky"];
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

function sanitizeHex(value: string | null, fallback: string): string {
  if (!value) return fallback;
  const normalized = value.startsWith("#") ? value : `#${value}`;
  return HEX_COLOR_RE.test(normalized) ? normalized.toLowerCase() : fallback;
}

function stripHash(hex: string): string {
  return hex.replace(/^#/, "").toLowerCase();
}

export function encodeConfigToSearchParams(
  product: string,
  config: KeyboardConfig
): string {
  const params = new URLSearchParams();
  params.set("p", product);
  params.set("cc", stripHash(config.caseColor));
  params.set("cf", config.caseFinish);
  params.set("ac", stripHash(config.alphaColor));
  params.set("mc", stripHash(config.modifierColor));
  params.set("xc", stripHash(config.accentColor));
  params.set("dm", stripHash(config.deskMatColor));
  params.set("rm", config.rgbMode);
  params.set("rc", stripHash(config.rgbColor));
  params.set("sw", config.switchType);
  return params.toString();
}

export function decodeConfigFromSearchParams(
  search: string
): SerializedState {
  const params = new URLSearchParams(
    search.startsWith("?") ? search.slice(1) : search
  );

  const product = params.get("p") || "keyboard-65";

  // Allow optional ?preset=tokyoNight shortcut
  const presetId = params.get("preset");
  const matchedPreset = presetId
    ? KEYBOARD_PRESETS.find((p) => p.id === presetId)
    : undefined;
  const base: KeyboardConfig = matchedPreset
    ? { ...matchedPreset.config }
    : { ...DEFAULT_KEYBOARD_CONFIG };

  const cf = params.get("cf") as CaseFinish | null;
  const rm = params.get("rm") as RgbMode | null;
  const sw = params.get("sw") as SwitchType | null;

  const keyboard: KeyboardConfig = {
    caseColor: sanitizeHex(params.get("cc"), base.caseColor),
    caseFinish: cf && VALID_FINISHES.includes(cf) ? cf : base.caseFinish,
    alphaColor: sanitizeHex(params.get("ac"), base.alphaColor),
    modifierColor: sanitizeHex(params.get("mc"), base.modifierColor),
    accentColor: sanitizeHex(params.get("xc"), base.accentColor),
    deskMatColor: sanitizeHex(params.get("dm"), base.deskMatColor),
    rgbMode: rm && VALID_RGB_MODES.includes(rm) ? rm : base.rgbMode,
    rgbColor: sanitizeHex(params.get("rc"), base.rgbColor),
    switchType: sw && VALID_SWITCHES.includes(sw) ? sw : base.switchType,
    soundEnabled: base.soundEnabled,
  };

  return { product, keyboard };
}
