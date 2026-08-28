import { useLayoutEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { Group } from "three";
import { Moon } from "@/components/celestial/Moon";
import { Orbit } from "@/components/solar-system/Orbit";
import { MOONS, getMoonsForPlanet } from "@/data/moons";
import type { MoonData } from "@/types/moon";

interface MoonSystemProps {
  parentPlanetSlug: string;
  reducedMotion: boolean;
  timeScale?: number;
  visualScale?: number;
}

interface OrbitingMoonProps {
  compact: boolean;
  moon: MoonData;
  reducedMotion: boolean;
  timeScale: number;
}

const FASTEST_MOON_ORBIT_DAYS = Math.min(
  ...MOONS.map((moon) => Math.abs(moon.orbitalPeriodDays)),
);
const FASTEST_MOON_ORBIT_DURATION_SECONDS = 5;
const MOON_ORBIT_COMPRESSION_EXPONENT = 0.32;

function getMoonOrbitalAngularSpeed(orbitalPeriodDays: number) {
  const direction = Math.sign(orbitalPeriodDays) || 1;
  const durationSeconds =
    FASTEST_MOON_ORBIT_DURATION_SECONDS *
    (Math.abs(orbitalPeriodDays) / FASTEST_MOON_ORBIT_DAYS) **
      MOON_ORBIT_COMPRESSION_EXPONENT;

  return direction * ((Math.PI * 2) / durationSeconds);
}

function OrbitingMoon({
  compact,
  moon,
  reducedMotion,
  timeScale,
}: OrbitingMoonProps) {
  const orbitRef = useRef<Group>(null);
  const initialAngle = (moon.visual.initialAngleDeg / 180) * Math.PI;
  const angleRef = useRef(initialAngle);
  const orbitalAngularSpeed = getMoonOrbitalAngularSpeed(
    moon.orbitalPeriodDays,
  );

  useLayoutEffect(() => {
    angleRef.current = initialAngle;

    if (orbitRef.current) {
      orbitRef.current.position.set(
        Math.cos(initialAngle) * moon.visual.orbitRadius,
        0,
        Math.sin(initialAngle) * moon.visual.orbitRadius,
      );
    }
  }, [initialAngle, moon.visual.orbitRadius, reducedMotion]);

  useFrame((_, delta) => {
    if (!orbitRef.current || reducedMotion || timeScale === 0) {
      return;
    }

    angleRef.current =
      (angleRef.current +
        Math.min(delta, 0.1) * orbitalAngularSpeed * timeScale) %
      (Math.PI * 2);
    orbitRef.current.position.set(
      Math.cos(angleRef.current) * moon.visual.orbitRadius,
      0,
      Math.sin(angleRef.current) * moon.visual.orbitRadius,
    );
  });

  return (
    <group
      ref={orbitRef}
      position={[
        Math.cos(initialAngle) * moon.visual.orbitRadius,
        0,
        Math.sin(initialAngle) * moon.visual.orbitRadius,
      ]}
    >
      <Moon moon={moon} visualScale={compact ? 0.86 : 1} />
    </group>
  );
}

export function MoonSystem({
  parentPlanetSlug,
  reducedMotion,
  timeScale = 1,
  visualScale = 1,
}: MoonSystemProps) {
  const compact = useThree((state) => state.size.width < 768);
  const moons = getMoonsForPlanet(parentPlanetSlug);

  if (moons.length === 0) {
    return null;
  }

  return (
    <group scale={visualScale}>
      {moons.map((moon) => (
        <Orbit
          interactive={false}
          key={`${moon.id}-orbit`}
          lineWidth={0.32}
          opacity={compact ? 0.055 : 0.085}
          radius={moon.visual.orbitRadius}
          segments={compact ? 40 : 56}
        />
      ))}
      {moons.map((moon) => (
        <OrbitingMoon
          compact={compact}
          key={moon.id}
          moon={moon}
          reducedMotion={reducedMotion}
          timeScale={timeScale}
        />
      ))}
    </group>
  );
}
