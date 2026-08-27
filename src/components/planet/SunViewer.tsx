"use client";

import { Suspense, useState } from "react";
import { useRouter } from "next/navigation";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Canvas, type ThreeEvent, useThree } from "@react-three/fiber";
import type { Object3D } from "three";
import { SpaceStarfield } from "@/components/celestial/SpaceStarfield";
import { Sun } from "@/components/celestial/Sun";
import { CosmosLoader } from "@/components/ui/CosmosLoader";
import { PLANETS } from "@/data/planets";
import { useCanvasDpr } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { setCanvasCursor } from "@/lib/three/pointer";

const SUN_VIEWER_RADIUS = 1.8;
const SUN_CAMERA_DISTANCE = 6.2;
const MERCURY = PLANETS.find((planet) => planet.id === "mercury");
const IGNORE_RAYCAST: Object3D["raycast"] = () => {};

interface ContextMercuryProps {
  onInteractionChange: (active: boolean) => void;
}

function ContextMercury({ onInteractionChange }: ContextMercuryProps) {
  const [hovered, setHovered] = useState(false);
  const router = useRouter();
  const compact = useThree((state) => state.size.width < 1024);

  if (!MERCURY) {
    return null;
  }

  const radius = compact ? 0.19 : 0.23;
  const position: [number, number, number] = compact
    ? [2.8, 1.05, -1.8]
    : [3.2, 1.15, -2.2];

  const stopControlInteraction = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    event.nativeEvent.stopImmediatePropagation();
    onInteractionChange(true);
  };

  return (
    <group
      position={position}
      scale={hovered ? 1.1 : 1}
      onClick={(event) => {
        event.stopPropagation();
        event.nativeEvent.stopImmediatePropagation();
        router.push(`/planets/${MERCURY.slug}`);
      }}
      onPointerCancel={(event) => {
        event.stopPropagation();
        onInteractionChange(false);
      }}
      onPointerDown={stopControlInteraction}
      onPointerOut={(event) => {
        event.stopPropagation();
        setHovered(false);
        setCanvasCursor(event, "default");
        onInteractionChange(false);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        setCanvasCursor(event, "pointer");
        onInteractionChange(true);
      }}
      onPointerUp={(event) => {
        event.stopPropagation();
        event.nativeEvent.stopImmediatePropagation();
        onInteractionChange(false);
      }}
    >
      <mesh raycast={IGNORE_RAYCAST}>
        <sphereGeometry args={[radius, 20, 20]} />
        <meshStandardMaterial
          color={hovered ? "#aaa59d" : MERCURY.visual.colorFallback}
          metalness={0}
          roughness={0.95}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[radius * 1.4, 12, 12]} />
        <meshBasicMaterial
          colorWrite={false}
          depthWrite={false}
          opacity={0}
          transparent
        />
      </mesh>
    </group>
  );
}

export function SunViewer() {
  const [canvasReady, setCanvasReady] = useState(false);
  const [mercuryInteractionActive, setMercuryInteractionActive] =
    useState(false);
  const reducedMotion = useReducedMotion();
  const dpr = useCanvasDpr();

  return (
    <div
      className="relative h-full min-h-[22rem] overflow-hidden bg-[#030407] sm:min-h-[30rem] lg:min-h-[calc(100svh-8rem)]"
      aria-label="Interactive three-dimensional view of the Sun"
      role="group"
    >
      <Canvas
        aria-hidden="true"
        className="absolute inset-0 touch-pan-y"
        dpr={dpr}
        onCreated={() => setCanvasReady(true)}
      >
        <color attach="background" args={["#030407"]} />
        <PerspectiveCamera
          far={80}
          fov={40}
          makeDefault
          near={0.1}
          position={[0, 0.15, SUN_CAMERA_DISTANCE]}
        />
        <ambientLight color="#7d624b" intensity={0.06} />
        <Suspense fallback={null}>
          <SpaceStarfield />
          <Sun
            radius={SUN_VIEWER_RADIUS}
            rotationSpeed={reducedMotion ? 0 : 0.035}
            lightIntensity={55}
          />
          <ContextMercury
            onInteractionChange={setMercuryInteractionActive}
          />
          <OrbitControls
            enabled={!mercuryInteractionActive}
            enableDamping={!reducedMotion}
            enablePan={false}
            enableZoom
            maxDistance={8.5}
            minDistance={4.6}
            rotateSpeed={0.5}
            zoomSpeed={0.6}
          />
        </Suspense>
      </Canvas>
      <CosmosLoader canvasReady={canvasReady} label="Loading the Sun" />

      <p className="pointer-events-none absolute bottom-4 left-4 text-[0.55rem] font-medium uppercase tracking-[0.18em] text-slate-400/70 sm:bottom-6 sm:left-6">
        Drag to orbit <span className="px-1 text-amber-300/60">•</span> Scroll
        or pinch to zoom
      </p>
    </div>
  );
}
