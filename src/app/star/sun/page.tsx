import type { Metadata } from "next";
import { SunDetailPage } from "@/components/planet/SunDetailPage";
import { SUN } from "@/data/sun";

export const metadata: Metadata = {
  title: "Sun — COSMOS",
  description: "Explore the Sun at the heart of the COSMOS Solar System.",
  openGraph: {
    title: "Sun — COSMOS",
    description: "Explore the Sun at the heart of the COSMOS Solar System.",
    siteName: "COSMOS",
    type: "website",
  },
};

export default function SunPage() {
  return <SunDetailPage sun={SUN} />;
}
