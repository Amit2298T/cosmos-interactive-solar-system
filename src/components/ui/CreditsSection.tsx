import { ASSET_CREDITS } from "@/data/credits";

export function CreditsSection() {
  return (
    <section
      id="about"
      className="border-t border-white/8 bg-[#020306] px-6 py-20 text-white sm:px-10 lg:px-16"
      aria-labelledby="credits-title"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-[0.62rem] font-semibold tracking-[0.28em] text-sky-200/65">
            ABOUT COSMOS
          </p>
          <h2
            id="credits-title"
            className="mt-4 max-w-md text-3xl font-light tracking-[-0.03em] sm:text-4xl"
          >
            A visual journey grounded in planetary science.
          </h2>
        </div>

        <div>
          <p className="max-w-2xl text-sm leading-7 text-white/55">
            Scientific values and visual source material are kept separate from
            the experience&apos;s deliberately non-literal 3D scale. Source
            organizations used for the current visual prototype are listed
            below.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {ASSET_CREDITS.map((credit) => (
              <li key={credit.id} className="border-t border-white/10 pt-4">
                <p className="text-xs font-semibold tracking-[0.16em] text-white/80">
                  {credit.organization}
                </p>
                <p className="mt-2 text-xs leading-5 text-white/45">
                  {credit.project} · {credit.intendedUse.join(", ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
