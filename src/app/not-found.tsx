import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center overflow-hidden bg-[#020306] px-6 text-white">
      <div className="relative max-w-xl text-center">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -z-0 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-200/10"
          aria-hidden="true"
        />
        <Link
          className="relative cursor-pointer text-[0.65rem] font-semibold tracking-[0.32em] text-sky-200/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
          href="/"
          aria-label="Go to COSMOS home"
        >
          COSMOS · 404
        </Link>
        <h1 className="relative mt-6 text-5xl font-light tracking-[-0.05em] sm:text-7xl">
          Lost in space.
        </h1>
        <p className="relative mx-auto mt-6 max-w-md text-sm leading-7 text-white/50">
          This celestial destination does not exist in the current solar
          system.
        </p>
        <Link
          href="/"
          className="relative mt-9 inline-flex min-h-11 items-center border-b border-sky-200/45 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:text-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
        >
          Return to COSMOS →
        </Link>
      </div>
    </main>
  );
}
