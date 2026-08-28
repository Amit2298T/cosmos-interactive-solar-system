import { getMoonsForPlanet } from "@/data/moons";
import type { CelestialBody } from "@/types/celestial";

interface PlanetMoonsProps {
  planet: CelestialBody;
}

export function PlanetMoons({ planet }: PlanetMoonsProps) {
  const moons = getMoonsForPlanet(planet.slug);

  if (moons.length === 0) {
    return null;
  }

  return (
    <section
      className="mt-12 border-t border-white/10 pt-7"
      aria-labelledby="major-moons-title"
    >
      <h2
        className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-sky-300/65"
        id="major-moons-title"
      >
        Major moons
      </h2>
      <ul className="mt-5 divide-y divide-white/8">
        {moons.map((moon) => (
          <li
            className="grid gap-1 py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-4"
            key={moon.id}
          >
            <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-white/85">
              {moon.name}
            </h3>
            <p className="text-xs leading-5 text-slate-300/65">
              {moon.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
