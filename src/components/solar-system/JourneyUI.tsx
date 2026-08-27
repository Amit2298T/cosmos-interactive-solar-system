"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import {
  gsap,
  SOLAR_JOURNEY_LAST_INDEX,
  SOLAR_JOURNEY_STAGES,
  type SolarJourneyStage,
} from "@/lib/animations/solarJourney";

interface JourneyUIProps {
  activeStageIndex: number;
  reducedMotion: boolean;
  onStageSelect: (stageIndex: number) => void;
}

function formatJourneyDistance(distanceKm: number | null) {
  if (distanceKm === null) {
    return "System center";
  }

  if (distanceKm >= 1_000_000_000) {
    return `${Number((distanceKm / 1_000_000_000).toFixed(2))}B km`;
  }

  return `${Number((distanceKm / 1_000_000).toFixed(1))}M km`;
}

function getStageCounter(stage: SolarJourneyStage) {
  if (stage.body.type === "star") {
    return `00 / ${String(SOLAR_JOURNEY_LAST_INDEX).padStart(2, "0")}`;
  }

  return `${String(stage.body.orderFromSun).padStart(2, "0")} / ${String(
    SOLAR_JOURNEY_LAST_INDEX,
  ).padStart(2, "0")}`;
}

export function JourneyUI({
  activeStageIndex,
  reducedMotion,
  onStageSelect,
}: JourneyUIProps) {
  const stage = SOLAR_JOURNEY_STAGES[activeStageIndex];
  const contentRef = useRef<HTMLDivElement>(null);
  const planetStages = SOLAR_JOURNEY_STAGES.slice(1);
  const detailHref =
    stage.body.type === "star"
      ? "/star/sun"
      : `/planets/${stage.body.slug}`;

  useLayoutEffect(() => {
    if (reducedMotion || !contentRef.current) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, duration: 0.45, ease: "power2.out", y: 0 },
      );
    }, contentRef);

    return () => context.revert();
  }, [activeStageIndex, reducedMotion]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col px-5 py-6 text-white sm:px-8 sm:py-8 lg:px-12 lg:py-10 xl:px-16">
      <header className="pointer-events-auto relative z-30 flex items-start justify-between">
        <Link
          className="relative z-10 cursor-pointer text-xs font-semibold tracking-[0.42em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200 sm:text-sm"
          href="/"
          aria-label="Go to COSMOS home"
          onClick={(event) => {
            if (
              window.location.pathname === "/" &&
              window.location.search === ""
            ) {
              event.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "auto" : "smooth",
              });
            }
          }}
        >
          COSMOS
        </Link>
        <span className="text-[0.58rem] font-medium uppercase tracking-[0.22em] text-slate-400 sm:text-[0.65rem]">
          Scroll Journey
        </span>
      </header>

      <div
        className="mt-auto mb-28 max-w-[18.5rem] min-[400px]:max-w-[19.5rem] min-[430px]:max-w-[21rem] sm:mb-32 sm:max-w-[30rem] lg:my-auto lg:max-w-[34rem]"
        ref={contentRef}
        aria-live="polite"
      >
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-sky-300/70 sm:text-xs">
          {stage.body.type === "star"
            ? "Star"
            : `Planet ${String(stage.body.orderFromSun).padStart(2, "0")}`}
        </p>
        <h2 className="mt-4 text-[clamp(3.5rem,16vw,5rem)] font-medium uppercase leading-[0.82] tracking-[-0.06em] lg:text-[clamp(5rem,8vw,8.5rem)]">
          {stage.body.name}
        </h2>
        <p className="mt-5 text-[0.65rem] font-medium uppercase tracking-[0.24em] text-slate-300/65 sm:text-xs">
          {stage.subtitle}
        </p>
        <p className="mt-5 max-w-md text-sm leading-6 text-slate-300/65 sm:text-base sm:leading-7 lg:mt-6">
          {stage.body.description}
        </p>

        <div className="mt-7 flex items-end gap-3 border-l border-sky-300/30 pl-4 lg:mt-8">
          <span className="text-lg font-medium uppercase tracking-[-0.02em] sm:text-xl">
            {formatJourneyDistance(stage.body.distanceFromSunKm)}
          </span>
          <span className="pb-0.5 text-[0.55rem] font-medium uppercase tracking-[0.18em] text-slate-400">
            {stage.body.type === "star" ? "Origin point" : "From the Sun"}
          </span>
        </div>

        <Link
          className="pointer-events-auto mt-7 inline-flex min-h-11 items-center gap-3 rounded-full border border-white/15 px-5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors hover:border-sky-300/40 hover:text-white focus-visible:border-sky-300/40 focus-visible:text-white sm:px-6"
          href={detailHref}
        >
          Explore {stage.body.name}
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="hidden items-end gap-8 lg:flex xl:gap-12">
        <p className="min-w-16 text-xs font-semibold tracking-[0.2em] text-sky-300/75">
          {getStageCounter(stage)}
        </p>
        <nav
          className="pointer-events-auto flex flex-1 items-end justify-between border-t border-white/12 pt-4"
          aria-label="Solar journey progress"
        >
          {planetStages.map((planetStage) => {
            const active = planetStage.index === activeStageIndex;

            return (
              <button
                className={`min-h-11 text-[0.56rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 xl:text-[0.62rem] ${
                  active ? "text-white" : "text-slate-500 hover:text-slate-300"
                }`}
                aria-current={active ? "step" : undefined}
                key={planetStage.id}
                onClick={() => onStageSelect(planetStage.index)}
                type="button"
              >
                {planetStage.body.name}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="absolute inset-x-5 bottom-6 flex items-end justify-between sm:inset-x-8 sm:bottom-8 lg:hidden">
        <div>
          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-sky-300/70">
            {getStageCounter(stage)}
          </p>
          <p className="mt-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-slate-300/65">
            {stage.body.name}
          </p>
        </div>
        <nav
          className="pointer-events-auto flex items-center gap-0.5"
          aria-label="Solar journey progress"
        >
          {SOLAR_JOURNEY_STAGES.map((dotStage) => {
            const active = dotStage.index === activeStageIndex;

            return (
              <button
                className="grid h-11 w-5 place-items-center"
                aria-current={active ? "step" : undefined}
                aria-label={`Go to ${dotStage.body.name}`}
                key={dotStage.id}
                onClick={() => onStageSelect(dotStage.index)}
                type="button"
              >
                <span
                  className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                    active ? "w-5 bg-sky-300" : "w-2 bg-white/25"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
