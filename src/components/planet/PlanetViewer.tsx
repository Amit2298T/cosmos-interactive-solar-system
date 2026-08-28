"use client";

import { Suspense, useState } from "react";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Earth } from "@/components/celestial/Earth";
import { MoonSystem } from "@/components/celestial/MoonSystem";
import { Planet } from "@/components/celestial/Planet";
import { SpaceStarfield } from "@/components/celestial/SpaceStarfield";
import { DetailContextBodies } from "@/components/planet/DetailContextBodies";
import { PlanetStructureView } from "@/components/planet/PlanetStructureView";
import { CosmosLoader } from "@/components/ui/CosmosLoader";
import { getDetailContextKeyLightPosition } from "@/data/detailContext";
import { getMoonsForPlanet } from "@/data/moons";
import { getPlanetStructure } from "@/data/planetStructures";
import { useCanvasDpr } from "@/hooks/useCompactViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { CelestialBody } from "@/types/celestial";
import type { PlanetViewMode } from "@/types/planetView";

interface PlanetViewerProps {
  planet: CelestialBody;
  viewMode?: PlanetViewMode;
}

function DetailLighting({
  isEarth,
  planetId,
  selectedRadius,
}: {
  isEarth: boolean;
  planetId: string;
  selectedRadius: number;
}) {
  const compact = useThree((state) => state.size.width < 640);
  const contextKeyPosition = getDetailContextKeyLightPosition(
    planetId,
    compact,
    selectedRadius,
  );
  const hasContextSun = contextKeyPosition !== null;
  const keyPosition = contextKeyPosition ?? [-4, 3, 5];

  return (
    <>
      <ambientLight
        color="#66768e"
        intensity={hasContextSun ? 0.08 : 0.13}
      />
      <directionalLight
        color="#f4f7ff"
        intensity={hasContextSun ? 2.2 : 2}
        position={keyPosition}
      />
      {isEarth ? (
        <directionalLight
          color="#668bb5"
          intensity={0.24}
          position={[-4, -1, -5]}
        />
      ) : null}
      <pointLight
        color="#77bfff"
        intensity={hasContextSun ? 0.35 : 0.7}
        position={[-4, -2, 3]}
      />
    </>
  );
}

function StructureLighting({ radius }: { radius: number }) {
  return (
    <>
      <hemisphereLight
        color="#c2ced8"
        groundColor="#302522"
        intensity={0.38}
      />
      <directionalLight
        color="#ffe0bd"
        intensity={0.85}
        position={[radius * 2.5, radius * 2.2, radius * 5]}
      />
    </>
  );
}

export function PlanetViewer({
  planet,
  viewMode = "surface",
}: PlanetViewerProps) {
  const [canvasReady, setCanvasReady] = useState(false);
  const [contextInteractionActive, setContextInteractionActive] =
    useState(false);
  const reducedMotion = useReducedMotion();
  const dpr = useCanvasDpr();
  const isEarth = planet.slug === "earth";
  const radius = planet.visual.radius;
  const surfaceCameraDistance =
    radius * (planet.visual.hasRings ? 7.5 : 4.6);
  const moons = getMoonsForPlanet(planet.slug);
  const outerMoonOrbitRadius = moons.reduce(
    (largestRadius, moon) =>
      Math.max(largestRadius, moon.visual.orbitRadius),
    0,
  );
  const moonSystemCameraDistance = Math.max(
    surfaceCameraDistance * 1.25,
    outerMoonOrbitRadius * 2.5,
  );
  const structureCameraDistance = radius * 5.8;
  const cameraDistance =
    viewMode === "moons"
      ? moonSystemCameraDistance
      : viewMode === "structure"
        ? structureCameraDistance
        : surfaceCameraDistance;
  const structure = getPlanetStructure(planet.slug);

  return (
    <div
      className="relative h-full min-h-[22rem] overflow-hidden bg-[#030407] sm:min-h-[30rem] lg:min-h-[calc(100svh-8rem)]"
      aria-label={`Interactive three-dimensional ${viewMode} view of ${planet.name}`}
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
          far={Math.max(cameraDistance * 20, 60)}
          fov={40}
          makeDefault
          near={Math.max(0.01, radius * 0.05)}
          position={[0, radius * 0.15, cameraDistance]}
        />
        <DetailLighting
          isEarth={isEarth}
          planetId={planet.id}
          selectedRadius={radius}
        />
        {viewMode === "structure" ? (
          <StructureLighting radius={radius} />
        ) : null}
        <Suspense fallback={null}>
          <SpaceStarfield />
          <DetailContextBodies
            onInteractionChange={setContextInteractionActive}
            selectedPlanet={planet}
            selectedRadius={radius}
          />
          {viewMode === "structure" ? (
            <PlanetStructureView radius={radius} structure={structure} />
          ) : isEarth ? (
            <Earth
              pointerRotationEnabled={false}
              radius={radius}
              rotationSpeed={reducedMotion ? 0 : planet.visual.rotationSpeed}
              showAtmosphere
            />
          ) : (
            <Planet planet={planet} autoRotate={!reducedMotion} />
          )}
          {viewMode === "moons" && moons.length > 0 ? (
            <MoonSystem
              parentPlanetSlug={planet.slug}
              reducedMotion={reducedMotion}
              timeScale={0.55}
            />
          ) : null}
          <OrbitControls
            enabled={!contextInteractionActive}
            enableDamping={!reducedMotion}
            enablePan={false}
            enableZoom
            maxDistance={cameraDistance * 1.65}
            maxPolarAngle={viewMode === "structure" ? 2.65 : undefined}
            minDistance={cameraDistance * 0.68}
            minPolarAngle={viewMode === "structure" ? 0.35 : undefined}
            rotateSpeed={0.55}
            zoomSpeed={0.65}
          />
        </Suspense>
      </Canvas>
      <CosmosLoader canvasReady={canvasReady} label={`Loading ${planet.name}`} />

      <p className="pointer-events-none absolute bottom-4 left-4 text-[0.55rem] font-medium uppercase tracking-[0.18em] text-slate-400/70 sm:bottom-6 sm:left-6">
        Drag to rotate <span className="px-1 text-sky-300/60">•</span> Scroll
        or pinch to zoom
      </p>
    </div>
  );
}
