"use client";

import { useState } from "react";
import { SolarSystemOverviewUI } from "@/components/solar-system/SolarSystemOverviewUI";
import { SolarSystemScene } from "@/components/solar-system/SolarSystemScene";
import type { CelestialBody } from "@/types/celestial";

export function SolarSystemOverview() {
  const [selectedBody, setSelectedBody] = useState<CelestialBody | null>(null);

  return (
    <main className="relative min-h-svh overflow-hidden bg-[#030407]">
      <div
        className="absolute inset-0"
        aria-label="Interactive overview of the Sun and eight planets"
        role="group"
      >
        <SolarSystemScene
          mode="overview"
          selectedBodyId={selectedBody?.id ?? null}
          onSelectBody={setSelectedBody}
        />
      </div>
      <SolarSystemOverviewUI
        onSelectBody={setSelectedBody}
        selectedBody={selectedBody}
      />
    </main>
  );
}
