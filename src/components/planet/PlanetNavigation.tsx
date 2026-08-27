import Link from "next/link";
import { PLANETS } from "@/data/planets";
import type { CelestialBody } from "@/types/celestial";

interface PlanetNavigationProps {
  body: CelestialBody | "sun";
}

export function PlanetNavigation({ body }: PlanetNavigationProps) {
  const isSun = body === "sun";
  const currentIndex = isSun
    ? -1
    : PLANETS.findIndex((item) => item.id === body.id);
  const previousPlanet = currentIndex > 0 ? PLANETS[currentIndex - 1] : null;
  const nextPlanet =
    currentIndex < PLANETS.length - 1 ? PLANETS[currentIndex + 1] : null;

  const previousHref = isSun
    ? "/#solar-system-journey"
    : previousPlanet
      ? `/planets/${previousPlanet.slug}`
      : "/star/sun";
  const previousLabel = isSun
    ? "Journey"
    : (previousPlanet?.name ?? "Sun");
  const nextHref = nextPlanet
    ? `/planets/${nextPlanet.slug}`
    : "/#solar-system-journey";
  const nextLabel = nextPlanet?.name ?? "Journey";

  return (
    <nav
      className="mt-14 grid grid-cols-2 border-y border-white/10"
      aria-label="Celestial body navigation"
    >
      <Link
        className="group py-6 pr-4 text-left transition-colors hover:text-sky-200 focus-visible:text-sky-200"
        href={previousHref}
      >
        <span className="block text-[0.55rem] font-medium uppercase tracking-[0.2em] text-slate-500">
          Previous
        </span>
        <span className="mt-2 block text-sm font-medium uppercase tracking-[0.12em]">
          ← {previousLabel}
        </span>
      </Link>
      <Link
        className="group border-l border-white/10 py-6 pl-4 text-right transition-colors hover:text-sky-200 focus-visible:text-sky-200"
        href={nextHref}
      >
        <span className="block text-[0.55rem] font-medium uppercase tracking-[0.2em] text-slate-500">
          Next
        </span>
        <span className="mt-2 block text-sm font-medium uppercase tracking-[0.12em]">
          {nextLabel} →
        </span>
      </Link>
    </nav>
  );
}
