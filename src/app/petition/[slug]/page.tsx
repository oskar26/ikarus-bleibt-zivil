import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PetitionSection } from "@/components/PetitionSection";
import { SiteShell } from "@/components/SiteShell";
import { getPetition } from "@/content";

/**
 * Vorlagen-Seite: Jede Petition aus `petitions` (src/content.ts) ist hier
 * automatisch unter /petition/<slug> erreichbar – ohne weiteren Code.
 */
export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const petition = getPetition(slug);
  if (!petition) return { title: "Petition nicht gefunden" };
  return {
    title: `Petition: ${petition.title.join(" ")}`,
    description: `${petition.addressee}. ${petition.intro}`,
  };
}

export default async function PetitionPage({ params }: Props) {
  const { slug } = await params;
  const petition = getPetition(slug);
  if (!petition) notFound();

  return (
    <SiteShell theme={petition.theme}>
      <PetitionSection slug={petition.slug} />
    </SiteShell>
  );
}
