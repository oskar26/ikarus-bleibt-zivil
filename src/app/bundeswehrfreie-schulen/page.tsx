import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { BwExamples } from "@/components/BwExamples";
import { PageHero } from "@/components/PageHero";
import { PetitionSection } from "@/components/PetitionSection";
import { SiteShell } from "@/components/SiteShell";
import { Arrow, ArrowRightIcon, ExternalIcon, HalftoneEdge, Pill } from "@/components/ui";
import { bwPoints, bwReasons, bwSources, bwSteps, petitions, showBwExamples } from "@/content";
import { pageOg } from "@/lib/og";

export const metadata: Metadata = {
  title: "Bundeswehrfreie Schulen",
  description:
    "Unser Langzeitziel: eine bundeswehrfreie Schule. Keine Jugendoffiziere, keine Werbung, keine Kooperationen. Mit Petition.",
  ...pageOg(
    "Bundeswehrfreie Schulen",
    "Unser Langzeitziel: eine bundeswehrfreie Schule. Keine Jugendoffiziere, keine Werbung, keine Kooperationen. Mit Petition.",
    "bundeswehrfreie-schulen.png",
    "Schule bleibt zivil – Bundeswehrfreie Schulen",
  ),
};

export const viewport: Viewport = {
  themeColor: "#2f4b2c",
};

/** Der Unterschriftenstand kommt live aus der Datenbank. */
export const dynamic = "force-dynamic";

const PETITION_SLUG = petitions[0].slug;

export default function BundeswehrfreieSchulenPage() {
  return (
    <SiteShell theme="green">
      <PageHero
        kicker="Unser Langzeitziel"
        lines={[
          { text: "Schule ohne", size: "max(9.5cqw, 1.8rem)" },
          { text: "Bundeswehr", size: "min(13cqw, 9rem)", italic: true },
        ]}
        aside={
          <a href="#petition" className="signpost" aria-label="Unser Ziel: null Uniformen im Unterricht. Zur Petition.">
            <span className="teaser-card teaser-card--camo" aria-hidden="true">
              <span className="teaser-chip">Langzeitziel</span>
              <span className="signpost-zero display">0</span>
              <span className="signpost-text">
                <b>Uniformen</b>
                <span>im Unterricht</span>
              </span>
              <span className="teaser-bar">
                <span>Zur Petition</span>
                <ArrowRightIcon />
              </span>
            </span>
          </a>
        }
      >
        <p className="copy text-[1.25rem] lg:text-[1.4rem]">
          Keine Jugendoffiziere, keine Werbung, keine Kooperationen. Dafür braucht es einen Beschluss der
          Schulkonferenz. Wir wollen politische Bildung ohne Uniform.
        </p>
        <div className="cta mt-8">
          <Arrow className="h-[2.9rem] w-auto -translate-y-2 max-[379px]:hidden sm:h-[3.4rem]" />
          <Pill href="#petition" className="text-[1.05rem] sm:text-[1.65rem]">
            Petition <em>unterschreiben</em>
          </Pill>
        </div>
      </PageHero>

      {/* Worum es geht + Zahlen */}
      <section className="on-brand camo relative overflow-hidden">
        <div className="page pb-20 pt-12 lg:pb-24 lg:pt-14">
          <div className="cluster" data-reveal="left">
            <h2 className="page-head display">
              <span style={{ fontSize: "max(7cqw, 1.5rem)", marginLeft: "0.6cqw" }}>Schule bleibt </span>
              <em style={{ fontSize: "min(24cqw, 17rem)", marginTop: "0.04em" }}>zivil</em>
            </h2>
          </div>

          <p className="copy-xl mt-10 max-w-[48rem] lg:mt-14" data-reveal="up">
            Bundeswehrfrei heißt: keine Bundeswehr an unserer Schule. Weder im Unterricht noch bei der
            Berufsorientierung. Drei Regeln reichen dafür.
          </p>

          <ul className="mt-12 grid gap-x-10 gap-y-10 lg:mt-16 lg:grid-cols-3">
            {bwPoints.map((point, index) => (
              <li
                key={point.title.join(" ")}
                className="rule-draw @container border-t-[3px] border-cream/85 pt-5 transition-transform duration-300 hover:-translate-y-1"
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
              >
                <h3 className="display text-[min(9cqw,2.6rem)]">
                  <span className="block">{point.title[0]} </span>
                  <em className="block">{point.title[1]}</em>
                </h3>
                <p className="copy-xl mt-4 max-w-[34rem]">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gründe, Weg, Quellen */}
      <section className="on-cream relative overflow-hidden">
        <HalftoneEdge direction="up" className="-mt-px" />

        <div className="page pb-14 pt-8 lg:pb-20 lg:pt-12">
          <div className="grid items-end gap-x-10 gap-y-6 lg:grid-cols-12">
            <div className="cluster lg:col-span-7" data-reveal="left">
              <h2 className="topics-head display text-brand">
                <span className="th-1">Sechs </span>
                <em style={{ fontSize: "19.5cqw", marginTop: "0.24em" }}>Gründe</em>
              </h2>
            </div>
            <p className="copy text-[1.25rem] lg:col-span-5 lg:pb-3 lg:text-[1.4rem]" data-reveal="right">
              Jugendoffiziere kommen als Gäste in den Unterricht und werben für den Dienst. An unserer Schule
              wollen wir das nicht.
            </p>
          </div>

          <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {bwReasons.map((reason, index) => (
              <li
                key={reason.title}
                className="group border-t-4 border-brand pt-5 transition-transform duration-300 hover:-translate-y-1"
                data-reveal="up"
                style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}
              >
                <h3 className="display flex items-baseline gap-[0.35em] text-[clamp(1.55rem,2.3vw,2rem)] leading-[0.98] text-brand">
                  <span
                    aria-hidden="true"
                    className="topic-no !text-[1em] transition-transform duration-200 group-hover:scale-110"
                    style={{ WebkitTextStrokeWidth: "1.5px" }}
                  >
                    {index + 1}
                  </span>
                  <span>{reason.title}</span>
                </h3>
                <p className="copy mt-4 text-[1.18rem]">{reason.text}</p>
              </li>
            ))}
          </ol>

          {/* Zeitleiste */}
          <div className="mt-20 lg:mt-28">
            <div className="grid items-end gap-x-10 gap-y-6 lg:grid-cols-12" data-reveal="left">
              <div className="lg:col-span-7">
                <p className="label text-brand">Zeitleiste</p>
                <h2 className="display mt-3 text-[clamp(2rem,8vw,5rem)] text-brand">
                  Der <em className="text-brand-hot">Weg</em>
                </h2>
              </div>
              <p className="copy text-[1.25rem] lg:col-span-5 lg:pb-2 lg:text-[1.4rem]">
                Von der ersten Frage bis zum Beschluss der Schulkonferenz.
              </p>
            </div>

            <div className="relative mt-12">
              <div aria-hidden="true" className="absolute left-0 top-0 hidden h-[3px] w-3/4 bg-brand lg:block" />
              <ol className="grid gap-x-10 gap-y-10 lg:grid-cols-4">
                {bwSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className="group relative border-l-[3px] border-brand pl-12 lg:border-l-0 lg:pl-0 lg:pt-12"
                    data-reveal="pop"
                    style={{ "--reveal-delay": `${index * 95}ms` } as CSSProperties}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[1.15rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-brand text-[0.95rem] font-bold text-cream shadow-[0_0.35rem_0.8rem_-0.3rem_rgb(var(--shadow-rgb)/0.6)] ring-4 ring-cream transition-transform duration-300 group-hover:scale-115 lg:-top-[1.1rem] lg:left-0"
                    >
                      {index + 1}
                    </span>
                    <h3 className="display text-[clamp(1.7rem,2.7vw,2.3rem)] text-brand transition-transform duration-200 group-hover:translate-x-0.5">
                      {step.title}
                    </h3>
                    <p className="copy mt-3 text-[1.15rem]">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Gute Beispiele – vorerst versteckt (siehe showBwExamples in content.ts) */}
          {showBwExamples && (
            <div className="mt-20 lg:mt-28">
              <div className="grid items-end gap-x-10 gap-y-6 lg:grid-cols-12" data-reveal="left">
                <div className="lg:col-span-7">
                  <p className="label text-brand">Vorgemacht</p>
                  <h2 className="display mt-3 text-[clamp(2rem,8vw,5rem)] text-brand">
                    Gute <em className="text-brand-hot">Beispiele</em>
                  </h2>
                </div>
                <p className="copy text-[1.25rem] lg:col-span-5 lg:pb-2 lg:text-[1.4rem]">
                  Schulen und Städte haben es vorgemacht. Klick auf einen Ort.
                </p>
              </div>

              <BwExamples />
            </div>
          )}

          {/* Quellen */}
          <details id="quellen" className="group mt-20 border-t-4 border-brand pt-8 lg:mt-24">
            <summary className="label flex cursor-pointer list-none items-center gap-3 text-[1.12rem] text-brand transition-colors hover:text-brand-deep [&::-webkit-details-marker]:hidden">
              Quellen &amp; zum Weiterlesen
              <ArrowRightIcon className="transition-transform duration-200 group-open:rotate-90" />
            </summary>
            <ol className="card-paper copy mt-5 grid gap-x-10 gap-y-3 rounded-[1.5rem] p-6 sm:p-7 lg:grid-cols-2">
              {bwSources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="nav-link">
                    {source.label} <ExternalIcon className="inline-block align-baseline" />
                    <span className="sr-only"> (öffnet in neuem Tab)</span>
                  </a>
                </li>
              ))}
            </ol>
          </details>
        </div>

        <HalftoneEdge direction="down" className="-mb-px" />
      </section>

      <PetitionSection slug={PETITION_SLUG} />
    </SiteShell>
  );
}
