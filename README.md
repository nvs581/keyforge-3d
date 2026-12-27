# KeyForge 3D

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel)](https://keyforge-3d-matisaludez-2433s-projects.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-6366f1?style=for-the-badge&logo=threedotjs)](https://docs.pmnd.rs/react-three-fiber)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Tests-Vitest-6e9f18?style=for-the-badge&logo=vitest)](https://vitest.dev/)

> **A 100% client-side, zero-login interactive 3D hardware configurator studio** built with Next.js (App Router), Three.js, React Three Fiber, Zustand, and the Web Audio API.

🔗 **Live App (zero login required):** https://keyforge-3d-matisaludez-2433s-projects.vercel.app

![KeyForge 3D — Tokyo Night 75% Mechanical Keyboard](./public/screenshots/hero-keyboard.png)

---

## Visual Showcase

| 100% Full-Size Mechanical Keyboard | Architectural Desk Lamp |
| :---: | :---: |
| ![100% Full-Size Retro Keyboard](./public/screenshots/keyboard-fullsize.png) | ![Architectural Desk Lamp](./public/screenshots/desk-lamp.png) |
| *100% ANSI layout, Retro 9009 theme, matte case finish & top-left legends* | *Articulated arm, real 3D point light, Qi charger & USB-C hub* |

| ITX Aluminum PC Case | Mobile-First Portrait HUD |
| :---: | :---: |
| ![ITX Aluminum PC Case](./public/screenshots/itx-case.png) | <img src="./public/screenshots/mobile-view.png" alt="Mobile-First Responsive View" width="260" /> |
| *Tempered glass / mesh / solid panel, AIO cooler & spinning RGB GPU fans* | *Auto-framed portrait 3D camera, touch orbit lock & bottom-sheet drawer* |

---

## Key Features

### 1. Custom Mechanical Keyboard (`60%` → `100%`)
- **5 Dynamic Form Factors:** Switch between **60%**, **65%**, **75%**, **TKL 80%**, and **100% Full-Size** (with numpad). The CNC case, switch plate, hot-swap PCB, mechanical switches, and RGB underglow resize automatically.
- **Lettering Formats & Legend Positions:**
  - **Formats:** `QWERTY`, `Dvorak`, `Colemak`, `AZERTY`, and `Katakana`.
  - **Positions:** `Top-Left` (classic Cherry), `Centered`, `Side / Front` (stealth side-printed), and `Stealth Blank`.
- **Hardware Add-Ons:** Toggle a **Rotary Encoder Knob**, **OLED Status Screen**, **Coiled Aviator Cable** (with GX16 connector), and **Ergonomic Wrist Rest**.
- **Interactive Typing & Web Audio Acoustics:** Click any 3D keycap—or type on your physical keyboard—to depress keys at 60fps and hear zero-asset synthesized **Linear**, **Tactile**, or **Clicky** switch sounds.
- **PBR Materials & Presets:** 4 case finishes (*Matte Alu*, *Anodized*, *Glossy*, *Frosted PC*), 5 curated themes (*Obsidian Dark*, *Retro 9009*, *Tokyo Night*, *Matcha TKL*, *Cyber Ice*), and *Off / Static / Breathing* RGB underglow.

### 2. Architectural Desk Lamp
- **3 Shade Styles:** *Cantilever*, *Light Bar*, and *Studio Dome*.
- **Articulation & Real 3D Lighting:** Interactive arm angle slider, real 3D light with *Warm / Neutral / Cool* color temperatures, plus toggleable **Qi Wireless Charging Pad** and **Integrated USB-C Hub**.

### 3. ITX Aluminum PC Case
- **3 Chassis Volumes:** *10L Slim*, *15L Tower*, and *Open Frame*.
- **Panels & Internals:** *Tempered Glass*, *Perforated Mesh*, or *Solid Aluminum* side panel, optional **Top Carry Handle**, **AIO Liquid Cooler**, and **Spinning RGB GPU Fans**.

### 4. 3D Layers, Exploded View & Studio Tools (All Products)
- **Exploded View Slider (`0%–100%`):** Smoothly separate every internal layer in 3D.
- **Per-Part Lift & Hide Inspector:** Lift individual components out of the assembly or hide outer shells to inspect internal hardware (e.g., switches & PCB under keycaps, GPU & motherboard inside the ITX case).
- **Camera Presets:** Smoothly interpolated transitions (*Hero*, *Top-Down*, *Profile/Interior*, *Macro*) with automatic portrait-mode framing on mobile.
- **URL-Synced Sharing & PNG Export:** Every customization syncs to the URL query string for one-click link sharing, plus one-click PNG snapshot export (`gl.domElement.toDataURL()`).

---

## Tech Stack

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Framework** | Next.js 15 (App Router) + TypeScript | Static prerendering, modern React 19 app architecture, Vercel deployment |
| **3D Engine** | `three`, `@react-three/fiber`, `@react-three/drei` | Declarative WebGL scene, PBR materials, `OrbitControls`, `Environment`, `ContactShadows` |
| **State** | `zustand` | Lightweight reactive store + transient `pressedKeyMap` for 60fps `useFrame` animations |
| **Audio** | Web Audio API | Zero-asset synthesized mechanical switch acoustics (`Linear`, `Tactile`, `Clicky`) |
| **Styling** | Tailwind CSS v4 + Lucide Icons | Mobile-first dark HUD (`#09090b`), bottom-sheet drawer, safe-area support |
| **Testing** | Vitest | Unit tests for URL serialization, multi-size layouts, and product registry |

---

## Extensible Studio Architecture

Core 3D rendering, camera transitions, layer inspection, and HUD overlays are decoupled from individual products through [`src/lib/productRegistry.ts`](./src/lib/productRegistry.ts). Adding a new 3D product only requires registering a new product module.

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

- **Zero-Re-render 60fps Typing Physics:** Physical and pointer key presses write to a transient `pressedKeyMap` read directly inside `Keycap.tsx`'s `useFrame` loop—avoiding React tree re-renders during rapid typing.
- **Cached Procedural Legend Textures:** Keycap legends are rendered once to offscreen `<canvas>` textures and cached by `(label, color, position)` so up to 104 keycaps render smoothly without heavy 3D font meshes.
- **Procedural Geometry Over Heavy Assets:** All three 3D products are built procedurally with Three.js & Drei primitives (`RoundedBox`, `Cylinder`, `Torus`), eliminating multi-megabyte `.glb` downloads.
- **Responsive DPR Capping & Resilience:** Pixel ratio is capped at `dpr={[1, 2]}` for smooth frame rates on HiDPI/mobile screens, wrapped in a `WebGLErrorBoundary` fallback.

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
