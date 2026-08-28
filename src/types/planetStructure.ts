export type PlanetStructureSlug =
  | "mercury"
  | "venus"
  | "earth"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune";

export interface PlanetStructureLayer {
  id: string;
  name: string;
  description: string;
  relativeRadius: number;
  color: string;
  roughness: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  opacity?: number;
}

export interface PlanetStructureData {
  planetSlug: PlanetStructureSlug;
  summary: string;
  layers: readonly PlanetStructureLayer[];
}
