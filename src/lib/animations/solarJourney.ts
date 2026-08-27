import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MathUtils, type Vector3, type Vector3Tuple } from "three";
import { PLANETS } from "@/data/planets";
import type { CelestialBody } from "@/types/celestial";

export type JourneyPlanetId = (typeof PLANETS)[number]["id"];
export type JourneyBodyId = "sun" | JourneyPlanetId;

export interface JourneyRigState {
  progress: number;
}

export interface JourneyCameraConfiguration {
  position: Vector3Tuple;
  target: Vector3Tuple;
  focusDistance: number;
  visualOffset: Vector3Tuple;
}

interface SunJourneyBody {
  id: "sun";
  name: "Sun";
  type: "star";
  orderFromSun: null;
  description: string;
  distanceFromSunKm: null;
}

export interface SolarJourneyStage {
  index: number;
  id: JourneyBodyId;
  subtitle: string;
  body: CelestialBody | SunJourneyBody;
  scenePosition: Vector3Tuple;
  camera: JourneyCameraConfiguration;
}

const SUN_JOURNEY_BODY: SunJourneyBody = {
  id: "sun",
  name: "Sun",
  type: "star",
  orderFromSun: null,
  description:
    "The star at the heart of our system, powering every world with light and heat.",
  distanceFromSunKm: null,
};

const JOURNEY_SUBTITLES = {
  mercury: "The Swift Planet",
  venus: "The Veiled Planet",
  earth: "The Blue Planet",
  mars: "The Red Planet",
  jupiter: "The Giant Planet",
  saturn: "The Ringed Planet",
  uranus: "The Sideways Planet",
  neptune: "The Windy Planet",
} as const satisfies Record<JourneyPlanetId, string>;

const JOURNEY_CAMERA_CONFIG = {
  sun: {
    position: [0, 0.4, 9.5],
    target: [0, 0, 0],
    focusDistance: 9.5,
    visualOffset: [-1.15, 0, 0],
  },
  mercury: {
    position: [11.5, 0.2, 3.2],
    target: [12, -0.5, -2],
    focusDistance: 5.4,
    visualOffset: [-0.75, 0.1, 0],
  },
  venus: {
    position: [23.5, 1.1, 7.75],
    target: [24, 0.6, 1.5],
    focusDistance: 6.3,
    visualOffset: [-0.9, 0, 0],
  },
  earth: {
    position: [36.5, 0.8, 5.2],
    target: [37, -0.3, -1],
    focusDistance: 6.3,
    visualOffset: [-0.95, 0.05, 0],
  },
  mars: {
    position: [49.5, 1, 7],
    target: [50, 0.5, 1.6],
    focusDistance: 5.5,
    visualOffset: [-0.8, 0, 0],
  },
  jupiter: {
    position: [65, 1.2, 7],
    target: [66, -0.1, -1.5],
    focusDistance: 8.7,
    visualOffset: [-1.35, 0.1, 0],
  },
  saturn: {
    position: [83, 2, 10],
    target: [84, 0.4, 1],
    focusDistance: 9.3,
    visualOffset: [-1.5, 0, 0],
  },
  uranus: {
    position: [100, 1, 6],
    target: [101, -0.5, -1],
    focusDistance: 7.2,
    visualOffset: [-1.05, 0.1, 0],
  },
  neptune: {
    position: [116, 1.2, 8],
    target: [117, 0.4, 1],
    focusDistance: 7.1,
    visualOffset: [-1.05, 0, 0],
  },
} as const satisfies Record<JourneyBodyId, JourneyCameraConfiguration>;

export const JOURNEY_RADIUS_RATIO = {
  mercury: 0.38,
  venus: 0.95,
  earth: 1,
  mars: 0.53,
  jupiter: 3.2,
  saturn: 2.8,
  uranus: 1.8,
  neptune: 1.75,
} as const satisfies Record<JourneyPlanetId, number>;

const sunStage: SolarJourneyStage = {
  index: 0,
  id: "sun",
  subtitle: "The Heart of the System",
  body: SUN_JOURNEY_BODY,
  scenePosition: JOURNEY_CAMERA_CONFIG.sun.target,
  camera: JOURNEY_CAMERA_CONFIG.sun,
};

const planetStages: SolarJourneyStage[] = PLANETS.map((planet, index) => ({
  index: index + 1,
  id: planet.id,
  subtitle: JOURNEY_SUBTITLES[planet.id],
  body: planet,
  scenePosition: JOURNEY_CAMERA_CONFIG[planet.id].target,
  camera: JOURNEY_CAMERA_CONFIG[planet.id],
}));

export const SOLAR_JOURNEY_STAGES: readonly SolarJourneyStage[] = [
  sunStage,
  ...planetStages,
];

export const SOLAR_JOURNEY_LAST_INDEX = SOLAR_JOURNEY_STAGES.length - 1;

export function registerSolarJourneyAnimation() {
  gsap.registerPlugin(ScrollTrigger);
}

export function applyJourneyCameraFrame(
  progress: number,
  position: Vector3,
  target: Vector3,
  visualOffsetScale: number,
) {
  const clampedProgress = MathUtils.clamp(
    progress,
    0,
    SOLAR_JOURNEY_LAST_INDEX,
  );
  const fromIndex = Math.floor(clampedProgress);
  const toIndex = Math.min(fromIndex + 1, SOLAR_JOURNEY_LAST_INDEX);
  const mix = clampedProgress - fromIndex;
  const from = SOLAR_JOURNEY_STAGES[fromIndex].camera;
  const to = SOLAR_JOURNEY_STAGES[toIndex].camera;

  position.set(
    MathUtils.lerp(from.position[0], to.position[0], mix),
    MathUtils.lerp(from.position[1], to.position[1], mix),
    MathUtils.lerp(from.position[2], to.position[2], mix),
  );
  target.set(
    MathUtils.lerp(
      from.target[0] + from.visualOffset[0] * visualOffsetScale,
      to.target[0] + to.visualOffset[0] * visualOffsetScale,
      mix,
    ),
    MathUtils.lerp(
      from.target[1] + from.visualOffset[1] * visualOffsetScale,
      to.target[1] + to.visualOffset[1] * visualOffsetScale,
      mix,
    ),
    MathUtils.lerp(
      from.target[2] + from.visualOffset[2] * visualOffsetScale,
      to.target[2] + to.visualOffset[2] * visualOffsetScale,
      mix,
    ),
  );
}

export { gsap, ScrollTrigger };
