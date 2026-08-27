"use client";

import { useSearchParams } from "next/navigation";
import { SolarSystemOverview } from "@/components/solar-system/SolarSystemOverview";

export function OverviewEntry() {
  const searchParams = useSearchParams();

  if (searchParams.get("mode") !== "overview") {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#030407]">
      <SolarSystemOverview />
    </div>
  );
}
