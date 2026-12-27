"use client";

import React, { Component, Suspense, useEffect, type ReactNode } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { KeyboardAssembly } from "@/components/products/keyboard/KeyboardAssembly";
import { CameraRig } from "@/components/studio/CameraRig";
import { StudioBackdrop } from "@/components/studio/StudioBackdrop";
import { pressedKeyMap, useConfigStore } from "@/store/useConfigStore";
import { soundEngine } from "@/lib/soundEngine";

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#09090b] p-6 text-center text-zinc-300">
          <p className="text-lg font-semibold text-white">
            WebGL Renderer Unavailable
          </p>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            Your browser or GPU context could not initialize 3D rendering. Try
            reloading the page or enabling hardware acceleration.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function SnapshotBridge() {
  const { gl, scene, camera } = useThree();
  const setExportPngHandler = useConfigStore((s) => s.setExportPngHandler);

  useEffect(() => {
    setExportPngHandler(() => {
      gl.render(scene, camera);
      const dataUrl = gl.domElement.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `keyforge-3d-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    });
    return () => setExportPngHandler(null);
  }, [gl, scene, camera, setExportPngHandler]);

  return null;
}

export function StudioCanvas() {
  // Bind physical keyboard typing -> 3D keycap depression + Web Audio sound
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.repeat) return;

      pressedKeyMap.set(e.code, true);
      const { keyboard, setLastTypedKey } = useConfigStore.getState();
      if (keyboard.soundEnabled) {
        soundEngine.playKeyDown(keyboard.switchType);
      }
      setLastTypedKey(e.key === " " ? "SPACE" : e.key.toUpperCase());
    };

    const onKeyUp = (e: KeyboardEvent) => {
      pressedKeyMap.set(e.code, false);
    };

    const onBlur = () => {
      pressedKeyMap.clear();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <WebGLErrorBoundary>
      <div className="relative h-full w-full bg-[#09090b]">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [4.2, 4.4, 5.4], fov: 36, near: 0.1, far: 100 }}
          gl={{
            preserveDrawingBuffer: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
        >
          <color attach="background" args={["#09090b"]} />
          <fog attach="fog" args={["#09090b", 16, 36]} />

          <ambientLight intensity={0.45} />
          <directionalLight
            position={[6, 10, 6]}
            intensity={1.35}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-near={1}
            shadow-camera-far={25}
            shadow-camera-left={-7}
            shadow-camera-right={7}
            shadow-camera-top={7}
            shadow-camera-bottom={-7}
            shadow-bias={-0.0005}
          />
          <directionalLight
            position={[-6, 4, -5]}
            intensity={0.5}
            color="#a5b4fc"
          />

          <Suspense fallback={null}>
            <Environment preset="studio" environmentIntensity={0.65} />
            <KeyboardAssembly />
            <StudioBackdrop />
          </Suspense>

          <CameraRig />
          <SnapshotBridge />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
