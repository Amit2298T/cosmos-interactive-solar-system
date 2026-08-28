"use client";

import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { OrbitControls, PerspectiveCamera, Stars } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { BackSide, Vector3 } from "three";
import type {
  Group,
  Vector3Tuple,
} from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Earth } from "@/components/celestial/Earth";
import { MoonSystem } from "@/components/celestial/MoonSystem";
import { Planet } from "@/components/celestial/Planet";
import { Sun } from "@/components/celestial/Sun";
import { Orbit } from "@/components/solar-system/Orbit";
import { CosmosLoader } from "@/components/ui/CosmosLoader";
import { PLANETS } from "@/data/planets";
import { hasImportantMoons } from "@/data/moons";
import { useCanvasDpr } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMilkyWayTexture } from "@/lib/three/textures";
import type { CelestialBody } from "@/types/celestial";
import type { SimulationSpeed } from "@/types/simulation";

export type SolarSystemSceneMode = "hero" | "overview";

interface SolarSystemSceneProps {
  mode?: SolarSystemSceneMode;
  selectedBodyId?: string | null;
  onSelectBody?: (body: CelestialBody | null) => void;
  resetViewRequest?: number;
  simulationSpeed?: SimulationSpeed;
}

interface OverviewCompositionProps {
  selectedBodyId: string | null;
  onSelectBody?: (body: CelestialBody | null) => void;
  reducedMotion: boolean;
  resetViewRequest: number;
  simulationSpeed: SimulationSpeed;
  cameraInteractionRef: RefObject<CameraInteractionState>;
}

interface CameraInteractionState {
  active: boolean;
  dragged: boolean;
  clearTimer: number | null;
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
const MERCURY_ORBITAL_PERIOD_DAYS = PLANETS[0].orbitalPeriodDays;
const FASTEST_ROTATION_PERIOD_HOURS = Math.min(
  ...PLANETS.map((planet) => Math.abs(planet.rotationPeriodHours)),
);
const MERCURY_ORBIT_DURATION_SECONDS = 12;
const ORBIT_PERIOD_COMPRESSION_EXPONENT = 0.35;
const FASTEST_ROTATION_RAD_PER_SECOND = 0.8;
const ROTATION_PERIOD_COMPRESSION_EXPONENT = 0.4;
const MIN_ROTATION_RAD_PER_SECOND = 0.05;
const OVERVIEW_SUN_LIGHT_INTENSITY = 150;
const OVERVIEW_AMBIENT_LIGHT_INTENSITY = 0.16;
const OVERVIEW_DESKTOP_SUN_POSITION_X = -2.35;
const OVERVIEW_COMPACT_SUN_POSITION_X = -1.45;
const OVERVIEW_DESKTOP_CAMERA_POSITION = [3, 14, 26] as const;
const OVERVIEW_COMPACT_CAMERA_POSITION = [2, 19, 31] as const;
const OVERVIEW_DESKTOP_CAMERA_TARGET = [
  OVERVIEW_DESKTOP_SUN_POSITION_X,
  0,
  0,
] as const;
const OVERVIEW_COMPACT_CAMERA_TARGET = [
  OVERVIEW_COMPACT_SUN_POSITION_X,
  0,
  0,
] as const;
const OVERVIEW_MIN_POLAR_ANGLE = 0.4;
const OVERVIEW_MAX_POLAR_ANGLE = 2.35;
const OVERVIEW_MIN_CAMERA_DISTANCE = 7;
const OVERVIEW_MAX_CAMERA_DISTANCE = 48;
const OVERVIEW_RESET_DURATION_SECONDS = 0.65;
const OVERVIEW_MILKY_WAY_ROTATION_Y = -0.55;
const OVERVIEW_MILKY_WAY_DESKTOP_OPACITY = 0.45;
const OVERVIEW_MILKY_WAY_COMPACT_OPACITY = 0.32;

function getOrbitalAngularSpeed(orbitalPeriodDays: number) {
  const durationSeconds =
    MERCURY_ORBIT_DURATION_SECONDS *
    (orbitalPeriodDays / MERCURY_ORBITAL_PERIOD_DAYS) **
      ORBIT_PERIOD_COMPRESSION_EXPONENT;

  return (Math.PI * 2) / durationSeconds;
}

function getRotationAngularSpeed(rotationPeriodHours: number) {
  const direction = Math.sign(rotationPeriodHours) || 1;
  const normalizedSpeed =
    FASTEST_ROTATION_RAD_PER_SECOND *
    (FASTEST_ROTATION_PERIOD_HOURS / Math.abs(rotationPeriodHours)) **
      ROTATION_PERIOD_COMPRESSION_EXPONENT;

  return direction * Math.max(MIN_ROTATION_RAD_PER_SECOND, normalizedSpeed);
}

interface OverviewPlanetProps {
  planet: CelestialBody;
  initialAngle: number;
  orbitRadius: number;
  sunPositionX: number;
  visualScale: number;
  selected: boolean;
  reducedMotion: boolean;
  simulationSpeed: SimulationSpeed;
  onSelectBody?: (body: CelestialBody | null) => void;
}

function OverviewPlanet({
  planet,
  initialAngle,
  orbitRadius,
  sunPositionX,
  visualScale,
  selected,
  reducedMotion,
  simulationSpeed,
  onSelectBody,
}: OverviewPlanetProps) {
  const orbitRef = useRef<Group>(null);
  const angleRef = useRef(initialAngle);
  const orbitalAngularSpeed = getOrbitalAngularSpeed(
    planet.orbitalPeriodDays ?? MERCURY_ORBITAL_PERIOD_DAYS,
  );
  const rotationSpeed = getRotationAngularSpeed(planet.rotationPeriodHours);

  useLayoutEffect(() => {
    angleRef.current = initialAngle;

    if (orbitRef.current) {
      orbitRef.current.position.set(
        sunPositionX + Math.cos(initialAngle) * orbitRadius,
        0,
        Math.sin(initialAngle) * orbitRadius,
      );
    }
  }, [initialAngle, orbitRadius, reducedMotion, sunPositionX]);

  useFrame((_, delta) => {
    if (!orbitRef.current || reducedMotion || simulationSpeed === 0) {
      return;
    }

    angleRef.current =
      (angleRef.current +
        Math.min(delta, 0.1) * orbitalAngularSpeed * simulationSpeed) %
      (Math.PI * 2);
    orbitRef.current.position.set(
      sunPositionX + Math.cos(angleRef.current) * orbitRadius,
      0,
      Math.sin(angleRef.current) * orbitRadius,
    );
  });

  return (
    <group
      ref={orbitRef}
      position={[
        sunPositionX + Math.cos(initialAngle) * orbitRadius,
        0,
        Math.sin(initialAngle) * orbitRadius,
      ]}
    >
      <Planet
        autoRotate={!reducedMotion}
        onSelect={onSelectBody}
        planet={planet}
        rotationSpeed={rotationSpeed * simulationSpeed}
        selected={selected}
        visualScale={visualScale}
      />
      {selected && hasImportantMoons(planet.slug) ? (
        <MoonSystem
          parentPlanetSlug={planet.slug}
          reducedMotion={reducedMotion}
          timeScale={simulationSpeed}
          visualScale={visualScale}
        />
      ) : null}
    </group>
  );
}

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
  const count = compact
    ? mode === "overview"
      ? 200
      : 350
    : mode === "overview"
      ? 344
      : 700;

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

function OverviewMilkyWay({ compact }: { compact: boolean }) {
  const texture = useMilkyWayTexture();

  return (
    <mesh
      renderOrder={-10}
      rotation={[0, OVERVIEW_MILKY_WAY_ROTATION_Y, 0]}
    >
      <sphereGeometry args={[58, 64, 32]} />
      <meshBasicMaterial
        color="#d8e2f0"
        depthWrite={false}
        map={texture}
        opacity={
          compact
            ? OVERVIEW_MILKY_WAY_COMPACT_OPACITY
            : OVERVIEW_MILKY_WAY_DESKTOP_OPACITY
        }
        side={BackSide}
        toneMapped={false}
        transparent
      />
    </mesh>
  );
}

function OverviewLighting({ sunPosition }: { sunPosition: Vector3Tuple }) {
  return (
    <>
      <ambientLight
        color="#71819a"
        intensity={OVERVIEW_AMBIENT_LIGHT_INTENSITY}
      />
      <pointLight
        color="#fff0d8"
        decay={2}
        distance={0}
        intensity={OVERVIEW_SUN_LIGHT_INTENSITY}
        position={sunPosition}
      />
    </>
  );
}

function OverviewCamera({ compact }: { compact: boolean }) {
  return (
    <PerspectiveCamera
      far={120}
      fov={compact ? 50 : 42}
      makeDefault
      near={0.1}
      position={
        compact
          ? OVERVIEW_COMPACT_CAMERA_POSITION
          : OVERVIEW_DESKTOP_CAMERA_POSITION
      }
    />
  );
}

function setVectorFromTuple(vector: Vector3, tuple: readonly [number, number, number]) {
  vector.set(tuple[0], tuple[1], tuple[2]);
}

function OverviewCameraControls({
  cameraInteractionRef,
  compact,
  reducedMotion,
  resetViewRequest,
}: {
  cameraInteractionRef: RefObject<CameraInteractionState>;
  compact: boolean;
  reducedMotion: boolean;
  resetViewRequest: number;
}) {
  const camera = useThree((state) => state.camera);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const processedResetRequest = useRef(0);
  const resetActive = useRef(false);
  const resetElapsed = useRef(0);
  const resetStartPosition = useRef(new Vector3());
  const resetStartTarget = useRef(new Vector3());
  const resetEndPosition = useRef(new Vector3());
  const resetEndTarget = useRef(new Vector3());
  const interactionStartPosition = useRef(new Vector3());
  const interactionStartTarget = useRef(new Vector3());

  useEffect(
    () => () => {
      if (cameraInteractionRef.current.clearTimer !== null) {
        window.clearTimeout(cameraInteractionRef.current.clearTimer);
      }
    },
    [cameraInteractionRef],
  );

  useEffect(() => {
    const controls = controlsRef.current;

    if (
      !controls ||
      resetViewRequest === 0 ||
      processedResetRequest.current === resetViewRequest
    ) {
      return;
    }

    processedResetRequest.current = resetViewRequest;
    setVectorFromTuple(
      resetEndPosition.current,
      compact
        ? OVERVIEW_COMPACT_CAMERA_POSITION
        : OVERVIEW_DESKTOP_CAMERA_POSITION,
    );
    setVectorFromTuple(
      resetEndTarget.current,
      compact
        ? OVERVIEW_COMPACT_CAMERA_TARGET
        : OVERVIEW_DESKTOP_CAMERA_TARGET,
    );

    if (reducedMotion) {
      camera.position.copy(resetEndPosition.current);
      controls.target.copy(resetEndTarget.current);
      controls.update();
      resetActive.current = false;
      return;
    }

    resetStartPosition.current.copy(camera.position);
    resetStartTarget.current.copy(controls.target);
    resetElapsed.current = 0;
    resetActive.current = true;
  }, [camera, compact, reducedMotion, resetViewRequest]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;

    if (!controls || !resetActive.current) {
      return;
    }

    if (reducedMotion) {
      camera.position.copy(resetEndPosition.current);
      controls.target.copy(resetEndTarget.current);
      controls.update();
      resetActive.current = false;
      return;
    }

    resetElapsed.current = Math.min(
      resetElapsed.current + delta,
      OVERVIEW_RESET_DURATION_SECONDS,
    );
    const progress = resetElapsed.current / OVERVIEW_RESET_DURATION_SECONDS;
    const easedProgress = 1 - (1 - progress) ** 3;

    camera.position.lerpVectors(
      resetStartPosition.current,
      resetEndPosition.current,
      easedProgress,
    );
    controls.target.lerpVectors(
      resetStartTarget.current,
      resetEndTarget.current,
      easedProgress,
    );
    controls.update();

    if (progress === 1) {
      resetActive.current = false;
    }
  });

  const defaultTarget = compact
    ? OVERVIEW_COMPACT_CAMERA_TARGET
    : OVERVIEW_DESKTOP_CAMERA_TARGET;

  return (
    <OrbitControls
      ref={controlsRef}
      dampingFactor={0.08}
      enableDamping={!reducedMotion}
      enablePan={false}
      enableZoom
      makeDefault
      maxDistance={OVERVIEW_MAX_CAMERA_DISTANCE}
      maxPolarAngle={OVERVIEW_MAX_POLAR_ANGLE}
      minDistance={OVERVIEW_MIN_CAMERA_DISTANCE}
      minPolarAngle={OVERVIEW_MIN_POLAR_ANGLE}
      onChange={() => {
        if (!cameraInteractionRef.current.active || !controlsRef.current) {
          return;
        }

        const positionChanged =
          camera.position.distanceToSquared(interactionStartPosition.current) >
          0.000001;
        const targetChanged =
          controlsRef.current.target.distanceToSquared(
            interactionStartTarget.current,
          ) > 0.000001;

        if (positionChanged || targetChanged) {
          cameraInteractionRef.current.dragged = true;
        }
      }}
      onEnd={() => {
        cameraInteractionRef.current.active = false;

        if (cameraInteractionRef.current.dragged) {
          cameraInteractionRef.current.clearTimer = window.setTimeout(() => {
            cameraInteractionRef.current.dragged = false;
            cameraInteractionRef.current.clearTimer = null;
          }, 0);
        }
      }}
      onStart={() => {
        const controls = controlsRef.current;

        if (!controls) {
          return;
        }

        if (cameraInteractionRef.current.clearTimer !== null) {
          window.clearTimeout(cameraInteractionRef.current.clearTimer);
          cameraInteractionRef.current.clearTimer = null;
        }

        resetActive.current = false;
        cameraInteractionRef.current.active = true;
        cameraInteractionRef.current.dragged = false;
        interactionStartPosition.current.copy(camera.position);
        interactionStartTarget.current.copy(controls.target);
      }}
      target={defaultTarget}
    />
  );
}

function OverviewComposition({
  cameraInteractionRef,
  selectedBodyId,
  onSelectBody,
  reducedMotion,
  resetViewRequest,
  simulationSpeed,
}: OverviewCompositionProps) {
  const compact = useThree((state) => state.size.width < 768);
  const layoutScale = compact ? 0.68 : 1;
  const bodyScale = compact ? 0.76 : 1;
  const sunPositionX = compact
    ? OVERVIEW_COMPACT_SUN_POSITION_X
    : OVERVIEW_DESKTOP_SUN_POSITION_X;
  const sunPosition: Vector3Tuple = [sunPositionX, 0, 0];

  const getOrbitRadius = (orbitRadius: number) =>
    (orbitRadius + OVERVIEW_INNER_ORBIT_PADDING) * layoutScale;

  return (
    <>
      <OverviewCamera compact={compact} />
      <OverviewCameraControls
        cameraInteractionRef={cameraInteractionRef}
        compact={compact}
        reducedMotion={reducedMotion}
        resetViewRequest={resetViewRequest}
      />
      <OverviewMilkyWay compact={compact} />
      <OverviewLighting sunPosition={sunPosition} />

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
        lightIntensity={0}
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
          <OverviewPlanet
            initialAngle={angle}
            key={planet.id}
            orbitRadius={orbitRadius}
            onSelectBody={onSelectBody}
            planet={planet}
            reducedMotion={reducedMotion}
            selected={selectedBodyId === planet.id}
            simulationSpeed={simulationSpeed}
            sunPositionX={sunPositionX}
            visualScale={targetRadius / planet.visual.radius}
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
  resetViewRequest = 0,
  simulationSpeed = 1,
}: SolarSystemSceneProps) {
  const [canvasReady, setCanvasReady] = useState(false);
  const dpr = useCanvasDpr();
  const reducedMotion = useReducedMotion();
  const cameraInteractionRef = useRef<CameraInteractionState>({
    active: false,
    dragged: false,
    clearTimer: null,
  });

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
          if (mode === "overview" && !cameraInteractionRef.current.dragged) {
            onSelectBody?.(null);
          }
        }}
      >
        <color attach="background" args={["#030407"]} />
        {mode === "hero" ? (
          <ambientLight color="#65738b" intensity={0.06} />
        ) : null}
        <Suspense fallback={null}>
          <SceneStars mode={mode} reducedMotion={reducedMotion} />
          {mode === "hero" ? (
            <HeroComposition reducedMotion={reducedMotion} />
          ) : (
            <OverviewComposition
              cameraInteractionRef={cameraInteractionRef}
              selectedBodyId={selectedBodyId}
              onSelectBody={onSelectBody}
              reducedMotion={reducedMotion}
              resetViewRequest={resetViewRequest}
              simulationSpeed={simulationSpeed}
            />
          )}
        </Suspense>
      </Canvas>
      <CosmosLoader canvasReady={canvasReady} />
    </>
  );
}
