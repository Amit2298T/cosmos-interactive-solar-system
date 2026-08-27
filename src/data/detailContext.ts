import type { Vector3Tuple } from "three";
import type { PlanetId } from "@/data/planets";

export type DetailContextBodyId = "sun" | PlanetId;

export const DETAIL_CONTEXT_BODY_IDS = {
  mercury: ["sun", "venus"],
  venus: ["mercury", "earth"],
  earth: ["venus", "mars"],
  mars: ["earth", "jupiter"],
  jupiter: ["mars", "saturn"],
  saturn: ["jupiter", "uranus"],
  uranus: ["saturn", "neptune"],
  neptune: ["uranus", "sun"],
} as const satisfies Record<
  PlanetId,
  readonly DetailContextBodyId[]
>;

export interface DetailContextSlot {
  position: Vector3Tuple;
  scale: number;
}

export const DETAIL_CONTEXT_SLOTS = {
  desktopPair: [
    { position: [-3.1, 1.8, -7.2], scale: 1 },
    { position: [3.15, -0.8, -8.2], scale: 0.88 },
  ],
  desktopTrio: [
    { position: [-3.15, 1.9, -7.2], scale: 1 },
    { position: [-0.65, 2.55, -8.6], scale: 0.78 },
    { position: [3.2, -0.65, -8], scale: 0.84 },
  ],
  mobilePair: [
    { position: [-2.3, 1.75, -7.6], scale: 0.9 },
    { position: [2.35, 1.05, -8.6], scale: 0.72 },
  ],
  mobileTrio: [
    { position: [-2.25, 1.75, -7.6], scale: 0.78 },
    { position: [0.25, 2.15, -9], scale: 0.58 },
    { position: [2.35, 0.8, -8.4], scale: 0.64 },
  ],
} as const satisfies Record<string, readonly DetailContextSlot[]>;

export function getDetailContextBodyIds(
  planetId: string,
): readonly DetailContextBodyId[] {
  if (planetId in DETAIL_CONTEXT_BODY_IDS) {
    return DETAIL_CONTEXT_BODY_IDS[planetId as PlanetId];
  }

  return [];
}

export function getDetailContextSlots(planetId: string, compact: boolean) {
  const bodyIds = getDetailContextBodyIds(planetId);

  if (compact) {
    return bodyIds.length === 3
      ? DETAIL_CONTEXT_SLOTS.mobileTrio
      : DETAIL_CONTEXT_SLOTS.mobilePair;
  }

  return bodyIds.length === 3
    ? DETAIL_CONTEXT_SLOTS.desktopTrio
    : DETAIL_CONTEXT_SLOTS.desktopPair;
}

export function getDetailContextKeyLightPosition(
  planetId: string,
  compact: boolean,
  selectedRadius: number,
): Vector3Tuple | null {
  const bodyIds = getDetailContextBodyIds(planetId);
  const sunIndex = bodyIds.indexOf("sun");

  if (sunIndex === -1) {
    return null;
  }

  const sunSlot = getDetailContextSlots(planetId, compact)[sunIndex];

  if (!sunSlot) {
    return null;
  }

  const [x, y] = sunSlot.position;
  const screenDirectionLength = Math.hypot(x, y);
  const cameraFacingDepth = screenDirectionLength * 0.8;
  const vectorLength = Math.hypot(x, y, cameraFacingDepth);
  const lightDistance = selectedRadius * 8;

  return [
    (x / vectorLength) * lightDistance,
    (y / vectorLength) * lightDistance,
    (cameraFacingDepth / vectorLength) * lightDistance,
  ];
}
