"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type * as THREE from "three";
import { useConfigStore } from "@/store/useConfigStore";

const TEMP_COLOR: Record<"warm" | "neutral" | "cool", string> = {
  warm: "#fde68a",
  neutral: "#f8fafc",
  cool: "#bae6fd",
};

export function DeskLampAssembly() {
  const lamp = useConfigStore((s) => s.lamp);
  const explodedAmount = useConfigStore((s) => s.explodedAmount);
  const hiddenParts = useConfigStore((s) => s.hiddenParts);
  const liftedPart = useConfigStore((s) => s.liftedPart);

  const shadeRef = useRef<THREE.Group>(null);
  const ledRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);
  const jointsRef = useRef<THREE.Group>(null);
  const baseRef = useRef<THREE.Group>(null);

  const lightHex = TEMP_COLOR[lamp.lightTemp];

  useFrame((_, delta) => {
    const s = Math.min(1, delta * 8);
    const ty = (id: string, exp: number) =>
      explodedAmount * exp + (liftedPart === id ? 1.1 : 0);

    if (shadeRef.current)
      shadeRef.current.position.y += (ty("shade", 1.5) - shadeRef.current.position.y) * s;
    if (ledRef.current)
      ledRef.current.position.y += (ty("ledCore", 0.9) - ledRef.current.position.y) * s;
    if (armRef.current)
      armRef.current.position.y += (ty("arm", 0.45) - armRef.current.position.y) * s;
    if (jointsRef.current)
      jointsRef.current.position.y += (ty("joints", 0.2) - jointsRef.current.position.y) * s;
    if (baseRef.current)
      baseRef.current.position.y += (ty("base", -0.25) - baseRef.current.position.y) * s;
  });

  return (
    <group position={[0, 0.04, 0]}>
      {/* BASE */}
      {!hiddenParts.includes("base") && (
        <group ref={baseRef}>
          <mesh position={[-0.7, 0.1, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.92, 0.98, 0.2, 36]} />
            <meshStandardMaterial
              color={lamp.bodyColor}
              roughness={0.35}
              metalness={0.75}
            />
          </mesh>

          {/* Optional Wireless Charging Pad */}
          {lamp.hasWirelessCharger && (
            <group position={[-0.7, 0.21, 0.28]}>
              <mesh receiveShadow>
                <cylinderGeometry args={[0.34, 0.36, 0.03, 28]} />
                <meshStandardMaterial color="#18181b" roughness={0.7} />
              </mesh>
              <mesh position={[0, 0.018, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.2, 0.24, 24]} />
                <meshStandardMaterial
                  color={lamp.accentColor}
                  emissive={lamp.accentColor}
                  emissiveIntensity={0.6}
                />
              </mesh>
            </group>
          )}

          {/* Optional USB-C Hub */}
          {lamp.hasUsbHub && (
            <RoundedBox
              args={[0.55, 0.12, 0.24]}
              radius={0.02}
              smoothness={2}
              position={[-0.7, 0.14, 0.88]}
              castShadow
            >
              <meshStandardMaterial
                color="#27272a"
                roughness={0.3}
                metalness={0.85}
              />
            </RoundedBox>
          )}
        </group>
      )}

      {/* ARTICULATED ARM */}
      <group position={[-0.7, 0.2, 0]} rotation={[0, 0, lamp.armAngle]}>
        {!hiddenParts.includes("arm") && (
          <group ref={armRef}>
            {/* Lower Stem */}
            <mesh position={[-0.2, 1.05, 0]} rotation={[0, 0, 0.22]} castShadow>
              <cylinderGeometry args={[0.065, 0.075, 2.2, 20]} />
              <meshStandardMaterial
                color={lamp.bodyColor}
                roughness={0.32}
                metalness={0.8}
              />
            </mesh>
            {/* Upper Arm */}
            <mesh position={[0.45, 2.38, 0]} rotation={[0, 0, -1.18]} castShadow>
              <cylinderGeometry args={[0.055, 0.06, 2.05, 20]} />
              <meshStandardMaterial
                color={lamp.bodyColor}
                roughness={0.32}
                metalness={0.8}
              />
            </mesh>
          </group>
        )}

        {/* MACHINED JOINTS */}
        {!hiddenParts.includes("joints") && (
          <group ref={jointsRef}>
            {/* Base pivot */}
            <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.13, 0.22, 20]} />
              <meshStandardMaterial
                color={lamp.accentColor}
                roughness={0.22}
                metalness={0.92}
              />
            </mesh>
            {/* Elbow joint */}
            <mesh position={[-0.44, 2.05, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.14, 0.14, 0.24, 20]} />
              <meshStandardMaterial
                color={lamp.accentColor}
                roughness={0.22}
                metalness={0.92}
              />
            </mesh>
            {/* Head knuckle */}
            <mesh position={[1.38, 2.72, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.1, 0.2, 20]} />
              <meshStandardMaterial
                color={lamp.accentColor}
                roughness={0.22}
                metalness={0.92}
              />
            </mesh>
          </group>
        )}

        {/* LAMP SHADE (Style-dependent) */}
        {!hiddenParts.includes("shade") && (
          <group ref={shadeRef} position={[1.55, 2.55, 0]}>
            {lamp.style === "dome" && (
              <mesh castShadow>
                <coneGeometry args={[0.78, 0.62, 32, 1, true]} />
                <meshStandardMaterial
                  color={lamp.bodyColor}
                  roughness={0.28}
                  metalness={0.82}
                  side={2}
                />
              </mesh>
            )}
            {lamp.style === "bar" && (
              <RoundedBox args={[1.65, 0.14, 0.26]} radius={0.04} smoothness={3} castShadow>
                <meshStandardMaterial
                  color={lamp.bodyColor}
                  roughness={0.28}
                  metalness={0.82}
                />
              </RoundedBox>
            )}
            {lamp.style === "cantilever" && (
              <group rotation={[0, 0, -0.18]}>
                <RoundedBox args={[1.15, 0.18, 0.42]} radius={0.05} smoothness={3} castShadow>
                  <meshStandardMaterial
                    color={lamp.bodyColor}
                    roughness={0.28}
                    metalness={0.82}
                  />
                </RoundedBox>
                <RoundedBox
                  args={[0.45, 0.05, 0.28]}
                  radius={0.015}
                  smoothness={2}
                  position={[0, 0.1, 0]}
                >
                  <meshStandardMaterial
                    color={lamp.accentColor}
                    roughness={0.25}
                    metalness={0.9}
                  />
                </RoundedBox>
              </group>
            )}
          </group>
        )}

        {/* LED DIFFUSER CORE + REAL LIGHT */}
        {!hiddenParts.includes("ledCore") && (
          <group ref={ledRef} position={[1.55, 2.42, 0]}>
            <mesh>
              <boxGeometry
                args={
                  lamp.style === "bar"
                    ? [1.48, 0.04, 0.18]
                    : lamp.style === "dome"
                      ? [0.46, 0.08, 0.46]
                      : [0.98, 0.05, 0.3]
                }
              />
              <meshStandardMaterial
                color={lamp.lightOn ? lightHex : "#27272a"}
                emissive={lightHex}
                emissiveIntensity={lamp.lightOn ? 2.4 : 0}
                roughness={0.2}
              />
            </mesh>
            {lamp.lightOn && (
              <pointLight
                position={[0, -0.25, 0]}
                color={lightHex}
                intensity={6.5}
                distance={7}
                decay={2}
              />
            )}
          </group>
        )}
      </group>
    </group>
  );
}
