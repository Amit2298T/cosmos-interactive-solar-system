export type CelestialBodyType = "star" | "planet";

export interface CelestialBody {
  id: string;
  slug: string;
  name: string;
  type: CelestialBodyType;
  orderFromSun: number | null;
  description: string;
  radiusKm: number;
  diameterKm: number;
  distanceFromSunKm: number | null;
  orbitalPeriodDays: number | null;
  rotationPeriodHours: number;
  gravity: number;
  massKg: string;
  averageTemperatureC: number;
  moons: number;
  atmosphere: string[];
  facts: string[];
  visual: {
    radius: number;
    orbitRadius: number;
    rotationSpeed: number;
    axialTiltDeg: number;
    colorFallback: string;
    texture?: string;
    hasRings?: boolean;
    ringTexture?: string;
  };
}
