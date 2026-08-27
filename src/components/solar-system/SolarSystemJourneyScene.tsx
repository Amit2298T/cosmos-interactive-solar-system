"use client";

import { Suspense, useRef, useState, type RefObject } from "react";
import { PerspectiveCamera, Stars } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { Planet } from "@/components/celestial/Planet";
import { Sun } from "@/components/celestial/Sun";
import { CosmosLoader } from "@/components/ui/CosmosLoader";
import { PLANETS } from "@/data/planets";
import { useCanvasDpr } from "@/hooks/useCompactViewport";
import {
  applyJourneyCameraFrame,
  JOURNEY_RADIUS_RATIO,
  SOLAR_JOURNEY_STAGES,
  type JourneyRigState,
} from "@/lib/animations/solarJourney";

interface SolarSystemJourneySceneProps {
  activeStageIndex: number;
  reducedMotion: boolean;
  rig: RefObject<JourneyRigState>;
}

const JOURNEY_EARTH_RADIUS = 0.5;
const JOURNEY_SUN_RADIUS = 3;
const MOBILE_SUN_SCALE = 0.6;
const MOBILE_PLANET_SCALE = {
  mercury: 0.68,
  venus: 0.62,
  earth: 0.6,
  mars: 0.66,
  jupiter: 0.46,
  saturn: 0.36,
  uranus: 0.52,
  neptune: 0.52,
} as const;

function JourneyCameraRig({
  compact,
  rig,
}: {
  compact: boolean;
  rig: RefObject<JourneyRigState>;
}) {
  const camera = useThree((state) => state.camera);
  const position = useRef(new Vector3());
  const target = useRef(new Vector3());

  useFrame(() => {
    applyJourneyCameraFrame(
      rig.current?.progress ?? 0,
      position.current,
      target.current,
      compact ? 1.3 : 1,
    );
    camera.position.copy(position.current);
    camera.lookAt(target.current);
  });

  return null;
}

function JourneyCamera({ rig }: { rig: RefObject<JourneyRigState> }) {
  const compact = useThree((state) => state.size.width < 1024);

  return (
    <>
      <PerspectiveCamera
        far={180}
        fov={compact ? 50 : 42}
        makeDefault
        near={0.1}
        position={[0, 0.4, 9.5]}
      />
      <JourneyCameraRig compact={compact} rig={rig} />
    </>
  );
}

function JourneyBodies({
  activeStageIndex,
  reducedMotion,
}: {
  activeStageIndex: number;
  reducedMotion: boolean;
}) {
  const compact = useThree((state) => state.size.width < 1024);
  const activeStage = SOLAR_JOURNEY_STAGES[activeStageIndex];

  return (
    <>
      <Sun
        position={SOLAR_JOURNEY_STAGES[0].scenePosition}
        radius={JOURNEY_SUN_RADIUS * (compact ? MOBILE_SUN_SCALE : 1)}
        lightIntensity={100}
        rotationSpeed={reducedMotion ? 0 : 0.035}
      />

      {PLANETS.map((planet, index) => {
        const stage = SOLAR_JOURNEY_STAGES[index + 1];
        const targetRadius =
          JOURNEY_EARTH_RADIUS *
          JOURNEY_RADIUS_RATIO[planet.id] *
          (compact ? MOBILE_PLANET_SCALE[planet.id] : 1);

        return (
          <Planet
            key={planet.id}
            planet={planet}
            position={stage.scenePosition}
            selected={activeStage.id === planet.id}
            visualScale={targetRadius / planet.visual.radius}
            autoRotate={!reducedMotion}
          />
        );
      })}
    </>
  );
}

function JourneyStars({ reducedMotion }: { reducedMotion: boolean }) {
  const compact = useThree((state) => state.size.width < 1024);

  return (
    <group position={[58, 0, 0]}>
      <Stars
        radius={100}
        depth={50}
        count={compact ? 320 : 650}
        factor={2}
        saturation={0}
        fade
        speed={reducedMotion ? 0 : 0.1}
      />
    </group>
  );
}

export function SolarSystemJourneyScene({
  activeStageIndex,
  reducedMotion,
  rig,
}: SolarSystemJourneySceneProps) {
  const [canvasReady, setCanvasReady] = useState(false);
  const dpr = useCanvasDpr();

  return (
    <>
      <Canvas
        aria-hidden="true"
        className="absolute inset-0 touch-pan-y"
        camera={{ position: [0, 0.4, 9.5], fov: 42, near: 0.1, far: 180 }}
        dpr={dpr}
        onCreated={() => setCanvasReady(true)}
      >
        <color attach="background" args={["#030407"]} />
        <fog attach="fog" args={["#030407", 24, 82]} />
        <ambientLight color="#66768e" intensity={0.1} />
        <directionalLight
          color="#d7e4ff"
          intensity={1.1}
          position={[6, 8, 10]}
        />
        <Suspense fallback={null}>
          <JourneyStars reducedMotion={reducedMotion} />
          <JourneyCamera rig={rig} />
          <JourneyBodies
            activeStageIndex={activeStageIndex}
            reducedMotion={reducedMotion}
          />
        </Suspense>
      </Canvas>
      <CosmosLoader canvasReady={canvasReady} label="Charting journey" />
    </>
  );
}
