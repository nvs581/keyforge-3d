"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type * as THREE from "three";
import {
  BOARD_COLS,
  BOARD_ROWS,
  KEY_UNIT,
  KEYBOARD_65_LAYOUT,
} from "@/components/products/keyboard/keyLayout";
import { CASE_FINISH_MAP } from "@/components/products/keyboard/keyboardSchema";
import { Keycap } from "@/components/products/keyboard/Keycap";
import { useConfigStore } from "@/store/useConfigStore";

const INNER_W = BOARD_COLS * KEY_UNIT;
const INNER_D = BOARD_ROWS * KEY_UNIT;
const BEZEL = 0.24;
const CASE_W = INNER_W + BEZEL * 2;
const CASE_D = INNER_D + BEZEL * 2;
const CASE_H = 0.34;

export function KeyboardAssembly() {
  const keyboard = useConfigStore((s) => s.keyboard);
  const underglowMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const underglowLightRef = useRef<THREE.PointLight>(null);

  const finish = CASE_FINISH_MAP[keyboard.caseFinish];

  useFrame(({ clock }) => {
    if (!underglowMatRef.current) return;
    if (keyboard.rgbMode === "off") {
      underglowMatRef.current.emissiveIntensity = 0;
      if (underglowLightRef.current) underglowLightRef.current.intensity = 0;
      return;
    }

    const pulse =
      keyboard.rgbMode === "breathing"
        ? 0.65 + 0.55 * Math.sin(clock.getElapsedTime() * 2.1)
        : 1.05;

    underglowMatRef.current.emissiveIntensity = pulse * 1.6;
    if (underglowLightRef.current) {
      underglowLightRef.current.intensity = pulse * 1.4;
    }
  });

  const getKeyColor = (zone: "alpha" | "modifier" | "accent") => {
    if (zone === "accent") return keyboard.accentColor;
    if (zone === "modifier") return keyboard.modifierColor;
    return keyboard.alphaColor;
  };

  return (
    <group position={[0, 0.22, 0]} rotation={[0.095, 0, 0]}>
      {/* Main CNC Case Body */}
      <RoundedBox
        args={[CASE_W, CASE_H, CASE_D]}
        radius={0.08}
        smoothness={4}
        position={[0, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={keyboard.caseColor}
          roughness={finish.roughness}
          metalness={finish.metalness}
          transparent={Boolean(finish.transparent)}
          opacity={finish.opacity ?? 1}
        />
      </RoundedBox>

      {/* Recessed Switch Plate */}
      <mesh position={[0, CASE_H / 2 + 0.005, 0]} receiveShadow>
        <boxGeometry args={[INNER_W + 0.06, 0.02, INNER_D + 0.06]} />
        <meshStandardMaterial
          color="#111114"
          roughness={0.45}
          metalness={0.75}
        />
      </mesh>

      {/* Subtle Accent Badge on Top-Right Bezel */}
      <RoundedBox
        args={[0.26, 0.04, 0.07]}
        radius={0.01}
        smoothness={2}
        position={[CASE_W / 2 - 0.34, CASE_H / 2 + 0.01, -CASE_D / 2 + 0.11]}
      >
        <meshStandardMaterial
          color={keyboard.accentColor}
          roughness={0.25}
          metalness={0.8}
        />
      </RoundedBox>

      {/* USB-C Port Housing on Back Edge */}
      <RoundedBox
        args={[0.32, 0.11, 0.06]}
        radius={0.02}
        smoothness={2}
        position={[-CASE_W / 2 + 0.85, -0.02, -CASE_D / 2 - 0.01]}
      >
        <meshStandardMaterial color="#09090b" roughness={0.3} metalness={0.9} />
      </RoundedBox>

      {/* RGB Underglow Diffuser Strip */}
      <RoundedBox
        args={[CASE_W - 0.12, 0.06, CASE_D - 0.12]}
        radius={0.025}
        smoothness={2}
        position={[0, -CASE_H / 2 - 0.01, 0]}
      >
        <meshStandardMaterial
          ref={underglowMatRef}
          color={keyboard.rgbMode === "off" ? "#18181b" : keyboard.rgbColor}
          emissive={keyboard.rgbColor}
          emissiveIntensity={keyboard.rgbMode === "off" ? 0 : 1.5}
          roughness={0.3}
          metalness={0.1}
        />
      </RoundedBox>

      {/* Subtle Underglow Bounce Light onto Desk Mat */}
      <pointLight
        ref={underglowLightRef}
        position={[0, -0.32, 0]}
        color={keyboard.rgbColor}
        distance={5.5}
        decay={2}
        intensity={keyboard.rgbMode === "off" ? 0 : 1.2}
      />

      {/* 65% Interactive Keycap Matrix */}
      {KEYBOARD_65_LAYOUT.map((keyDef) => (
        <Keycap
          key={keyDef.id}
          keyDef={keyDef}
          color={getKeyColor(keyDef.zone)}
        />
      ))}
    </group>
  );
}
