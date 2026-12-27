import { describe, expect, it } from "vitest";
import {
  decodeConfigFromSearchParams,
  encodeConfigToSearchParams,
} from "@/lib/urlSerializer";
import {
  DEFAULT_KEYBOARD_CONFIG,
  KEYBOARD_PRESETS,
} from "@/components/products/keyboard/keyboardPresets";
import { KEYBOARD_65_LAYOUT } from "@/components/products/keyboard/keyLayout";

describe("urlSerializer", () => {
  it("round-trips a custom keyboard config through URL search params", () => {
    const custom = {
      ...DEFAULT_KEYBOARD_CONFIG,
      caseColor: "#2f4238",
      caseFinish: "polycarbonate" as const,
      alphaColor: "#e8efe5",
      modifierColor: "#5c7a62",
      accentColor: "#f97316",
      deskMatColor: "#1a2621",
      rgbMode: "static" as const,
      rgbColor: "#38bdf8",
      switchType: "clicky" as const,
    };

    const query = encodeConfigToSearchParams("keyboard-65", custom);
    const decoded = decodeConfigFromSearchParams(query);

    expect(decoded.product).toBe("keyboard-65");
    expect(decoded.keyboard).toEqual(custom);
  });

  it("falls back safely when given invalid hex colors or enum values", () => {
    const decoded = decodeConfigFromSearchParams(
      "?p=keyboard-65&cc=not-a-color&cf=invalid&rm=disco&sw=rubber"
    );

    expect(decoded.keyboard.caseColor).toBe(DEFAULT_KEYBOARD_CONFIG.caseColor);
    expect(decoded.keyboard.caseFinish).toBe(
      DEFAULT_KEYBOARD_CONFIG.caseFinish
    );
    expect(decoded.keyboard.rgbMode).toBe(DEFAULT_KEYBOARD_CONFIG.rgbMode);
    expect(decoded.keyboard.switchType).toBe(
      DEFAULT_KEYBOARD_CONFIG.switchType
    );
  });

  it("supports ?preset=<id> shortcut with optional overrides", () => {
    const tokyo = KEYBOARD_PRESETS.find((p) => p.id === "tokyoNight")!;
    const decoded = decodeConfigFromSearchParams("?preset=tokyoNight&xc=10b981");

    expect(decoded.keyboard.caseColor).toBe(tokyo.config.caseColor);
    expect(decoded.keyboard.accentColor).toBe("#10b981");
  });
});

describe("keyboardPresets & layout", () => {
  it("exposes at least 4 curated presets with valid hex colors", () => {
    expect(KEYBOARD_PRESETS.length).toBeGreaterThanOrEqual(4);
    for (const preset of KEYBOARD_PRESETS) {
      expect(preset.config.caseColor).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(preset.config.alphaColor).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(preset.config.accentColor).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });

  it("renders a complete 65% mechanical keyboard layout", () => {
    expect(KEYBOARD_65_LAYOUT.length).toBe(68);
    expect(KEYBOARD_65_LAYOUT.some((k) => k.code === "Space")).toBe(true);
    expect(KEYBOARD_65_LAYOUT.some((k) => k.code === "Escape")).toBe(true);
  });
});
