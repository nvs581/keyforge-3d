"use client";

import { ContactShadows, RoundedBox } from "@react-three/drei";
import { useConfigStore } from "@/store/useConfigStore";

export function StudioBackdrop() {
  const deskMatColor = useConfigStore((s) => s.keyboard.deskMatColor);

  return (
    <group>
      {/* Desk Mat */}
      <RoundedBox
        args={[11.2, 0.06, 5.4]}
        radius={0.025}
        smoothness={3}
        position={[0, -0.05, 0.05]}
        receiveShadow
      >
        <meshStandardMaterial
          color={deskMatColor}
          roughness={0.88}
          metalness={0.02}
        />
      </RoundedBox>

      {/* Soft Contact Shadows directly on Desk Mat */}
      <ContactShadows
        position={[0, -0.015, 0]}
        opacity={0.62}
        scale={14}
        blur={2.1}
        far={3.5}
        resolution={512}
        color="#000000"
      />

      {/* Subtle Studio Floor Plane */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.09, 0]}
        receiveShadow
      >
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#09090b" roughness={0.95} metalness={0} />
      </mesh>
    </group>
  );
}
