import { Suspense } from "react";
import Link from "next/link";
import { CreditsSection } from "@/components/ui/CreditsSection";
import { OverviewEntry } from "@/components/solar-system/OverviewEntry";
import { SolarSystemScene } from "@/components/solar-system/SolarSystemScene";
import { SolarSystemJourney } from "@/components/solar-system/SolarSystemJourney";

const JOURNEY_HREF = "/#solar-system-journey";

const navigationItems = [
  { label: "Explore", href: JOURNEY_HREF },
  { label: "Overview", href: "/?mode=overview" },
  { label: "About", href: "#about" },
] as const;

const metadataItems = [
  { value: "01", label: "The Sun" },
  { value: "08", label: "Planets" },
  { value: "4.6B", label: "Years Old" },
] as const;

export default function Home() {
  return (
    <>
      <Suspense fallback={null}>
        <OverviewEntry />
      </Suspense>
      <main className="relative isolate min-h-svh overflow-hidden bg-[#030407] text-white">
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-6 sm:px-8 sm:py-8 lg:px-12 xl:px-16">
        <Link
          className="cursor-pointer text-xs font-semibold tracking-[0.42em] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200 sm:text-sm"
          href="/"
          aria-label="Go to COSMOS home"
        >
          COSMOS
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-2.5 text-[0.55rem] font-medium uppercase tracking-[0.13em] text-slate-300 sm:gap-7 sm:text-[0.68rem] sm:tracking-[0.16em] lg:gap-10">
            {navigationItems.map((item) => (
              <li key={item.label}>
                <a
                  className="transition-colors duration-300 hover:text-white focus-visible:text-white"
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section
        className="relative flex min-h-svh flex-col px-5 pb-7 pt-24 sm:px-8 sm:pb-9 lg:grid lg:grid-rows-[1fr_auto] lg:px-12 lg:pb-10 lg:pt-28 xl:px-16"
      >
        <div
          className="absolute right-[-18vw] top-16 h-[45svh] w-[124vw] sm:right-[-8vw] sm:h-[50svh] sm:w-[108vw] lg:inset-y-0 lg:right-[-6vw] lg:top-0 lg:h-full lg:w-[64vw] xl:right-[-4vw] xl:w-[62vw]"
          aria-label="Interactive three-dimensional view of the Sun and Earth"
          id="solar-system-scene"
          role="img"
        >
          <SolarSystemScene />
        </div>

        <div className="pointer-events-none relative z-10 mt-[43svh] max-w-[42rem] sm:mt-[48svh] lg:mt-0 lg:w-[49vw] lg:self-center lg:py-20 xl:w-[46vw]">
          <p className="mb-5 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-sky-300/70 sm:text-xs lg:mb-7">
            Interactive Solar System
          </p>

          <h1 className="text-[clamp(3.15rem,14vw,4rem)] font-medium uppercase leading-[0.84] tracking-[-0.06em] text-white text-balance lg:text-[clamp(4rem,6.2vw,7rem)]">
            Explore Our
            <br />
            Solar System
          </h1>

          <p
            className="mt-6 max-w-[30rem] text-sm leading-6 text-slate-300/65 sm:text-base sm:leading-7 lg:mt-8"
          >
            Travel from the Sun to the outer planets through an interactive 3D
            journey built around real planetary data.
          </p>

          <a
            className="pointer-events-auto mt-7 inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-white px-6 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#080a0e] transition-colors duration-300 hover:bg-sky-100 focus-visible:bg-sky-100 sm:px-7 lg:mt-9"
            href={JOURNEY_HREF}
          >
            Begin Exploration
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div
          className="relative z-10 mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 sm:gap-x-10 lg:mt-0 lg:w-fit lg:border-0 lg:pt-0"
          id="system-summary"
        >
          {metadataItems.map((item) => (
            <div
              className="flex items-baseline gap-2 text-[0.58rem] font-medium uppercase tracking-[0.17em] sm:text-[0.64rem]"
              key={item.label}
            >
              <span className="text-sky-300/65">{item.value}</span>
              <span className="text-slate-300/55">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="absolute bottom-10 right-12 z-10 hidden flex-col items-center gap-3 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-slate-300/55 lg:flex xl:right-16">
          <span>Scroll</span>
          <span className="text-base text-sky-300/70" aria-hidden="true">
            ↓
          </span>
        </div>
      </section>
      </main>
      <SolarSystemJourney />
      <CreditsSection />
    </>
  );
}
