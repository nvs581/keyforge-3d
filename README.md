# KeyForge 3D

A 100% client-side, zero-login interactive 3D product configurator built with **Next.js (App Router)**, **Three.js**, **React Three Fiber**, **Zustand**, and **Web Audio API**.

Launches with an interactive **65% Custom Mechanical Keyboard** and uses a decoupled studio architecture (`src/lib/productRegistry.ts`) so additional 3D products (desk lamps, ITX PC cases, etc.) can be plugged in without rewriting the core viewer, camera rig, or HUD.

## Features

- **Real-Time 3D Studio:** Orbit/zoom controls, studio environment lighting, contact shadows, and DPR capping (`dpr={[1, 2]}`).
- **PBR Material & Zone Customization:** Customize case finish (*Matte Alu*, *Anodized*, *Glossy*, *Frosted PC*), case color, alpha/modifier/accent keycaps, and desk mat.
- **Curated Presets:** Instant switching between *Obsidian Dark*, *Retro 9009*, *Tokyo Night*, *Matcha*, and *Cyber Ice*.
- **Interactive Typing & Web Audio Synthesis:** Click any 3D keycap—or type on your physical keyboard—to depress the keycap at 60fps and hear zero-asset synthesized *Linear*, *Tactile*, or *Clicky* mechanical switches.
- **RGB Underglow:** Toggle *Off*, *Static*, or *Breathing* emissive underglow with bounce lighting.
- **Camera Presets:** Smoothly interpolated transitions between *Hero*, *Top-Down*, *Profile*, and *Macro*.
- **URL-Synced Shareable Builds & PNG Export:** Every change syncs to the URL query string for one-click link sharing, plus one-click PNG snapshot export.

## Getting Started

```bash
npm install
npm run dev
```

Run unit tests:

```bash
npm test
```

## Architecture

- `src/components/studio/` — Product-agnostic 3D canvas, camera rig, and studio backdrop.
- `src/components/products/keyboard/` — Plug-and-play 65% mechanical keyboard assembly, keycap physics, layout, presets, and schema.
- `src/lib/productRegistry.ts` — Maps product IDs to metadata and camera presets.
- `src/store/useConfigStore.ts` — Zustand state + transient `pressedKeyMap` read directly in `useFrame` to avoid React re-renders during 60fps typing.
