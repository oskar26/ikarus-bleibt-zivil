import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PetitionSection } from "@/components/PetitionSection";
import { SiteShell } from "@/components/SiteShell";
import { getPetition } from "@/content";
import { pageOg } from "@/lib/og";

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
  const title = `Petition: ${petition.title.join(" ")}`;
  const description = `${petition.addressee}. ${petition.intro}`;
  return {
    title,
    description,
    ...pageOg(title, description, `petition-${slug}.png`, petition.title.join(" ")),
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
