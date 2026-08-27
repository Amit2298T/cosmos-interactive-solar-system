export interface SunData {
  id: "sun";
  slug: "sun";
  name: "Sun";
  type: "star";
  subtitle: string;
  description: string;
  diameterKm: number;
  ageBillionYears: number;
  spectralType: string;
  rotationPeriodDays: {
    equator: number;
    poles: number;
  };
  temperatureC: {
    photosphere: number;
    core: number;
  };
  composition: readonly string[];
  facts: readonly string[];
}

export const SUN: SunData = {
  id: "sun",
  slug: "sun",
  name: "Sun",
  type: "star",
  subtitle: "The Heart of the System",
  description:
    "A yellow dwarf star whose gravity holds the solar system together and whose energy makes life on Earth possible.",
  diameterKm: 1_400_000,
  ageBillionYears: 4.6,
  spectralType: "G2 V",
  rotationPeriodDays: {
    equator: 25,
    poles: 36,
  },
  temperatureC: {
    photosphere: 5_500,
    core: 15_000_000,
  },
  composition: ["Hydrogen", "Helium"],
  facts: [
    "The Sun contains about 99.8% of the mass in the solar system.",
    "Its plasma rotates at different speeds: faster at the equator than at the poles.",
    "Energy created by nuclear fusion in the core eventually escapes as sunlight and heat.",
  ],
};
