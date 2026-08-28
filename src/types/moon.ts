export type MoonTextureKey = "earthMoon";
export type ImportantMoonParentSlug =
  | "earth"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune";

export interface MoonData {
  id: string;
  slug: string;
  name: string;
  parentPlanetSlug: ImportantMoonParentSlug;
  radiusKm: number;
  distanceFromPlanetKm: number;
  orbitalPeriodDays: number;
  description: string;
  visual: {
    radius: number;
    orbitRadius: number;
    initialAngleDeg: number;
    colorFallback: string;
    roughness: number;
    textureKey?: MoonTextureKey;
  };
}
