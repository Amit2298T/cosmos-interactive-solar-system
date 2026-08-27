import type { CelestialBody } from "@/types/celestial";

interface PlanetFactsProps {
  planet: CelestialBody;
}

export function PlanetFacts({ planet }: PlanetFactsProps) {
  return (
    <section className="mt-12 border-t border-white/10 pt-7" aria-labelledby="planet-facts-title">
      <h2
        className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-sky-300/65"
        id="planet-facts-title"
      >
        Interesting facts
      </h2>
      <ol className="mt-6 space-y-5">
        {planet.facts.map((fact, index) => (
          <li className="grid grid-cols-[2rem_1fr] gap-3" key={fact}>
            <span className="pt-0.5 text-[0.58rem] font-semibold tracking-[0.16em] text-sky-300/50">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="text-sm leading-6 text-slate-300/70 sm:text-base sm:leading-7">
              {fact}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
