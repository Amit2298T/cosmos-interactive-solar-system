import type { CelestialBody } from "@/types/celestial";

interface PlanetStatsProps {
  planet: CelestialBody;
}

const integerFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

function formatDistance(distanceKm: number | null) {
  if (distanceKm === null) {
    return "—";
  }

  if (distanceKm >= 1_000_000_000) {
    return `${Number((distanceKm / 1_000_000_000).toFixed(2))}B km`;
  }

  return `${Number((distanceKm / 1_000_000).toFixed(1))}M km`;
}

function formatRotation(hours: number) {
  const direction = hours < 0 ? " retrograde" : "";
  const absoluteHours = Math.abs(hours);

  if (absoluteHours >= 48) {
    return `${Number((absoluteHours / 24).toFixed(1))} days${direction}`;
  }

  return `${Number(absoluteHours.toFixed(2))} hours${direction}`;
}

export function PlanetStats({ planet }: PlanetStatsProps) {
  const keyStats = [
    { label: "Distance", value: formatDistance(planet.distanceFromSunKm) },
    {
      label: "Diameter",
      value: `${integerFormatter.format(planet.diameterKm)} km`,
    },
    { label: "Gravity", value: `${planet.gravity.toFixed(2)} m/s²` },
    { label: "Moons", value: String(planet.moons).padStart(2, "0") },
  ];

  const planetData = [
    {
      label: "Orbit",
      value:
        planet.orbitalPeriodDays === null
          ? "—"
          : `${integerFormatter.format(planet.orbitalPeriodDays)} days`,
    },
    { label: "Rotation", value: formatRotation(planet.rotationPeriodHours) },
    { label: "Avg temp", value: `${planet.averageTemperatureC} °C` },
    { label: "Atmosphere", value: planet.atmosphere.join(" · ") },
  ];

  return (
    <>
      <section className="mt-12 border-t border-white/10 pt-7" aria-labelledby="key-stats-title">
        <h2
          className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-sky-300/65"
          id="key-stats-title"
        >
          Key stats
        </h2>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7">
          {keyStats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[0.58rem] font-medium uppercase tracking-[0.18em] text-slate-500">
                {stat.label}
              </dt>
              <dd className="mt-2 text-lg font-medium tracking-[-0.02em] text-white sm:text-xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12 border-t border-white/10 pt-7" aria-labelledby="planet-data-title">
        <h2
          className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-sky-300/65"
          id="planet-data-title"
        >
          Planet data
        </h2>
        <dl className="mt-5 divide-y divide-white/8">
          {planetData.map((item) => (
            <div
              className="grid grid-cols-[6rem_1fr] gap-4 py-4 sm:grid-cols-[7rem_1fr]"
              key={item.label}
            >
              <dt className="text-[0.58rem] font-medium uppercase tracking-[0.18em] text-slate-500">
                {item.label}
              </dt>
              <dd className="min-w-0 break-words text-sm leading-6 text-slate-300/75">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
