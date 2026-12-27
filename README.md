# KeyForge 3D

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel)](https://keyforge-3d-matisaludez-2433s-projects.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-6366f1?style=for-the-badge&logo=threedotjs)](https://docs.pmnd.rs/react-three-fiber)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

> **A 100% client-side, zero-login interactive 3D hardware configurator studio** built with Next.js (App Router), Three.js, React Three Fiber, Zustand, and the Web Audio API.

🔗 **Try it live (no login required):** https://keyforge-3d-matisaludez-2433s-projects.vercel.app

<!-- Optional: Add a recorded hero demo GIF here once captured -->
<!-- ![KeyForge 3D Demo](./public/hero-demo.gif) -->

---

## Highlights & Interactive Products

### 1. Custom Mechanical Keyboard (`60%` → `100%`)
- **5 Form Factors:** Dynamically switch between **60%**, **65%**, **75%**, **TKL 80%**, and **100% Full-Size**—the CNC case, switch plate, hot-swap PCB, switches, and underglow resize automatically.
- **Keycap Lettering Formats & Positions:** Switch between **QWERTY**, **Dvorak**, **Colemak**, **AZERTY**, and **Katakana** legends, positioned **Top-Left**, **Centered**, **Side / Front-Printed**, or **Stealth Blank**.
- **Hardware Add-Ons:** Toggle a **Rotary Encoder Knob**, **OLED Status Screen**, **Coiled Aviator Cable** (with GX16 connector), and **Ergonomic Wrist Rest**.
- **Interactive Typing & Web Audio Acoustics:** Click any 3D keycap—or type on your physical keyboard—to depress keys at 60fps and hear zero-asset synthesized **Linear**, **Tactile**, or **Clicky** switch sounds.
- **Materials, Presets & RGB:** 4 PBR case finishes (*Matte Alu*, *Anodized*, *Glossy*, *Frosted PC*), 5 curated themes (*Obsidian Dark*, *Retro 9009*, *Tokyo Night*, *Matcha TKL*, *Cyber Ice*), and *Off / Static / Breathing* RGB underglow.

### 2. Architectural Desk Lamp
- **3 Shade Styles:** *Cantilever*, *Light Bar*, and *Studio Dome*.
- **Real-Time Articulation & Lighting:** Interactive arm angle slider, real 3D point light with *Warm / Neutral / Cool* color temperatures, plus toggleable **Qi Wireless Charging Pad** and **Integrated USB-C Hub**.

### 3. ITX Aluminum PC Case
- **3 Chassis Volumes:** *10L Slim*, *15L Tower*, and *Open Frame*.
- **Panels & Internals:** *Tempered Glass*, *Perforated Mesh*, or *Solid Aluminum* side panel, optional **Top Carry Handle**, **AIO Liquid Cooler**, and **Spinning RGB GPU Fans**.

### 4. 3D Layers, Exploded View & Studio Tools (All Products)
- **Exploded View Slider (`0%–100%`):** Smoothly separate every internal layer in 3D.
- **Per-Part Lift & Hide Inspector:** Lift individual components out of the assembly or hide outer shells to inspect internal hardware (e.g., switches & PCB under keycaps, GPU & motherboard inside the ITX case).
- **Camera Presets:** Smoothly interpolated transitions (*Hero*, *Top-Down*, *Profile/Interior*, *Macro*).
- **URL-Synced Sharing & PNG Export:** Every customization syncs to the URL query string for one-click link sharing, plus one-click PNG snapshot export (`gl.domElement.toDataURL()`).

---

## Extensible Studio Architecture

Core 3D rendering, camera transitions, layer inspection, and HUD overlays are completely decoupled from individual products through [`src/lib/productRegistry.ts`](./src/lib/productRegistry.ts). Adding a new 3D product only requires registering a new module.

```mermaid
flowchart LR
    Registry["productRegistry.ts\n(Metadata, Camera Presets, Layers)"]
    Store["useConfigStore.ts\n(Zustand + Transient pressedKeyMap)"]
    Canvas["StudioCanvas.tsx\n(Lighting, Shadows, DPR, PNG Export)"]
    HUD["Floating HUD\n(ConfigPanel, CameraToolbar, ShareExportBar)"]

    KB["KeyboardAssembly\n(60%-100% + Legends)"]
    Lamp["DeskLampAssembly\n(Articulation + Light)"]
    PC["PcCaseAssembly\n(Spinning Fans + GPU)"]

    Registry --> HUD
    Registry --> Canvas
    Store <--> HUD
    Store <--> Canvas
    Canvas --> KB
    Canvas --> Lamp
    Canvas --> PC
```

---

## Performance & Engineering Callouts

- **Zero-Re-render 60fps Typing Physics:** Physical and pointer key presses write to a transient `pressedKeyMap` read directly inside `Keycap.tsx`'s `useFrame` loop—preventing React tree re-renders during rapid typing.
- **Cached Procedural Legend Textures:** Keycap legends are rendered once to offscreen `<canvas>` textures and cached by `(label, color, position)` so up to 104 keycaps render smoothly without external font-mesh overhead.
- **Procedural Geometry Over Heavy Assets:** All three 3D products are built procedurally with Three.js & Drei primitives (`RoundedBox`, `Cylinder`, `Torus`), keeping initial load fast with zero multi-megabyte `.glb` downloads.
- **DPR Capping & Resilience:** Canvas pixel ratio is capped at `dpr={[1, 2]}` for consistent frame rates on HiDPI/mobile displays, wrapped in a `WebGLErrorBoundary` fallback.
- **Zero-Asset Web Audio Synthesis:** Mechanical switch acoustics are synthesized in real time using filtered noise bursts + body resonance oscillators with subtle per-keypress pitch jitter.

---

## Folder Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                       # Full-viewport 3D canvas + floating HUD + URL sync
│   └── globals.css
├── components/
│   ├── studio/                        # Product-agnostic 3D engine
│   │   ├── StudioCanvas.tsx
│   │   ├── CameraRig.tsx
│   │   └── StudioBackdrop.tsx
│   ├── products/                      # Plug-and-play 3D product modules
│   │   ├── keyboard/                  # 60%-100% layout, legends, presets, assembly
│   │   ├── lamp/                      # Architectural Desk Lamp schema & assembly
│   │   └── pccase/                    # ITX Aluminum PC Case schema & assembly
│   └── ui/                            # Adaptive dark-mode HUD & mobile bottom sheet
│       ├── ConfigPanel.tsx
│       ├── ProductSwitcher.tsx
│       ├── CameraToolbar.tsx
│       ├── ColorPicker.tsx
│       └── ShareExportBar.tsx
├── store/
│   └── useConfigStore.ts              # Zustand store + transient key press map
├── lib/
│   ├── productRegistry.ts             # Multi-product registry
│   ├── urlSerializer.ts               # Query-string state encoder/decoder
│   └── soundEngine.ts                 # Web Audio API switch synthesizer
└── tests/
    └── urlSerializer.test.ts          # Vitest unit tests
```

---

## Local Development & Testing

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run Vitest unit tests
npm test

# Production build
npm run build
```

---

## License

MIT
