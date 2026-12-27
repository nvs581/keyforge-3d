"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useConfigStore } from "@/store/useConfigStore";
import { getProductDefinition } from "@/lib/productRegistry";

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, size } = useThree();

  const activeProductId = useConfigStore((s) => s.activeProductId);
  const cameraPreset = useConfigStore((s) => s.cameraPreset);
  const cameraTrigger = useConfigStore((s) => s.cameraTrigger);

  const isTransitioning = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(4.8, 4.8, 6.2));
  const desiredTarget = useRef(new THREE.Vector3(0, 0.2, 0));

  const aspect = size.width / Math.max(1, size.height);
  // Pull camera back on portrait/narrow viewports so wide keyboards & cases fit cleanly
  const responsiveZoom = aspect < 0.75 ? 1.55 : aspect < 1.05 ? 1.25 : 1;

  useEffect(() => {
    const product = getProductDefinition(activeProductId);
    const preset =
      product.cameraPresets.find((p) => p.id === cameraPreset) ??
      product.cameraPresets[0];
    if (!preset) return;

    const target = new THREE.Vector3(...preset.target);
    const pos = new THREE.Vector3(...preset.position);
    const offset = pos.clone().sub(target).multiplyScalar(responsiveZoom);

    desiredPos.current.copy(target).add(offset);
    desiredTarget.current.copy(target);
    isTransitioning.current = true;
  }, [activeProductId, cameraPreset, cameraTrigger, responsiveZoom]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;

    const alpha = Math.min(1, delta * 5.5);
    camera.position.lerp(desiredPos.current, alpha);
    controlsRef.current.target.lerp(desiredTarget.current, alpha);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.02 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.02
    ) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      minDistance={2.8}
      maxDistance={16}
      minPolarAngle={0.08}
      maxPolarAngle={Math.PI / 2 - 0.06}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}
