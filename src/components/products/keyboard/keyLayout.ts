export type KeyZone = "alpha" | "modifier" | "accent";

export interface KeyDef {
  id: string;
  code: string;
  label: string;
  row: number;
  x: number;
  z: number;
  width: number;
  zone: KeyZone;
}

interface RawKey {
  code: string;
  label: string;
  width?: number;
  zone?: KeyZone;
}

// Standard 65% mechanical keyboard layout (16U wide x 5 rows)
const RAW_ROWS: RawKey[][] = [
  // Row 0 (Number row)
  [
    { code: "Escape", label: "ESC", zone: "accent" },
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
    { code: "Home", label: "HOME", zone: "modifier" },
  ],
  // Row 1 (QWERTY)
  [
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
    { code: "PageUp", label: "PGUP", zone: "modifier" },
  ],
  // Row 2 (ASDF)
  [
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
    { code: "PageDown", label: "PGDN", zone: "modifier" },
  ],
  // Row 3 (ZXCV)
  [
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
    { code: "ShiftRight", label: "SHIFT", width: 1.75, zone: "modifier" },
    { code: "ArrowUp", label: "↑", zone: "accent" },
    { code: "End", label: "END", zone: "modifier" },
  ],
  // Row 4 (Bottom row)
  [
    { code: "ControlLeft", label: "CTRL", width: 1.25, zone: "modifier" },
    { code: "MetaLeft", label: "WIN", width: 1.25, zone: "modifier" },
    { code: "AltLeft", label: "ALT", width: 1.25, zone: "modifier" },
    { code: "Space", label: "", width: 6.25, zone: "alpha" },
    { code: "AltRight", label: "ALT", width: 1, zone: "modifier" },
    { code: "Fn", label: "FN", width: 1, zone: "modifier" },
    { code: "ControlRight", label: "CTRL", width: 1, zone: "modifier" },
    { code: "ArrowLeft", label: "←", zone: "accent" },
    { code: "ArrowDown", label: "↓", zone: "accent" },
    { code: "ArrowRight", label: "→", zone: "accent" },
  ],
];

export const KEY_UNIT = 0.42; // 1U spacing in Three.js world units
export const KEY_GAP = 0.035;
export const BOARD_COLS = 16;
export const BOARD_ROWS = 5;

export const KEYBOARD_65_LAYOUT: KeyDef[] = (() => {
  const keys: KeyDef[] = [];
  const totalWidth = BOARD_COLS * KEY_UNIT;
  const totalDepth = BOARD_ROWS * KEY_UNIT;

  RAW_ROWS.forEach((row, rowIndex) => {
    let cursorU = 0;
    row.forEach((raw) => {
      const w = raw.width ?? 1;
      const centerU = cursorU + w / 2;
      const x = centerU * KEY_UNIT - totalWidth / 2;
      const z = (rowIndex + 0.5) * KEY_UNIT - totalDepth / 2;

      keys.push({
        id: raw.code,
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

  return keys;
})();
