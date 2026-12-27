import * as THREE from "three";

export type LegendPosition = "top-left" | "center" | "front" | "blank";
export type LayoutFormat = "qwerty" | "dvorak" | "colemak" | "azerty" | "katakana";

const LAYOUT_MAPS: Record<Exclude<LayoutFormat, "qwerty">, Record<string, string>> = {
  dvorak: {
    KeyQ: "'", KeyW: ",", KeyE: ".", KeyR: "P", KeyT: "Y", KeyY: "F", KeyU: "G", KeyI: "C", KeyO: "R", KeyP: "L",
    KeyA: "A", KeyS: "O", KeyD: "E", KeyF: "U", KeyG: "I", KeyH: "D", KeyJ: "H", KeyK: "T", KeyL: "N", Semicolon: "S",
    KeyZ: ";", KeyX: "Q", KeyC: "J", KeyV: "K", KeyB: "X", KeyN: "B", KeyM: "M", Comma: "W", Period: "V", Slash: "Z",
  },
  colemak: {
    KeyQ: "Q", KeyW: "W", KeyE: "F", KeyR: "P", KeyT: "G", KeyY: "J", KeyU: "L", KeyI: "U", KeyO: "Y", KeyP: ";",
    KeyA: "A", KeyS: "R", KeyD: "S", KeyF: "T", KeyG: "D", KeyH: "H", KeyJ: "N", KeyK: "E", KeyL: "I", Semicolon: "O",
    KeyZ: "Z", KeyX: "X", KeyC: "C", KeyV: "V", KeyB: "B", KeyN: "K", KeyM: "M",
  },
  azerty: {
    KeyQ: "A", KeyW: "Z", KeyA: "Q", KeyZ: "W", KeyM: ",", Semicolon: "M", Comma: ";", Period: ":", Slash: "!",
  },
  katakana: {
    KeyQ: "タ", KeyW: "テ", KeyE: "イ", KeyR: "ス", KeyT: "カ", KeyY: "ン", KeyU: "ナ", KeyI: "ニ", KeyO: "ラ", KeyP: "セ",
    KeyA: "チ", KeyS: "ト", KeyD: "シ", KeyF: "ハ", KeyG: "キ", KeyH: "ク", KeyJ: "マ", KeyK: "ノ", KeyL: "リ",
    KeyZ: "ツ", KeyX: "サ", KeyC: "ソ", KeyV: "ヒ", KeyB: "コ", KeyN: "ミ", KeyM: "モ",
  },
};

export function getLegendLabel(
  code: string,
  defaultLabel: string,
  format: LayoutFormat
): string {
  if (format === "qwerty") return defaultLabel;
  return LAYOUT_MAPS[format][code] ?? defaultLabel;
}

function getContrastColor(hex: string): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) || 0;
  const g = parseInt(clean.slice(2, 4), 16) || 0;
  const b = parseInt(clean.slice(4, 6), 16) || 0;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? "#18181b" : "#f4f4f5";
}

const textureCache = new Map<string, THREE.CanvasTexture>();

export function getLegendTexture(
  label: string,
  bgHex: string,
  position: Exclude<LegendPosition, "blank">
): THREE.CanvasTexture | null {
  if (typeof document === "undefined" || !label) return null;

  const key = `${label}|${bgHex}|${position}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = getContrastColor(bgHex);

  const fontSize = label.length > 3 ? 28 : label.length > 1 ? 36 : 54;
  ctx.font = `700 ${fontSize}px system-ui, -apple-system, sans-serif`;
  ctx.textBaseline = "middle";

  if (position === "top-left") {
    ctx.textAlign = "left";
    ctx.fillText(label, 18, 38);
  } else {
    ctx.textAlign = "center";
    ctx.fillText(label, 64, 66);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}
