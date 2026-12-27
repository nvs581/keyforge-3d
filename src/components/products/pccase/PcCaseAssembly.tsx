"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type * as THREE from "three";
import { useConfigStore } from "@/store/useConfigStore";

export function PcCaseAssembly() {
  const pc = useConfigStore((s) => s.pcCase);
  const explodedAmount = useConfigStore((s) => s.explodedAmount);
  const hiddenParts = useConfigStore((s) => s.hiddenParts);
  const liftedPart = useConfigStore((s) => s.liftedPart);

  const sidePanelRef = useRef<THREE.Group>(null);
  const topPanelRef = useRef<THREE.Group>(null);
  const gpuRef = useRef<THREE.Group>(null);
  const moboRef = useRef<THREE.Group>(null);
  const psuRef = useRef<THREE.Group>(null);
  const frameRef = useRef<THREE.Group>(null);
  const fan1Ref = useRef<THREE.Group>(null);
  const fan2Ref = useRef<THREE.Group>(null);

  const scaleH = pc.size === "10L" ? 0.84 : pc.size === "open" ? 0.92 : 1.05;
  const caseW = 3.2;
  const caseH = 2.4 * scaleH;
  const caseD = 1.55;

  useFrame((_, delta) => {
    const s = Math.min(1, delta * 8);
    const offset = (id: string, exp: number) =>
      explodedAmount * exp + (liftedPart === id ? 1.15 : 0);

    // Side panel slides forward on Z
    if (sidePanelRef.current)
      sidePanelRef.current.position.z +=
        (offset("sidePanel", 1.6) - sidePanelRef.current.position.z) * s;

    // Top panel lifts on Y
    if (topPanelRef.current)
      topPanelRef.current.position.y +=
        (offset("topPanel", 1.35) - topPanelRef.current.position.y) * s;

    // GPU slides forward/up
    if (gpuRef.current)
      gpuRef.current.position.z +=
        (offset("gpu", 0.75) - gpuRef.current.position.z) * s;

    // Motherboard lifts slightly
    if (moboRef.current)
      moboRef.current.position.y +=
        (offset("motherboard", 0.55) - moboRef.current.position.y) * s;

    // PSU slides right
    if (psuRef.current)
      psuRef.current.position.x +=
        (offset("psu", 1.1) - psuRef.current.position.x) * s;

    // Frame drops slightly
    if (frameRef.current)
      frameRef.current.position.y +=
        (explodedAmount * -0.15 - frameRef.current.position.y) * s;

    // Spin RGB fans
    if (pc.fansSpinning) {
      if (fan1Ref.current) fan1Ref.current.rotation.z -= delta * 9;
      if (fan2Ref.current) fan2Ref.current.rotation.z -= delta * 9;
    }
  });

  return (
    <group position={[0, caseH / 2 + 0.08, 0]}>
      {/* MAIN ALUMINUM FRAME */}
      {!hiddenParts.includes("frame") && (
        <group ref={frameRef}>
          {/* Bottom plate */}
          <RoundedBox
            args={[caseW, 0.12, caseD]}
            radius={0.03}
            smoothness={3}
            position={[0, -caseH / 2, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color={pc.chassisColor}
              roughness={0.35}
              metalness={0.82}
            />
          </RoundedBox>
          {/* Back wall */}
          <RoundedBox
            args={[caseW, caseH, 0.1]}
            radius={0.03}
            smoothness={3}
            position={[0, 0, -caseD / 2]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color={pc.chassisColor}
              roughness={0.38}
              metalness={0.78}
            />
          </RoundedBox>
          {/* Left & Right pillars */}
          {pc.size !== "open" && (
            <>
              <RoundedBox
                args={[0.12, caseH, caseD]}
                radius={0.03}
                smoothness={3}
                position={[-caseW / 2, 0, 0]}
                castShadow
              >
                <meshStandardMaterial
                  color={pc.chassisColor}
                  roughness={0.35}
                  metalness={0.82}
                />
              </RoundedBox>
              <RoundedBox
                args={[0.12, caseH, caseD]}
                radius={0.03}
                smoothness={3}
                position={[caseW / 2, 0, 0]}
                castShadow
              >
                <meshStandardMaterial
                  color={pc.chassisColor}
                  roughness={0.35}
                  metalness={0.82}
                />
              </RoundedBox>
            </>
          )}
          {/* Front Power Button LED */}
          <mesh position={[caseW / 2 + 0.065, caseH / 2 - 0.32, 0.45]}>
            <boxGeometry args={[0.02, 0.14, 0.14]} />
            <meshStandardMaterial
              color={pc.accentColor}
              emissive={pc.accentColor}
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      )}

      {/* TOP PANEL + OPTIONAL HANDLE */}
      {!hiddenParts.includes("topPanel") && (
        <group ref={topPanelRef}>
          <RoundedBox
            args={[caseW + 0.04, 0.12, caseD + 0.04]}
            radius={0.03}
            smoothness={3}
            position={[0, caseH / 2, 0]}
            castShadow
          >
            <meshStandardMaterial
              color={pc.chassisColor}
              roughness={0.32}
              metalness={0.85}
            />
          </RoundedBox>
          {pc.hasTopHandle && (
            <group position={[0, caseH / 2 + 0.24, 0]}>
              <RoundedBox args={[1.3, 0.08, 0.16]} radius={0.025} smoothness={2} castShadow>
                <meshStandardMaterial
                  color={pc.accentColor}
                  roughness={0.28}
                  metalness={0.88}
                />
              </RoundedBox>
              <mesh position={[-0.58, -0.12, 0]}>
                <boxGeometry args={[0.1, 0.2, 0.14]} />
                <meshStandardMaterial color={pc.accentColor} roughness={0.3} metalness={0.85} />
              </mesh>
              <mesh position={[0.58, -0.12, 0]}>
                <boxGeometry args={[0.1, 0.2, 0.14]} />
                <meshStandardMaterial color={pc.accentColor} roughness={0.3} metalness={0.85} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* MINI-ITX MOTHERBOARD + CPU COOLER */}
      {!hiddenParts.includes("motherboard") && (
        <group ref={moboRef} position={[-0.45, 0.12, -caseD / 2 + 0.16]}>
          <RoundedBox args={[1.55, 1.55, 0.06]} radius={0.02} smoothness={2}>
            <meshStandardMaterial color="#111827" roughness={0.45} metalness={0.4} />
          </RoundedBox>
          {/* RAM Sticks */}
          <mesh position={[0.42, 0.15, 0.12]}>
            <boxGeometry args={[0.07, 0.72, 0.16]} />
            <meshStandardMaterial color={pc.rgbColor} emissive={pc.rgbColor} emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[0.54, 0.15, 0.12]}>
            <boxGeometry args={[0.07, 0.72, 0.16]} />
            <meshStandardMaterial color={pc.rgbColor} emissive={pc.rgbColor} emissiveIntensity={1.2} />
          </mesh>
          {/* CPU Cooler (AIO Pump or Air Tower) */}
          <mesh position={[-0.1, 0.12, 0.18]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.3, pc.hasAioCooler ? 0.22 : 0.45, 24]} />
            <meshStandardMaterial color="#18181b" roughness={0.25} metalness={0.85} />
          </mesh>
          <mesh position={[-0.1, 0.12, pc.hasAioCooler ? 0.3 : 0.42]}>
            <ringGeometry args={[0.16, 0.22, 24]} />
            <meshStandardMaterial color={pc.rgbColor} emissive={pc.rgbColor} emissiveIntensity={1.8} />
          </mesh>
        </group>
      )}

      {/* SFX POWER SUPPLY */}
      {!hiddenParts.includes("psu") && (
        <group ref={psuRef} position={[0.92, 0.2, -0.05]}>
          <RoundedBox args={[0.82, 0.95, 0.92]} radius={0.03} smoothness={2} castShadow>
            <meshStandardMaterial color="#1f2937" roughness={0.5} metalness={0.6} />
          </RoundedBox>
          <mesh position={[0, 0, 0.47]}>
            <planeGeometry args={[0.58, 0.22]} />
            <meshStandardMaterial color={pc.accentColor} roughness={0.3} metalness={0.7} />
          </mesh>
        </group>
      )}

      {/* TRIPLE-FAN GPU WITH SPINNING FANS */}
      {!hiddenParts.includes("gpu") && (
        <group ref={gpuRef} position={[-0.15, -caseH / 2 + 0.56, 0.26]}>
          <RoundedBox args={[2.35, 0.42, 0.36]} radius={0.03} smoothness={3} castShadow>
            <meshStandardMaterial color="#27272a" roughness={0.35} metalness={0.78} />
          </RoundedBox>
          {/* GPU RGB Strip */}
          <mesh position={[0, 0.17, 0.185]}>
            <boxGeometry args={[1.8, 0.04, 0.02]} />
            <meshStandardMaterial color={pc.rgbColor} emissive={pc.rgbColor} emissiveIntensity={2} />
          </mesh>
          {/* Spinning Fan 1 */}
          <group ref={fan1Ref} position={[-0.6, -0.02, 0.19]}>
            <mesh>
              <ringGeometry args={[0.12, 0.15, 20]} />
              <meshStandardMaterial color={pc.rgbColor} emissive={pc.rgbColor} emissiveIntensity={1.1} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.26, 0.04, 0.02]} />
              <meshStandardMaterial color="#52525b" />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <boxGeometry args={[0.26, 0.04, 0.02]} />
              <meshStandardMaterial color="#52525b" />
            </mesh>
          </group>
          {/* Spinning Fan 2 */}
          <group ref={fan2Ref} position={[0.6, -0.02, 0.19]}>
            <mesh>
              <ringGeometry args={[0.12, 0.15, 20]} />
              <meshStandardMaterial color={pc.rgbColor} emissive={pc.rgbColor} emissiveIntensity={1.1} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.26, 0.04, 0.02]} />
              <meshStandardMaterial color="#52525b" />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <boxGeometry args={[0.26, 0.04, 0.02]} />
              <meshStandardMaterial color="#52525b" />
            </mesh>
          </group>
        </group>
      )}

      {/* SIDE PANEL (Glass / Mesh / Solid) */}
      {!hiddenParts.includes("sidePanel") && pc.size !== "open" && (
        <group ref={sidePanelRef} position={[0, 0, caseD / 2]}>
          <RoundedBox args={[caseW - 0.16, caseH - 0.16, 0.04]} radius={0.02} smoothness={2}>
            <meshStandardMaterial
              color={pc.sidePanel === "glass" ? "#94a3b8" : pc.chassisColor}
              roughness={pc.sidePanel === "glass" ? 0.08 : 0.55}
              metalness={pc.sidePanel === "glass" ? 0.1 : 0.75}
              transparent={pc.sidePanel !== "solid"}
              opacity={
                pc.sidePanel === "glass"
                  ? 0.24
                  : pc.sidePanel === "mesh"
                    ? 0.62
                    : 1
              }
            />
          </RoundedBox>
        </group>
      )}
    </group>
  );
}
