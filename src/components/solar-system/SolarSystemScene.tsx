"use client";

import { Suspense, useLayoutEffect, useRef, useState } from "react";
import { PerspectiveCamera, Stars } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import type {
  PerspectiveCamera as ThreePerspectiveCamera,
  Vector3Tuple,
} from "three";
import { Earth } from "@/components/celestial/Earth";
import { Planet } from "@/components/celestial/Planet";
import { Sun } from "@/components/celestial/Sun";
import { Orbit } from "@/components/solar-system/Orbit";
import { CosmosLoader } from "@/components/ui/CosmosLoader";
import { PLANETS } from "@/data/planets";
import { useCanvasDpr } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { CelestialBody } from "@/types/celestial";

export type SolarSystemSceneMode = "hero" | "overview";

interface SolarSystemSceneProps {
  mode?: SolarSystemSceneMode;
  selectedBodyId?: string | null;
  onSelectBody?: (body: CelestialBody | null) => void;
}

interface OverviewCompositionProps {
  selectedBodyId: string | null;
  onSelectBody?: (body: CelestialBody | null) => void;
  reducedMotion: boolean;
}

const OVERVIEW_ORBIT_ANGLES_DEG = [
  -42, 32, -24, 38, -18, 28, -12, 20,
] as const;

const OVERVIEW_RADIUS_RATIO = {
  mercury: 0.38,
  venus: 0.95,
  earth: 1,
  mars: 0.53,
  jupiter: 3.2,
  saturn: 2.8,
  uranus: 1.8,
  neptune: 1.75,
} as const;

const OVERVIEW_EARTH_RADIUS = 0.4;
const OVERVIEW_SUN_RATIO = 5.5;
const OVERVIEW_INNER_ORBIT_PADDING = 1.3;

function HeroComposition({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      <Sun
        position={[0.75, 0.4, 0]}
        radius={2.2}
        rotationSpeed={reducedMotion ? 0 : 0.035}
      />
      <Earth
        position={[-2.25, -1.05, -1.5]}
        radius={0.68}
        rotationSpeed={reducedMotion ? 0 : 0.12}
      />
    </>
  );
}

function SceneStars({
  mode,
  reducedMotion,
}: {
  mode: SolarSystemSceneMode;
  reducedMotion: boolean;
}) {
  const compact = useThree((state) => state.size.width < 768);
  const count = compact ? (mode === "overview" ? 280 : 350) : mode === "overview" ? 500 : 700;

  return (
    <Stars
      radius={45}
      depth={20}
      count={count}
      factor={2}
      saturation={0}
      fade
      speed={reducedMotion ? 0 : 0.15}
    />
  );
}

function OverviewCamera({ compact }: { compact: boolean }) {
  const cameraRef = useRef<ThreePerspectiveCamera>(null);

  useLayoutEffect(() => {
    cameraRef.current?.lookAt(compact ? -0.4 : -1, 0, 0);
  }, [compact]);

  return (
    <PerspectiveCamera
      ref={cameraRef}
      far={120}
      fov={compact ? 50 : 42}
      makeDefault
      near={0.1}
      position={compact ? [2, 19, 31] : [3, 14, 26]}
    />
  );
}

function OverviewComposition({
  selectedBodyId,
  onSelectBody,
  reducedMotion,
}: OverviewCompositionProps) {
  const compact = useThree((state) => state.size.width < 768);
  const layoutScale = compact ? 0.68 : 1;
  const bodyScale = compact ? 0.76 : 1;
  const sunPositionX = compact ? -1.45 : -2.35;
  const sunPosition: Vector3Tuple = [sunPositionX, 0, 0];

  const getOrbitRadius = (orbitRadius: number) =>
    (orbitRadius + OVERVIEW_INNER_ORBIT_PADDING) * layoutScale;

  return (
    <>
      <OverviewCamera compact={compact} />

      {PLANETS.map((planet) => (
        <Orbit
          center={sunPosition}
          key={planet.id}
          opacity={compact ? 0.1 : 0.15}
          radius={getOrbitRadius(planet.visual.orbitRadius)}
          segments={compact ? 56 : 96}
        />
      ))}

      <Sun
        position={sunPosition}
        radius={OVERVIEW_EARTH_RADIUS * OVERVIEW_SUN_RATIO * bodyScale}
        lightIntensity={120}
        rotationSpeed={reducedMotion ? 0 : 0.035}
      />

      {PLANETS.map((planet, index) => {
        const orbitRadius = getOrbitRadius(planet.visual.orbitRadius);
        const targetRadius =
          OVERVIEW_EARTH_RADIUS *
          OVERVIEW_RADIUS_RATIO[planet.id] *
          bodyScale;
        const angle =
          (OVERVIEW_ORBIT_ANGLES_DEG[index] / 180) * Math.PI;

        return (
          <Planet
            key={planet.id}
            onSelect={onSelectBody}
            planet={planet}
            position={[
              sunPositionX + Math.cos(angle) * orbitRadius,
              0,
              Math.sin(angle) * orbitRadius,
            ]}
            selected={selectedBodyId === planet.id}
            visualScale={targetRadius / planet.visual.radius}
            autoRotate={!reducedMotion}
          />
        );
      })}
    </>
  );
}

export function SolarSystemScene({
  mode = "hero",
  selectedBodyId = null,
  onSelectBody,
}: SolarSystemSceneProps) {
  const [canvasReady, setCanvasReady] = useState(false);
  const dpr = useCanvasDpr();
  const reducedMotion = useReducedMotion();

  return (
    <>
      <Canvas
        aria-hidden="true"
        className="absolute inset-0 touch-none"
        camera={
          mode === "hero"
            ? { position: [0, 0.1, 9], fov: 40, near: 0.1, far: 100 }
            : { position: [0, 0, 24], fov: 42, near: 0.1, far: 120 }
        }
        dpr={dpr}
        onCreated={() => setCanvasReady(true)}
        onPointerMissed={() => {
          if (mode === "overview") {
            onSelectBody?.(null);
          }
        }}
      >
        <color attach="background" args={["#030407"]} />
        <ambientLight color="#65738b" intensity={0.06} />
        <Suspense fallback={null}>
          <SceneStars mode={mode} reducedMotion={reducedMotion} />
          {mode === "hero" ? (
            <HeroComposition reducedMotion={reducedMotion} />
          ) : (
            <OverviewComposition
              selectedBodyId={selectedBodyId}
              onSelectBody={onSelectBody}
              reducedMotion={reducedMotion}
            />
          )}
        </Suspense>
      </Canvas>
      <CosmosLoader canvasReady={canvasReady} />
    </>
  );
}
