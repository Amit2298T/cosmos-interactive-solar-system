import type { PlanetStructureData } from "@/types/planetStructure";

interface PlanetStructureInfoProps {
  structure: PlanetStructureData;
}

export function PlanetStructureInfo({
  structure,
}: PlanetStructureInfoProps) {
  return (
    <section
      className="mt-12 border-t border-white/10 pt-7"
      aria-labelledby="planet-structure-title"
    >
      <h2
        className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-sky-300/65"
        id="planet-structure-title"
      >
        Structure
      </h2>
      <p className="mt-4 text-sm leading-6 text-slate-300/60">
        {structure.summary}
      </p>
      <ol className="mt-5 divide-y divide-white/8">
        {structure.layers.map((layer) => (
          <li
            className="grid gap-2 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-5"
            key={layer.id}
          >
            <div className="flex items-center gap-2.5 self-start">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: layer.color }}
              />
              <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/80">
                {layer.name}
              </h3>
            </div>
            <p className="text-sm leading-6 text-slate-300/65">
              {layer.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
