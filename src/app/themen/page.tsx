import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { PageHero } from "@/components/PageHero";
import { SiteShell } from "@/components/SiteShell";
import { TopicRows } from "@/components/Topics";
import { HalftoneEdge, Pill } from "@/components/ui";
import { furtherTopics, mainTopics } from "@/content";
import { pageOg } from "@/lib/og";

export const metadata: Metadata = {
  title: "Themen",
  description:
    "Gegen Wehrpflicht und Militarisierung, für bundeswehrfreie Schulen. Dazu Soziales, Antirassismus, Feminismus und Demokratie.",
  ...pageOg(
    "Themen",
    "Gegen Wehrpflicht und Militarisierung, für bundeswehrfreie Schulen. Dazu Soziales, Antirassismus, Feminismus und Demokratie.",
    "themen.png",
    "Unsere Themen – mit Punkten geordnet",
  ),
};

export default function ThemenPage() {
  return (
    <SiteShell>
      <PageHero
        kicker={`${mainTopics.length} Hauptpunkte · ${furtherTopics.length} weitere Themen`}
        lines={[
          { text: "Unsere", size: "max(8cqw, 1.6rem)" },
          { text: "Themen", size: "min(19cqw, 15rem)", italic: true },
        ]}
        edge={false}
      >
        <p className="copy text-[1.25rem] lg:text-[1.4rem]">
          Wer aufrüstet, spart an anderer Stelle. Deshalb gehören diese Themen zusammen.
        </p>
      </PageHero>

      {/* Hauptpunkte: ausführlich, mit Forderungen */}
      <section className="on-cream relative overflow-hidden">
        <div className="page pb-14 lg:pb-20">
          <h2 className="label text-[1.12rem] text-brand" data-reveal="left">
            Hauptpunkte
          </h2>
          <div className="mt-5">
            <TopicRows items={mainTopics} detailed />
          </div>
        </div>
        <HalftoneEdge direction="down" className="-mb-px" />
      </section>

      {/* Weitere Themen */}
      <section className="on-brand relative overflow-hidden">
        <div className="page pb-20 pt-12 lg:pb-24 lg:pt-14">
          <div className="cluster" data-reveal="left">
            <h2 className="page-head display">
              <span style={{ fontSize: "max(6cqw, 1.4rem)", marginLeft: "0.6cqw" }}>Das gehört </span>
              <em style={{ fontSize: "min(14cqw, 14rem)", marginTop: "0.05em" }}>zusammen</em>
            </h2>
          </div>

          <ul className="mt-12 grid gap-x-12 gap-y-12 lg:mt-16 lg:grid-cols-2">
            {furtherTopics.map((topic, index) => (
              <li
                key={topic.slug}
                id={topic.slug}
                className="rule-draw @container border-t-[3px] border-cream/85 pt-5 transition-transform duration-300 hover:-translate-y-1"
                data-reveal="up"
                style={{ "--reveal-delay": `${(index % 2) * 90}ms` } as CSSProperties}
              >
                <p aria-hidden="true" className="label text-[1.08rem] text-cream/85">
                  {topic.no}
                </p>
                <h3 className="display mt-3 break-words text-[min(9.6cqw,3.4rem)]">
                  <span className="block">{topic.title[0]} </span>
                  <em className="mt-[0.14em] block">{topic.title[1]}</em>
                </h3>
                <p className="copy-xl mt-5 max-w-[38rem]">{topic.text}</p>
              </li>
            ))}

            <li
              className="card-paper rounded-[1.75rem] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:rotate-[-0.5deg] sm:p-8"
              data-reveal="pop"
            >
              <p className="chip chip--dashed">Langzeitziel</p>
              <div className="@container mt-4">
                <h3 className="display text-[min(9cqw,3.2rem)] text-brand">
                  Bundeswehrfreie <em className="text-brand-hot">Schule</em>
                </h3>
              </div>
              <p className="copy mt-4 text-[1.2rem]">
                Unsere Schule ohne Bundeswehr: Hintergründe, Argumente und eine Petition.
              </p>
              <div className="mt-6">
                <Pill href="/bundeswehrfreie-schulen" className="text-[1.12rem] sm:text-[1.3rem]">
                  Zur <em>Kampagne</em>
                </Pill>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
