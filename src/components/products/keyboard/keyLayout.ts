export type KeyZone = "alpha" | "modifier" | "accent";
export type KeyboardSize = "60%" | "65%" | "75%" | "80%" | "100%";

export interface KeyDef {
  id: string;
  code: string;
  label: string;
  row: number;
  x: number;
  z: number;
  width: number;
  height?: number; // in U (for vertical numpad keys)
  zone: KeyZone;
}

export interface KeyboardLayoutData {
  keys: KeyDef[];
  cols: number;
  rows: number;
  width: number;
  depth: number;
}

interface RawKey {
  code: string;
  label: string;
  width?: number;
  height?: number;
  gapBefore?: number;
  zone?: KeyZone;
}

export const KEY_UNIT = 0.42;
export const KEY_GAP = 0.035;

const F_ROW_75: RawKey[] = [
  { code: "Escape", label: "ESC", zone: "accent" },
  { code: "F1", label: "F1" },
  { code: "F2", label: "F2" },
  { code: "F3", label: "F3" },
  { code: "F4", label: "F4" },
  { code: "F5", label: "F5", zone: "modifier" },
  { code: "F6", label: "F6", zone: "modifier" },
  { code: "F7", label: "F7", zone: "modifier" },
  { code: "F8", label: "F8", zone: "modifier" },
  { code: "F9", label: "F9" },
  { code: "F10", label: "F10" },
  { code: "F11", label: "F11" },
  { code: "F12", label: "F12" },
  { code: "Delete", label: "DEL", zone: "modifier" },
  { code: "Home", label: "HOME", zone: "modifier" },
];

const F_ROW_TKL: RawKey[] = [
  { code: "Escape", label: "ESC", zone: "accent" },
  { code: "F1", label: "F1", gapBefore: 1 },
  { code: "F2", label: "F2" },
  { code: "F3", label: "F3" },
  { code: "F4", label: "F4" },
  { code: "F5", label: "F5", gapBefore: 0.5, zone: "modifier" },
  { code: "F6", label: "F6", zone: "modifier" },
  { code: "F7", label: "F7", zone: "modifier" },
  { code: "F8", label: "F8", zone: "modifier" },
  { code: "F9", label: "F9", gapBefore: 0.5 },
  { code: "F10", label: "F10" },
  { code: "F11", label: "F11" },
  { code: "F12", label: "F12" },
  { code: "PrintScreen", label: "PRT", gapBefore: 0.25, zone: "modifier" },
  { code: "ScrollLock", label: "SCR", zone: "modifier" },
  { code: "Pause", label: "PAU", zone: "modifier" },
];

function buildMainRows(size: KeyboardSize): RawKey[][] {
  const is60 = size === "60%";
  const isCompact = size === "65%" || size === "75%";
  const hasNavCluster = size === "80%" || size === "100%";
  const hasNumpad = size === "100%";

  const row0: RawKey[] = [
    {
      code: is60 || size === "65%" ? "Escape" : "Backquote",
      label: is60 || size === "65%" ? "ESC" : "`",
      zone: is60 || size === "65%" ? "accent" : "modifier",
    },
    { code: "Digit1", label: "1" },
    { code: "Digit2", label: "2" },
    { code: "Digit3", label: "3" },
    { code: "Digit4", label: "4" },
    { code: "Digit5", label: "5" },
    { code: "Digit6", label: "6" },
    { code: "Digit7", label: "7" },
    { code: "Digit8", label: "8" },
    { code: "Digit9", label: "9" },
    { code: "Digit0", label: "0" },
    { code: "Minus", label: "-" },
    { code: "Equal", label: "=" },
    { code: "Backspace", label: "BKSP", width: 2, zone: "modifier" },
  ];
  if (isCompact) {
    row0.push({ code: "Home", label: "HOME", zone: "modifier" });
  }
  if (hasNavCluster) {
    row0.push(
      { code: "Insert", label: "INS", gapBefore: 0.25, zone: "modifier" },
      { code: "Home", label: "HOM", zone: "modifier" },
      { code: "PageUp", label: "PGU", zone: "modifier" }
    );
  }
  if (hasNumpad) {
    row0.push(
      { code: "NumLock", label: "NUM", gapBefore: 0.25, zone: "modifier" },
      { code: "NumpadDivide", label: "/", zone: "modifier" },
      { code: "NumpadMultiply", label: "*", zone: "modifier" },
      { code: "NumpadSubtract", label: "-", zone: "modifier" }
    );
  }

  const row1: RawKey[] = [
    { code: "Tab", label: "TAB", width: 1.5, zone: "modifier" },
    { code: "KeyQ", label: "Q" },
    { code: "KeyW", label: "W" },
    { code: "KeyE", label: "E" },
    { code: "KeyR", label: "R" },
    { code: "KeyT", label: "T" },
    { code: "KeyY", label: "Y" },
    { code: "KeyU", label: "U" },
    { code: "KeyI", label: "I" },
    { code: "KeyO", label: "O" },
    { code: "KeyP", label: "P" },
    { code: "BracketLeft", label: "[" },
    { code: "BracketRight", label: "]" },
    { code: "Backslash", label: "\\", width: 1.5, zone: "modifier" },
  ];
  if (isCompact) {
    row1.push({ code: "PageUp", label: "PGUP", zone: "modifier" });
  }
  if (hasNavCluster) {
    row1.push(
      { code: "Delete", label: "DEL", gapBefore: 0.25, zone: "modifier" },
      { code: "End", label: "END", zone: "modifier" },
      { code: "PageDown", label: "PGD", zone: "modifier" }
    );
  }
  if (hasNumpad) {
    row1.push(
      { code: "Numpad7", label: "7", gapBefore: 0.25 },
      { code: "Numpad8", label: "8" },
      { code: "Numpad9", label: "9" },
      { code: "NumpadAdd", label: "+", zone: "modifier" }
    );
  }

  const row2: RawKey[] = [
    { code: "CapsLock", label: "CAPS", width: 1.75, zone: "modifier" },
    { code: "KeyA", label: "A" },
    { code: "KeyS", label: "S" },
    { code: "KeyD", label: "D" },
    { code: "KeyF", label: "F" },
    { code: "KeyG", label: "G" },
    { code: "KeyH", label: "H" },
    { code: "KeyJ", label: "J" },
    { code: "KeyK", label: "K" },
    { code: "KeyL", label: "L" },
    { code: "Semicolon", label: ";" },
    { code: "Quote", label: "'" },
    { code: "Enter", label: "ENTER", width: 2.25, zone: "accent" },
  ];
  if (isCompact) {
    row2.push({ code: "PageDown", label: "PGDN", zone: "modifier" });
  }
  if (hasNumpad) {
    row2.push(
      { code: "Numpad4", label: "4", gapBefore: 3.5 },
      { code: "Numpad5", label: "5" },
      { code: "Numpad6", label: "6" },
      { code: "NumpadPlus2", label: "+", zone: "modifier" }
    );
  }

  const row3: RawKey[] = [
    { code: "ShiftLeft", label: "SHIFT", width: 2.25, zone: "modifier" },
    { code: "KeyZ", label: "Z" },
    { code: "KeyX", label: "X" },
    { code: "KeyC", label: "C" },
    { code: "KeyV", label: "V" },
    { code: "KeyB", label: "B" },
    { code: "KeyN", label: "N" },
    { code: "KeyM", label: "M" },
    { code: "Comma", label: "," },
    { code: "Period", label: "." },
    { code: "Slash", label: "/" },
    {
      code: "ShiftRight",
      label: "SHIFT",
      width: isCompact ? 1.75 : 2.75,
      zone: "modifier",
    },
  ];
  if (isCompact) {
    row3.push(
      { code: "ArrowUp", label: "↑", zone: "accent" },
      { code: "End", label: "END", zone: "modifier" }
    );
  }
  if (hasNavCluster) {
    row3.push({ code: "ArrowUp", label: "↑", gapBefore: 1.25, zone: "accent" });
  }
  if (hasNumpad) {
    row3.push(
      { code: "Numpad1", label: "1", gapBefore: 1.25 },
      { code: "Numpad2", label: "2" },
      { code: "Numpad3", label: "3" },
      { code: "NumpadEnter", label: "ENT", zone: "accent" }
    );
  }

  const row4: RawKey[] = [
    { code: "ControlLeft", label: "CTRL", width: 1.25, zone: "modifier" },
    { code: "MetaLeft", label: "WIN", width: 1.25, zone: "modifier" },
    { code: "AltLeft", label: "ALT", width: 1.25, zone: "modifier" },
    { code: "Space", label: "", width: 6.25, zone: "alpha" },
  ];

  if (is60 || hasNavCluster) {
    row4.push(
      { code: "AltRight", label: "ALT", width: 1.25, zone: "modifier" },
      { code: "MetaRight", label: "FN", width: 1.25, zone: "modifier" },
      { code: "ContextMenu", label: "MENU", width: 1.25, zone: "modifier" },
      { code: "ControlRight", label: "CTRL", width: 1.25, zone: "modifier" }
    );
  } else {
    row4.push(
      { code: "AltRight", label: "ALT", width: 1, zone: "modifier" },
      { code: "Fn", label: "FN", width: 1, zone: "modifier" },
      { code: "ControlRight", label: "CTRL", width: 1, zone: "modifier" },
      { code: "ArrowLeft", label: "←", zone: "accent" },
      { code: "ArrowDown", label: "↓", zone: "accent" },
      { code: "ArrowRight", label: "→", zone: "accent" }
    );
  }

  if (hasNavCluster) {
    row4.push(
      { code: "ArrowLeft", label: "←", gapBefore: 0.25, zone: "accent" },
      { code: "ArrowDown", label: "↓", zone: "accent" },
      { code: "ArrowRight", label: "→", zone: "accent" }
    );
  }

  if (hasNumpad) {
    row4.push(
      { code: "Numpad0", label: "0", width: 2, gapBefore: 0.25 },
      { code: "NumpadDecimal", label: "." },
      { code: "NumpadEnter2", label: "ENT", zone: "accent" }
    );
  }

  const rows: RawKey[][] = [];
  if (size === "75%") rows.push(F_ROW_75);
  if (size === "80%" || size === "100%") rows.push(F_ROW_TKL);
  rows.push(row0, row1, row2, row3, row4);

  return rows;
}

const layoutCache = new Map<KeyboardSize, KeyboardLayoutData>();

export function getKeyboardLayout(size: KeyboardSize): KeyboardLayoutData {
  const cached = layoutCache.get(size);
  if (cached) return cached;

  const rawRows = buildMainRows(size);
  const hasFRowGap = size === "80%" || size === "100%";

  let maxCols = 0;
  rawRows.forEach((row) => {
    let cursor = 0;
    row.forEach((raw) => {
      cursor += (raw.gapBefore ?? 0) + (raw.width ?? 1);
    });
    if (cursor > maxCols) maxCols = cursor;
  });

  const totalRows = rawRows.length + (hasFRowGap ? 0.35 : 0);
  const totalWidth = maxCols * KEY_UNIT;
  const totalDepth = totalRows * KEY_UNIT;

  const keys: KeyDef[] = [];
  rawRows.forEach((row, rowIndex) => {
    let cursorU = 0;
    const rowOffset = hasFRowGap && rowIndex > 0 ? 0.35 : 0;
    row.forEach((raw, keyIdx) => {
      cursorU += raw.gapBefore ?? 0;
      const w = raw.width ?? 1;
      const centerU = cursorU + w / 2;
      const x = centerU * KEY_UNIT - totalWidth / 2;
      const z = (rowIndex + rowOffset + 0.5) * KEY_UNIT - totalDepth / 2;

      keys.push({
        id: `${size}-${raw.code}-${rowIndex}-${keyIdx}`,
        code: raw.code,
        label: raw.label,
        row: rowIndex,
        x,
        z,
        width: w,
        zone: raw.zone ?? "alpha",
      });

      cursorU += w;
    });
  });

  const data: KeyboardLayoutData = {
    keys,
    cols: maxCols,
    rows: totalRows,
    width: totalWidth,
    depth: totalDepth,
  };

  layoutCache.set(size, data);
  return data;
}

export const KEYBOARD_65_LAYOUT = getKeyboardLayout("65%").keys;
