import type { PlanetViewMode } from "@/types/planetView";

interface PlanetViewModeControlProps {
  activeMode: PlanetViewMode;
  hasMoons: boolean;
  onModeChange: (mode: PlanetViewMode) => void;
}

const VIEW_MODES = ["surface", "moons", "structure"] as const;

const VIEW_MODE_LABELS: Record<PlanetViewMode, string> = {
  surface: "Surface",
  moons: "Moon System",
  structure: "Structure",
};

export function PlanetViewModeControl({
  activeMode,
  hasMoons,
  onModeChange,
}: PlanetViewModeControlProps) {
  return (
    <div
      className="grid grid-cols-3 border border-white/10 bg-[#030407]/80 backdrop-blur-sm"
      aria-label="Planet view mode"
      role="group"
    >
      {VIEW_MODES.map((mode) => {
        const disabled = mode === "moons" && !hasMoons;
        const active = activeMode === mode;

        return (
          <button
            className={`min-h-11 border-r border-white/10 px-2.5 text-[0.52rem] font-semibold uppercase tracking-[0.11em] transition-colors last:border-r-0 sm:px-3 sm:text-[0.56rem] ${
              active
                ? "bg-sky-300/12 text-sky-200"
                : "text-white/45 hover:bg-white/5 hover:text-white/75"
            } disabled:cursor-not-allowed disabled:text-white/20 disabled:hover:bg-transparent`}
            aria-label={disabled ? "Moon System — no natural moons" : undefined}
            aria-pressed={active}
            disabled={disabled}
            key={mode}
            onClick={() => onModeChange(mode)}
            type="button"
          >
            {disabled ? (
              "No Moons"
            ) : mode === "moons" ? (
              <>
                <span className="sm:hidden">Moons</span>
                <span className="hidden sm:inline">Moon System</span>
              </>
            ) : (
              VIEW_MODE_LABELS[mode]
            )}
          </button>
        );
      })}
    </div>
  );
}
