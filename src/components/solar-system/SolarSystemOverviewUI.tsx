import Link from "next/link";
import { PLANETS } from "@/data/planets";
import type { CelestialBody } from "@/types/celestial";
import {
  SIMULATION_SPEEDS,
  type SimulationSpeed,
} from "@/types/simulation";

interface SolarSystemOverviewUIProps {
  selectedBody: CelestialBody | null;
  onSelectBody: (body: CelestialBody) => void;
  onResetView: () => void;
  onSimulationSpeedChange: (speed: SimulationSpeed) => void;
  reducedMotion: boolean;
  simulationSpeed: SimulationSpeed;
}

const SIMULATION_SPEED_LABELS: Record<SimulationSpeed, string> = {
  0: "Pause",
  1: "1×",
  10: "10×",
  100: "100×",
};

function formatDistanceFromSun(distanceKm: number | null) {
  if (distanceKm === null) {
    return "System center";
  }

  const compactDistance =
    distanceKm >= 1_000_000_000
      ? `${Number((distanceKm / 1_000_000_000).toFixed(1))}B`
      : `${Number((distanceKm / 1_000_000).toFixed(1))}M`;

  return `${compactDistance} km from the Sun`;
}

export function SolarSystemOverviewUI({
  selectedBody,
  onSelectBody,
  onResetView,
  onSimulationSpeedChange,
  reducedMotion,
  simulationSpeed,
}: SolarSystemOverviewUIProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col px-5 py-6 text-white sm:px-8 sm:py-8 lg:px-12 lg:py-10 xl:px-16">
      <header className="flex items-start justify-between">
        <Link
          className="pointer-events-auto cursor-pointer text-xs font-semibold tracking-[0.42em] hover:text-sky-200 focus-visible:text-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200 sm:text-sm"
          href="/"
          aria-label="Go to COSMOS home"
        >
          COSMOS
        </Link>
        <div className="flex items-center gap-5 text-[0.58rem] font-medium uppercase tracking-[0.22em] sm:text-[0.65rem]">
          <span className="text-slate-400">Visual Scale</span>
          <Link
            className="pointer-events-auto min-h-11 content-center text-white/65 hover:text-white focus-visible:text-white"
            href="/"
          >
            Home
          </Link>
        </div>
      </header>

      <div className="mt-20 max-w-sm sm:mt-24 lg:mt-28">
        <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-sky-300/70 sm:text-[0.68rem]">
          Select a celestial body
        </p>
        <h1 className="mt-4 text-4xl font-medium uppercase leading-none tracking-[-0.05em] sm:text-5xl lg:text-6xl">
          Solar System
        </h1>
        <p className="mt-4 max-w-xs text-xs leading-5 text-slate-300/60 sm:text-sm sm:leading-6">
          A visual overview of our planetary neighborhood
        </p>
        <nav
          className="pointer-events-auto mt-5 grid max-w-sm grid-cols-4 gap-x-3"
          aria-label="Select a planet"
        >
          {PLANETS.map((planet) => {
            const selected = selectedBody?.id === planet.id;

            return (
              <button
                className={`min-h-11 border-b text-left text-[0.52rem] font-medium uppercase tracking-[0.12em] transition-colors ${
                  selected
                    ? "border-sky-300/70 text-white"
                    : "border-white/10 text-white/45 hover:border-white/30 hover:text-white/75"
                }`}
                aria-pressed={selected}
                key={planet.id}
                onClick={() => onSelectBody(planet)}
                type="button"
              >
                {planet.name}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto flex flex-col items-stretch gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
        <div className="flex flex-wrap items-end gap-x-4 gap-y-2 sm:block">
          <p className="pb-1 text-[0.58rem] font-medium uppercase tracking-[0.2em] text-slate-400 sm:text-[0.65rem]">
          01 Star <span className="px-1 text-sky-300/60">•</span> 08 Planets
          </p>
          <div className="pointer-events-auto flex flex-wrap items-start gap-2 sm:mt-3">
            <div
              className={`inline-flex border border-white/10 bg-[#030407]/70 backdrop-blur-sm ${
                reducedMotion ? "opacity-45" : ""
              }`}
              aria-label="Simulation speed"
              role="group"
            >
              {SIMULATION_SPEEDS.map((speed) => {
                const selected = simulationSpeed === speed;

                return (
                  <button
                    className={`min-h-11 min-w-11 border-r border-white/10 px-2.5 text-[0.56rem] font-semibold uppercase tracking-[0.12em] transition-colors last:border-r-0 sm:px-3 ${
                      selected
                        ? "bg-sky-300/12 text-sky-200"
                        : "text-white/45 hover:bg-white/5 hover:text-white/75"
                    } disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-white/45`}
                    aria-pressed={selected}
                    disabled={reducedMotion}
                    key={speed}
                    onClick={() => onSimulationSpeedChange(speed)}
                    type="button"
                  >
                    {SIMULATION_SPEED_LABELS[speed]}
                  </button>
                );
              })}
            </div>
            <button
              className="min-h-11 border border-white/10 bg-[#030407]/70 px-3 text-[0.56rem] font-semibold uppercase tracking-[0.12em] text-white/45 backdrop-blur-sm transition-colors hover:bg-white/5 hover:text-white/75 focus-visible:text-white"
              onClick={onResetView}
              type="button"
            >
              Reset View
            </button>
            {reducedMotion ? (
              <p className="basis-full text-[0.5rem] font-medium uppercase tracking-[0.14em] text-sky-300/55">
                Reduced motion active
              </p>
            ) : null}
          </div>
        </div>

        {selectedBody ? (
          <aside
            className="pointer-events-auto ml-auto w-[min(18rem,82vw)] border-l border-sky-300/35 bg-[#030407]/80 py-3 pl-4 backdrop-blur-sm sm:py-4 sm:pl-5"
            aria-live="polite"
          >
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-sky-300/65">
              {String(selectedBody.orderFromSun).padStart(2, "0")}
            </p>
            <h2 className="mt-2 text-2xl font-medium uppercase tracking-[-0.03em] sm:text-3xl">
              {selectedBody.name}
            </h2>
            <p className="mt-2 text-[0.65rem] uppercase tracking-[0.15em] text-slate-400">
              {formatDistanceFromSun(selectedBody.distanceFromSunKm)}
            </p>
            <Link
              className="mt-4 inline-flex min-h-11 items-center text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-white focus-visible:text-white"
              href={`/planets/${selectedBody.slug}`}
            >
              Open focused view →
            </Link>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
