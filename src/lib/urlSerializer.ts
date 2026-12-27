import {
  DEFAULT_KEYBOARD_CONFIG,
  KEYBOARD_PRESETS,
} from "@/components/products/keyboard/keyboardPresets";
import type { KeyboardSize } from "@/components/products/keyboard/keyLayout";
import type {
  CaseFinish,
  KeyboardConfig,
  LayoutFormat,
  LegendPosition,
  RgbMode,
  SwitchType,
} from "@/components/products/keyboard/keyboardSchema";

export interface SerializedState {
  product: string;
  keyboard: KeyboardConfig;
}

const VALID_SIZES: KeyboardSize[] = ["60%", "65%", "75%", "80%", "100%"];
const VALID_FINISHES: CaseFinish[] = [
  "matte",
  "anodized",
  "glossy",
  "polycarbonate",
];
const VALID_RGB_MODES: RgbMode[] = ["off", "static", "breathing"];
const VALID_SWITCHES: SwitchType[] = ["linear", "tactile", "clicky"];
const VALID_FORMATS: LayoutFormat[] = [
  "qwerty",
  "dvorak",
  "colemak",
  "azerty",
  "katakana",
];
const VALID_LEGEND_POS: LegendPosition[] = [
  "top-left",
  "center",
  "front",
  "blank",
];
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
  params.set("sz", config.size);
  params.set("cc", stripHash(config.caseColor));
  params.set("cf", config.caseFinish);
  params.set("ac", stripHash(config.alphaColor));
  params.set("mc", stripHash(config.modifierColor));
  params.set("xc", stripHash(config.accentColor));
  params.set("dm", stripHash(config.deskMatColor));
  params.set("rm", config.rgbMode);
  params.set("rc", stripHash(config.rgbColor));
  params.set("sw", config.switchType);
  params.set("lf", config.layoutFormat);
  params.set("lp", config.legendPosition);
  return params.toString();
}

export function decodeConfigFromSearchParams(
  search: string
): SerializedState {
  const params = new URLSearchParams(
    search.startsWith("?") ? search.slice(1) : search
  );

  const product = params.get("p") || "keyboard-65";

  const presetId = params.get("preset");
  const matchedPreset = presetId
    ? KEYBOARD_PRESETS.find((p) => p.id === presetId)
    : undefined;
  const base: KeyboardConfig = matchedPreset
    ? { ...matchedPreset.config }
    : { ...DEFAULT_KEYBOARD_CONFIG };

  const sz = params.get("sz") as KeyboardSize | null;
  const cf = params.get("cf") as CaseFinish | null;
  const rm = params.get("rm") as RgbMode | null;
  const sw = params.get("sw") as SwitchType | null;
  const lf = params.get("lf") as LayoutFormat | null;
  const lp = params.get("lp") as LegendPosition | null;

  const keyboard: KeyboardConfig = {
    ...base,
    size: sz && VALID_SIZES.includes(sz) ? sz : base.size,
    caseColor: sanitizeHex(params.get("cc"), base.caseColor),
    caseFinish: cf && VALID_FINISHES.includes(cf) ? cf : base.caseFinish,
    alphaColor: sanitizeHex(params.get("ac"), base.alphaColor),
    modifierColor: sanitizeHex(params.get("mc"), base.modifierColor),
    accentColor: sanitizeHex(params.get("xc"), base.accentColor),
    deskMatColor: sanitizeHex(params.get("dm"), base.deskMatColor),
    rgbMode: rm && VALID_RGB_MODES.includes(rm) ? rm : base.rgbMode,
    rgbColor: sanitizeHex(params.get("rc"), base.rgbColor),
    switchType: sw && VALID_SWITCHES.includes(sw) ? sw : base.switchType,
    layoutFormat: lf && VALID_FORMATS.includes(lf) ? lf : base.layoutFormat,
    legendPosition:
      lp && VALID_LEGEND_POS.includes(lp) ? lp : base.legendPosition,
  };

  return { product, keyboard };
}
