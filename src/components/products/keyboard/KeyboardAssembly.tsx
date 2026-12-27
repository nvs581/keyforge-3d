"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { getKeyboardLayout } from "@/components/products/keyboard/keyLayout";
import { CASE_FINISH_MAP } from "@/components/products/keyboard/keyboardSchema";
import { Keycap } from "@/components/products/keyboard/Keycap";
import { useConfigStore } from "@/store/useConfigStore";

const BEZEL = 0.24;
const CASE_H = 0.34;

export function KeyboardAssembly() {
  const keyboard = useConfigStore((s) => s.keyboard);
  const explodedAmount = useConfigStore((s) => s.explodedAmount);
  const hiddenParts = useConfigStore((s) => s.hiddenParts);
  const liftedPart = useConfigStore((s) => s.liftedPart);

  const keycapsGroupRef = useRef<THREE.Group>(null);
  const switchesGroupRef = useRef<THREE.Group>(null);
  const plateGroupRef = useRef<THREE.Group>(null);
  const pcbGroupRef = useRef<THREE.Group>(null);
  const caseGroupRef = useRef<THREE.Group>(null);
  const underglowMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const underglowLightRef = useRef<THREE.PointLight>(null);

  const layout = useMemo(
    () => getKeyboardLayout(keyboard.size),
    [keyboard.size]
  );

  const caseW = layout.width + BEZEL * 2;
  const caseD = layout.depth + BEZEL * 2;
  const finish = CASE_FINISH_MAP[keyboard.caseFinish];

  // Switch stem color by switch type
  const stemColor =
    keyboard.switchType === "linear"
      ? "#ef4444"
      : keyboard.switchType === "tactile"
        ? "#a16207"
        : "#38bdf8";

  // Smoothly animate exploded layers & lifted inspection part
  useFrame(({ clock }, delta) => {
    const lerpSpeed = Math.min(1, delta * 8);

    const targetY = (partId: string, baseExplode: number) => {
      const lift = liftedPart === partId ? 1.15 : 0;
      return explodedAmount * baseExplode + lift;
    };

    if (keycapsGroupRef.current) {
      keycapsGroupRef.current.position.y +=
        (targetY("keycaps", 1.75) - keycapsGroupRef.current.position.y) *
        lerpSpeed;
    }
    if (switchesGroupRef.current) {
      switchesGroupRef.current.position.y +=
        (targetY("switches", 1.15) - switchesGroupRef.current.position.y) *
        lerpSpeed;
    }
    if (plateGroupRef.current) {
      plateGroupRef.current.position.y +=
        (targetY("plate", 0.65) - plateGroupRef.current.position.y) * lerpSpeed;
    }
    if (pcbGroupRef.current) {
      pcbGroupRef.current.position.y +=
        (targetY("pcb", 0.25) - pcbGroupRef.current.position.y) * lerpSpeed;
    }
    if (caseGroupRef.current) {
      caseGroupRef.current.position.y +=
        (targetY("case", -0.22) - caseGroupRef.current.position.y) * lerpSpeed;
    }

    if (underglowMatRef.current) {
      if (keyboard.rgbMode === "off") {
        underglowMatRef.current.emissiveIntensity = 0;
        if (underglowLightRef.current) underglowLightRef.current.intensity = 0;
      } else {
        const pulse =
          keyboard.rgbMode === "breathing"
            ? 0.65 + 0.55 * Math.sin(clock.getElapsedTime() * 2.1)
            : 1.05;
        underglowMatRef.current.emissiveIntensity = pulse * 1.6;
        if (underglowLightRef.current) {
          underglowLightRef.current.intensity = pulse * 1.4;
        }
      }
    }
  });

  const getKeyColor = (zone: "alpha" | "modifier" | "accent") => {
    if (zone === "accent") return keyboard.accentColor;
    if (zone === "modifier") return keyboard.modifierColor;
    return keyboard.alphaColor;
  };

  // Coiled cable rings
  const coilRings = useMemo(() => Array.from({ length: 14 }, (_, i) => i), []);

  return (
    <group position={[0, 0.24, 0]} rotation={[0.095, 0, 0]}>
      {/* LAYER 1: CNC Case & Underglow */}
      {!hiddenParts.includes("case") && (
        <group ref={caseGroupRef}>
          <RoundedBox
            args={[caseW, CASE_H, caseD]}
            radius={0.08}
            smoothness={4}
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

          {/* USB-C Port Housing */}
          <RoundedBox
            args={[0.32, 0.11, 0.06]}
            radius={0.02}
            smoothness={2}
            position={[-caseW / 2 + 0.85, -0.02, -caseD / 2 - 0.01]}
          >
            <meshStandardMaterial
              color="#09090b"
              roughness={0.3}
              metalness={0.9}
            />
          </RoundedBox>

          {/* RGB Underglow Diffuser Strip */}
          <RoundedBox
            args={[caseW - 0.12, 0.06, caseD - 0.12]}
            radius={0.025}
            smoothness={2}
            position={[0, -CASE_H / 2 - 0.01, 0]}
          >
            <meshStandardMaterial
              ref={underglowMatRef}
              color={
                keyboard.rgbMode === "off" ? "#18181b" : keyboard.rgbColor
              }
              emissive={keyboard.rgbColor}
              emissiveIntensity={keyboard.rgbMode === "off" ? 0 : 1.5}
              roughness={0.3}
              metalness={0.1}
            />
          </RoundedBox>

          <pointLight
            ref={underglowLightRef}
            position={[0, -0.32, 0]}
            color={keyboard.rgbColor}
            distance={6}
            decay={2}
            intensity={keyboard.rgbMode === "off" ? 0 : 1.2}
          />

          {/* Optional Add-On: Machined Rotary Encoder Knob */}
          {keyboard.hasRotaryKnob && (
            <group
              position={[
                caseW / 2 - 0.28,
                CASE_H / 2 + 0.12,
                -caseD / 2 + 0.24,
              ]}
            >
              <mesh castShadow>
                <cylinderGeometry args={[0.15, 0.16, 0.22, 28]} />
                <meshStandardMaterial
                  color={keyboard.accentColor}
                  roughness={0.22}
                  metalness={0.88}
                />
              </mesh>
              <mesh position={[0, 0.115, 0]}>
                <cylinderGeometry args={[0.12, 0.12, 0.015, 24]} />
                <meshStandardMaterial
                  color="#18181b"
                  roughness={0.35}
                  metalness={0.7}
                />
              </mesh>
            </group>
          )}

          {/* Optional Add-On: OLED Mini Status Screen */}
          {keyboard.hasOledScreen && (
            <group
              position={[
                caseW / 2 - 0.78,
                CASE_H / 2 + 0.02,
                -caseD / 2 + 0.12,
              ]}
            >
              <RoundedBox args={[0.56, 0.04, 0.16]} radius={0.01} smoothness={2}>
                <meshStandardMaterial
                  color="#09090b"
                  roughness={0.15}
                  metalness={0.8}
                />
              </RoundedBox>
              <mesh position={[0, 0.022, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.46, 0.1]} />
                <meshStandardMaterial
                  color={keyboard.rgbColor}
                  emissive={keyboard.rgbColor}
                  emissiveIntensity={1.2}
                />
              </mesh>
            </group>
          )}

          {/* Optional Add-On: Ergonomic Wrist Rest */}
          {keyboard.hasWristRest && (
            <RoundedBox
              args={[caseW, 0.24, 1.35]}
              radius={0.07}
              smoothness={4}
              position={[0, -0.05, caseD / 2 + 0.82]}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial
                color={keyboard.caseColor}
                roughness={0.58}
                metalness={0.18}
              />
            </RoundedBox>
          )}

          {/* Optional Add-On: Coiled Aviator Cable */}
          {keyboard.hasCoiledCable && (
            <group position={[-caseW / 2 + 0.85, -0.04, -caseD / 2 - 0.06]}>
              {/* USB-C Plug */}
              <RoundedBox
                args={[0.16, 0.09, 0.24]}
                radius={0.02}
                smoothness={2}
                position={[0, 0, -0.12]}
              >
                <meshStandardMaterial
                  color={keyboard.accentColor}
                  roughness={0.3}
                  metalness={0.8}
                />
              </RoundedBox>
              {/* Straight stem */}
              <mesh position={[0, 0, -0.45]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.032, 0.032, 0.48, 12]} />
                <meshStandardMaterial
                  color={keyboard.accentColor}
                  roughness={0.6}
                />
              </mesh>
              {/* Coiled section */}
              <group position={[0.95, 0, -0.68]}>
                {coilRings.map((idx) => (
                  <mesh
                    key={idx}
                    position={[-0.9 + idx * 0.13, 0, 0]}
                    rotation={[0, Math.PI / 2, 0]}
                    castShadow
                  >
                    <torusGeometry args={[0.11, 0.034, 10, 20]} />
                    <meshStandardMaterial
                      color={keyboard.accentColor}
                      roughness={0.55}
                      metalness={0.15}
                    />
                  </mesh>
                ))}
                {/* GX16 Metallic Aviator Connector */}
                <mesh
                  position={[1.15, 0, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                  castShadow
                >
                  <cylinderGeometry args={[0.075, 0.075, 0.46, 16]} />
                  <meshStandardMaterial
                    color="#d4d4d8"
                    roughness={0.2}
                    metalness={0.92}
                  />
                </mesh>
              </group>
            </group>
          )}
        </group>
      )}

      {/* LAYER 2: Hot-Swap PCB */}
      {!hiddenParts.includes("pcb") && (
        <group ref={pcbGroupRef}>
          <mesh position={[0, CASE_H / 2 - 0.04, 0]} receiveShadow>
            <boxGeometry args={[layout.width + 0.04, 0.035, layout.depth + 0.04]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.4}
              metalness={0.35}
            />
          </mesh>
          {/* Gold PCB trace accent strip */}
          <mesh position={[0, CASE_H / 2 - 0.02, -layout.depth / 2 + 0.08]}>
            <boxGeometry args={[layout.width * 0.7, 0.008, 0.04]} />
            <meshStandardMaterial
              color="#eab308"
              roughness={0.25}
              metalness={0.9}
            />
          </mesh>
        </group>
      )}

      {/* LAYER 3: Brushed Switch Plate */}
      {!hiddenParts.includes("plate") && (
        <group ref={plateGroupRef}>
          <mesh position={[0, CASE_H / 2 + 0.01, 0]} receiveShadow castShadow>
            <boxGeometry
              args={[layout.width + 0.08, 0.025, layout.depth + 0.08]}
            />
            <meshStandardMaterial
              color="#27272a"
              roughness={0.32}
              metalness={0.85}
            />
          </mesh>
        </group>
      )}

      {/* LAYER 4: Mechanical Switch Housings & Stems */}
      {!hiddenParts.includes("switches") && (
        <group ref={switchesGroupRef}>
          {layout.keys.map((keyDef) => (
            <group key={`sw-${keyDef.id}`} position={[keyDef.x, CASE_H / 2 + 0.07, keyDef.z]}>
              {/* Switch housing */}
              <mesh castShadow>
                <boxGeometry args={[0.19, 0.09, 0.19]} />
                <meshStandardMaterial
                  color="#18181b"
                  roughness={0.45}
                  metalness={0.2}
                />
              </mesh>
              {/* Colored switch stem (Red Linear / Brown Tactile / Blue Clicky) */}
              <mesh position={[0, 0.065, 0]}>
                <boxGeometry args={[0.075, 0.06, 0.075]} />
                <meshStandardMaterial
                  color={stemColor}
                  roughness={0.35}
                  metalness={0.1}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* LAYER 5: Interactive Keycaps */}
      {!hiddenParts.includes("keycaps") && (
        <group ref={keycapsGroupRef}>
          {layout.keys.map((keyDef) => (
            <Keycap
              key={keyDef.id}
              keyDef={keyDef}
              color={getKeyColor(keyDef.zone)}
            />
          ))}
        </group>
      )}
    </group>
  );
}
