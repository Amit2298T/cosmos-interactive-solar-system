export interface AssetCredit {
  id: string;
  organization: string;
  project: string;
  intendedUse: readonly string[];
  note: string;
}

export const ASSET_CREDITS: readonly AssetCredit[] = [
  {
    id: "nasa-earth-blue-marble",
    organization: "NASA Earth Observatory",
    project: "Blue Marble",
    intendedUse: ["Earth day surface", "Earth reference imagery"],
    note: "Verify the specific selected asset and its usage guidance before release.",
  },
  {
    id: "nasa-sdo-sun",
    organization: "NASA / Solar Dynamics Observatory",
    project: "Solar Dynamics Observatory",
    intendedUse: ["Sun surface", "Solar reference imagery"],
    note: "Verify the specific selected asset and its usage guidance before release.",
  },
] as const;
