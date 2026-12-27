"use client";

import { useRef, useState, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type * as THREE from "three";
import {
  KEY_GAP,
  KEY_UNIT,
  type KeyDef,
} from "@/components/products/keyboard/keyLayout";
import { pressedKeyMap, useConfigStore } from "@/store/useConfigStore";
import { soundEngine } from "@/lib/soundEngine";

interface KeycapProps {
  keyDef: KeyDef;
  color: string;
}

const KEY_HEIGHT = 0.22;
const KEY_TRAVEL = 0.085;
const BASE_Y = 0.24;

export function Keycap({ keyDef, color }: KeycapProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const localPressedRef = useRef(false);

  const width = keyDef.width * KEY_UNIT - KEY_GAP;
  const depth = KEY_UNIT - KEY_GAP;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const isPressed =
      localPressedRef.current || Boolean(pressedKeyMap.get(keyDef.code));
    const targetY = isPressed ? BASE_Y - KEY_TRAVEL : BASE_Y;
    const speed = isPressed ? 28 : 18;
    groupRef.current.position.y +=
      (targetY - groupRef.current.position.y) * Math.min(1, delta * speed);
  });

  const handlePointerDown = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      localPressedRef.current = true;
      const { keyboard, setLastTypedKey } = useConfigStore.getState();
      if (keyboard.soundEnabled) {
        soundEngine.playKeyDown(keyboard.switchType);
      }
      setLastTypedKey(keyDef.label || keyDef.code);
    },
    [keyDef.code, keyDef.label]
  );

  const handlePointerUp = useCallback(() => {
    localPressedRef.current = false;
  }, []);

  return (
    <group
      ref={groupRef}
      position={[keyDef.x, BASE_Y, keyDef.z]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        localPressedRef.current = false;
        document.body.style.cursor = "auto";
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* Keycap base skirt */}
      <RoundedBox
        args={[width, KEY_HEIGHT, depth]}
        radius={0.032}
        smoothness={3}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={color}
          roughness={0.55}
          metalness={0.05}
          emissive={hovered ? color : "#000000"}
          emissiveIntensity={hovered ? 0.14 : 0}
        />
      </RoundedBox>

      {/* Sculpted top cap surface */}
      <RoundedBox
        args={[width * 0.84, 0.04, depth * 0.82]}
        radius={0.018}
        smoothness={2}
        position={[0, KEY_HEIGHT * 0.45, -0.006]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={color}
          roughness={0.48}
          metalness={0.06}
          emissive={hovered ? "#ffffff" : "#000000"}
          emissiveIntensity={hovered ? 0.06 : 0}
        />
      </RoundedBox>
    </group>
  );
}
