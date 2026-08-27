import Link from "next/link";
import { PlanetNavigation } from "@/components/planet/PlanetNavigation";
import { SunViewer } from "@/components/planet/SunViewer";
import type { SunData } from "@/data/sun";

interface SunDetailPageProps {
  sun: SunData;
}

const integerFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

export function SunDetailPage({ sun }: SunDetailPageProps) {
  const keyStats = [
    {
      label: "Diameter",
      value: `${integerFormatter.format(sun.diameterKm)} km`,
    },
    { label: "Age", value: `${sun.ageBillionYears}B years` },
    {
      label: "Photosphere",
      value: `${integerFormatter.format(sun.temperatureC.photosphere)} °C`,
    },
    { label: "Star type", value: sun.spectralType },
  ];

  const stellarData = [
    {
      label: "Rotation",
      value: `${sun.rotationPeriodDays.equator} days at the equator · ${sun.rotationPeriodDays.poles} days at the poles`,
    },
    {
      label: "Core",
      value: `${integerFormatter.format(sun.temperatureC.core)} °C`,
    },
    { label: "Composition", value: sun.composition.join(" · ") },
    { label: "System", value: "The gravitational center of eight planets" },
  ];

  return (
    <main className="min-h-svh bg-[#030407] text-white">
      <header className="flex items-center justify-between px-5 py-6 sm:px-8 lg:px-12 xl:px-16">
        <Link
          className="cursor-pointer text-xs font-semibold tracking-[0.42em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200 sm:text-sm"
          href="/"
          aria-label="Go to COSMOS home"
        >
          COSMOS
        </Link>
        <Link
          className="inline-flex min-h-11 items-center text-[0.58rem] font-medium uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-white focus-visible:text-white sm:text-[0.65rem]"
          href="/#solar-system-journey"
        >
          ← Back to journey
        </Link>
      </header>

      <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(23rem,2fr)]">
        <section className="relative border-y border-white/8 lg:sticky lg:top-0 lg:h-[calc(100svh-5.75rem)] lg:border-r lg:border-b-0">
          <SunViewer />
          <p className="pointer-events-none absolute right-5 top-5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-amber-300/60 sm:right-7 sm:top-7">
            G2 V / Yellow dwarf
          </p>
        </section>

        <article className="px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-amber-300/70">
            Star
          </p>
          <h1 className="mt-4 text-[clamp(4rem,14vw,6rem)] font-medium uppercase leading-[0.82] tracking-[-0.06em] lg:text-[clamp(4.5rem,6vw,7.5rem)]">
            {sun.name}
          </h1>
          <p className="mt-5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-slate-300/60">
            {sun.subtitle}
          </p>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-300/70">
            {sun.description}
          </p>

          <section className="mt-12 border-t border-white/10 pt-7" aria-labelledby="sun-key-stats-title">
            <h2
              className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-amber-300/65"
              id="sun-key-stats-title"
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

          <section className="mt-12 border-t border-white/10 pt-7" aria-labelledby="stellar-data-title">
            <h2
              className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-amber-300/65"
              id="stellar-data-title"
            >
              Stellar data
            </h2>
            <dl className="mt-5 divide-y divide-white/8">
              {stellarData.map((item) => (
                <div
                  className="grid grid-cols-[6rem_1fr] gap-4 py-4 sm:grid-cols-[7rem_1fr]"
                  key={item.label}
                >
                  <dt className="text-[0.58rem] font-medium uppercase tracking-[0.18em] text-slate-500">
                    {item.label}
                  </dt>
                  <dd className="text-sm leading-6 text-slate-300/75">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12 border-t border-white/10 pt-7" aria-labelledby="sun-facts-title">
            <h2
              className="text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-amber-300/65"
              id="sun-facts-title"
            >
              Interesting facts
            </h2>
            <ol className="mt-6 space-y-5">
              {sun.facts.map((fact, index) => (
                <li className="grid grid-cols-[2rem_1fr] gap-3" key={fact}>
                  <span className="pt-0.5 text-[0.58rem] font-semibold tracking-[0.16em] text-amber-300/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-6 text-slate-300/70 sm:text-base sm:leading-7">
                    {fact}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <PlanetNavigation body="sun" />
        </article>
      </div>
    </main>
  );
}
