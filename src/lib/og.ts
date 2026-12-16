import type { Metadata } from "next";

const SITE_NAME = "Ikarus bleibt zivil";

/** Social-Preview-Bilder liegen in public/og/ (Skript: scripts/generate-og.mjs). */
export function pageOg(title: string, description: string, imageFile: string, imageAlt: string): Metadata {
  return {
    openGraph: {
      type: "website",
      locale: "de_DE",
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: `/og/${imageFile}`, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/og/${imageFile}`],
    },
  };
}
