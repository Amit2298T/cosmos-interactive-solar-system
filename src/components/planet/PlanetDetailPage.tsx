"use client";

import { useState } from "react";
import Link from "next/link";
import { PlanetFacts } from "@/components/planet/PlanetFacts";
import { PlanetMoons } from "@/components/planet/PlanetMoons";
import { PlanetNavigation } from "@/components/planet/PlanetNavigation";
import { PlanetStats } from "@/components/planet/PlanetStats";
import { PlanetStructureInfo } from "@/components/planet/PlanetStructureInfo";
import { PlanetViewModeControl } from "@/components/planet/PlanetViewModeControl";
import { PlanetViewer } from "@/components/planet/PlanetViewer";
import { getPlanetStructure } from "@/data/planetStructures";
import { hasImportantMoons } from "@/data/moons";
import type { CelestialBody } from "@/types/celestial";
import type { PlanetViewMode } from "@/types/planetView";

interface PlanetDetailPageProps {
  planet: CelestialBody;
}

const PLANET_SUBTITLES: Record<string, string> = {
  mercury: "The Swift Planet",
  venus: "The Veiled Planet",
  earth: "The Blue Planet",
  mars: "The Red Planet",
  jupiter: "The Giant Planet",
  saturn: "The Ringed Planet",
  uranus: "The Sideways Planet",
  neptune: "The Windy Planet",
};

export function PlanetDetailPage({ planet }: PlanetDetailPageProps) {
  const [viewMode, setViewMode] = useState<PlanetViewMode>("surface");
  const hasMoons = hasImportantMoons(planet.slug);
  const structure = getPlanetStructure(planet.slug);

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
          <PlanetViewer planet={planet} viewMode={viewMode} />
          <div className="absolute left-5 top-5 z-10 w-[min(17rem,calc(100%-6rem))] sm:left-7 sm:top-7 sm:w-auto">
            <PlanetViewModeControl
              activeMode={viewMode}
              hasMoons={hasMoons}
              onModeChange={setViewMode}
            />
          </div>
          <p className="pointer-events-none absolute right-5 top-5 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-sky-300/60 sm:right-7 sm:top-7">
            {String(planet.orderFromSun).padStart(2, "0")} / 08
          </p>
        </section>

        <article className="px-5 pb-12 pt-16 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-14">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sky-300/70">
            Planet {String(planet.orderFromSun).padStart(2, "0")}
          </p>
          <h1 className="mt-4 text-[clamp(4rem,14vw,6rem)] font-medium uppercase leading-[0.82] tracking-[-0.06em] lg:text-[clamp(4.5rem,6vw,7.5rem)]">
            {planet.name}
          </h1>
          <p className="mt-5 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-slate-300/60">
            {PLANET_SUBTITLES[planet.id]}
          </p>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-300/70">
            {planet.description}
          </p>

          {viewMode === "structure" ? (
            <PlanetStructureInfo structure={structure} />
          ) : (
            <>
              <PlanetStats planet={planet} />
              <PlanetMoons planet={planet} />
              <PlanetFacts planet={planet} />
            </>
          )}
          <PlanetNavigation body={planet} />
        </article>
      </div>
    </main>
  );
}
