"use client";

import { useState } from "react";
import { SolarSystemOverviewUI } from "@/components/solar-system/SolarSystemOverviewUI";
import { SolarSystemScene } from "@/components/solar-system/SolarSystemScene";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { CelestialBody } from "@/types/celestial";
import type { SimulationSpeed } from "@/types/simulation";

export function SolarSystemOverview() {
  const [selectedBody, setSelectedBody] = useState<CelestialBody | null>(null);
  const [simulationSpeed, setSimulationSpeed] = useState<SimulationSpeed>(1);
  const [resetViewRequest, setResetViewRequest] = useState(0);
  const reducedMotion = useReducedMotion();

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
          resetViewRequest={resetViewRequest}
          simulationSpeed={simulationSpeed}
        />
      </div>
      <SolarSystemOverviewUI
        onSelectBody={setSelectedBody}
        onResetView={() => setResetViewRequest((request) => request + 1)}
        onSimulationSpeedChange={setSimulationSpeed}
        reducedMotion={reducedMotion}
        selectedBody={selectedBody}
        simulationSpeed={simulationSpeed}
      />
    </main>
  );
}
