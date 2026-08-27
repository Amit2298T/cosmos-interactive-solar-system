"use client";

import { useProgress } from "@react-three/drei";

interface CosmosLoaderProps {
  canvasReady: boolean;
  label?: string;
}

export function CosmosLoader({
  canvasReady,
  label = "Preparing celestial view",
}: CosmosLoaderProps) {
  const { active, progress } = useProgress();

  if (canvasReady && !active) {
    return null;
  }

  const displayedProgress = Math.round(progress);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 grid place-items-center bg-[#020306] text-white"
      role="status"
      aria-live="polite"
    >
      <div className="w-36 text-center">
        <p className="text-[0.6rem] font-semibold tracking-[0.28em] text-white/65">
          COSMOS
        </p>
        <div className="mt-4 h-px overflow-hidden bg-white/10">
          <div
            className="h-full bg-sky-200/70 transition-[width] duration-200 motion-reduce:transition-none"
            style={{ width: `${displayedProgress}%` }}
          />
        </div>
        <p className="mt-3 text-[0.55rem] uppercase tracking-[0.18em] text-white/40">
          {label} {displayedProgress}%
        </p>
      </div>
    </div>
  );
}
