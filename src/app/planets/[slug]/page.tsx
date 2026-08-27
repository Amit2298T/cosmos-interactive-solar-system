import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PlanetDetailPage } from "@/components/planet/PlanetDetailPage";
import { getPlanetBySlug, PLANETS } from "@/data/planets";

interface PlanetPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PLANETS.map((planet) => ({ slug: planet.slug }));
}

export async function generateMetadata({
  params,
}: PlanetPageProps): Promise<Metadata> {
  const { slug } = await params;
  const planet = getPlanetBySlug(slug);

  if (!planet) {
    return {
      title: "Planet Not Found — COSMOS",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${planet.name} — COSMOS`,
    description: `Explore ${planet.name} in the COSMOS interactive Solar System.`,
    openGraph: {
      title: `${planet.name} — COSMOS`,
      description: `Explore ${planet.name} in the COSMOS interactive Solar System.`,
      siteName: "COSMOS",
      type: "website",
    },
  };
}

export default async function PlanetPage({ params }: PlanetPageProps) {
  const { slug } = await params;
  const planet = getPlanetBySlug(slug);

  if (!planet) {
    notFound();
  }

  return <PlanetDetailPage planet={planet} />;
}
