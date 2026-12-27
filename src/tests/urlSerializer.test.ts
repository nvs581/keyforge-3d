import { describe, expect, it } from "vitest";
import {
  decodeConfigFromSearchParams,
  encodeConfigToSearchParams,
} from "@/lib/urlSerializer";
import {
  DEFAULT_KEYBOARD_CONFIG,
  KEYBOARD_PRESETS,
} from "@/components/products/keyboard/keyboardPresets";
import { getKeyboardLayout } from "@/components/products/keyboard/keyLayout";
import { PRODUCT_LIST } from "@/lib/productRegistry";

describe("urlSerializer", () => {
  it("round-trips a custom keyboard config including size, format, and legend position", () => {
    const custom = {
      ...DEFAULT_KEYBOARD_CONFIG,
      size: "100%" as const,
      caseColor: "#2f4238",
      caseFinish: "polycarbonate" as const,
      alphaColor: "#e8efe5",
      modifierColor: "#5c7a62",
      accentColor: "#f97316",
      deskMatColor: "#1a2621",
      rgbMode: "static" as const,
      rgbColor: "#38bdf8",
      switchType: "clicky" as const,
      layoutFormat: "katakana" as const,
      legendPosition: "front" as const,
    };

    const query = encodeConfigToSearchParams("keyboard-65", custom);
    const decoded = decodeConfigFromSearchParams(query);

    expect(decoded.product).toBe("keyboard-65");
    expect(decoded.keyboard).toEqual(custom);
  });

  it("falls back safely when given invalid params", () => {
    const decoded = decodeConfigFromSearchParams(
      "?p=keyboard-65&sz=999%&cc=not-a-color&cf=invalid&lf=alien&lp=underneath"
    );

    expect(decoded.keyboard.size).toBe(DEFAULT_KEYBOARD_CONFIG.size);
    expect(decoded.keyboard.caseColor).toBe(DEFAULT_KEYBOARD_CONFIG.caseColor);
    expect(decoded.keyboard.layoutFormat).toBe(
      DEFAULT_KEYBOARD_CONFIG.layoutFormat
    );
    expect(decoded.keyboard.legendPosition).toBe(
      DEFAULT_KEYBOARD_CONFIG.legendPosition
    );
  });
});

describe("multi-size keyboard layouts & product registry", () => {
  it("generates distinct key counts for 60%, 65%, 75%, 80%, and 100%", () => {
    const k60 = getKeyboardLayout("60%").keys.length;
    const k65 = getKeyboardLayout("65%").keys.length;
    const k75 = getKeyboardLayout("75%").keys.length;
    const k80 = getKeyboardLayout("80%").keys.length;
    const k100 = getKeyboardLayout("100%").keys.length;

    expect(k60).toBeLessThan(k65);
    expect(k65).toBeLessThan(k75);
    expect(k75).toBeLessThan(k80);
    expect(k80).toBeLessThan(k100);
  });

  it("exposes all 3 interactive studio products with inspectable parts", () => {
    expect(PRODUCT_LIST.length).toBe(3);
    for (const product of PRODUCT_LIST) {
      expect(product.available).toBe(true);
      expect(product.parts.length).toBeGreaterThanOrEqual(5);
    }
  });

  it("exposes valid curated presets", () => {
    expect(KEYBOARD_PRESETS.length).toBeGreaterThanOrEqual(4);
  });
});
