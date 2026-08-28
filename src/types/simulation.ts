export const SIMULATION_SPEEDS = [0, 1, 10, 100] as const;

export type SimulationSpeed = (typeof SIMULATION_SPEEDS)[number];
