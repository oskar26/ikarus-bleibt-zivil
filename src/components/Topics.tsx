import Link from "next/link";
import type { CSSProperties } from "react";
import { furtherTopics, mainTopics, type Topic } from "../content";
import { ArrowRightIcon, HalftoneEdge, Pill } from "./ui";

/** Titel ohne Trennzeichen, z. B. für Chips. */
export const plainTitle = (topic: Topic) => topic.title.join(" ").replace(/\u00AD/g, "");

/**
 * Nummerierte Themen-Zeilen: nur Schrift und Farben – kein Megafon.
 * `detailed` zeigt zusätzlich die Forderungen (Themenseite).
 */
export function TopicRows({ items, detailed = false }: { items: Topic[]; detailed?: boolean }) {
  return (
    <ol>
      {items.map((topic, index) => (
        <li
          key={topic.slug}
          id={detailed ? topic.slug : undefined}
          className="topic-row group relative grid gap-x-10 gap-y-5 border-t-4 border-brand py-8 lg:grid-cols-12 lg:py-11"
          data-reveal="up"
          style={{ "--reveal-delay": `${Math.min(index * 70, 240)}ms` } as CSSProperties}
        >
          {detailed ? (
            <span aria-hidden="true" className="topic-no display lg:col-span-2">
              {topic.no}
            </span>
          ) : (
            /* Startseite: die Nummer als kleines Punkt-Detail – 01 wird zu einem Punkt */
            <span aria-hidden="true" className="topic-dots lg:col-span-2">
              {Array.from({ length: Number(topic.no) || index + 1 }, (_, dotIndex) => (
                <span key={dotIndex} />
              ))}
            </span>
          )}

          <div className={detailed ? "@container lg:col-span-5" : "@container lg:col-span-6"}>
            {topic.badge && <p className="chip chip--dashed mb-3 text-[0.82rem]">{topic.badge}</p>}
            <h3 className="topic-title display text-[min(11.6cqw,4.25rem)] text-brand">
              <span className="block">{topic.title[0]} </span>
              <em className="block text-brand-hot">{topic.title[1]}</em>
            </h3>
          </div>

          <div className={detailed ? "lg:col-span-5 lg:pt-1" : "lg:col-span-4 lg:pt-1"}>
            <p className="copy text-[1.2rem]">{topic.text}</p>
            {detailed && topic.more && (
              <p className="copy mt-3 text-[1.2rem]">{topic.more}</p>
            )}
            {detailed && topic.demands.length > 0 && (
              <>
                <p className="label mt-6 text-[0.92rem] text-brand">Was wir fordern</p>
                <ul className="ticks copy mt-3 font-bold">
                  {topic.demands.map((demand) => (
                    <li key={demand}>{demand}</li>
                  ))}
                </ul>
              </>
            )}
            {topic.link && (
              <Link
                href={topic.link.href}
                className="label nav-link mt-5 inline-flex items-center gap-2 text-[1.12rem] text-brand"
              >
                {topic.link.label}
                <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1.5" />
              </Link>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Startseite: unsere drei Hauptpunkte, der Rest steht auf der Themenseite. */
export function Topics() {
  return (
    <section id="themen" className="on-cream relative overflow-hidden">
      <HalftoneEdge direction="up" className="-mt-px" />

      <div className="page pb-14 pt-8 lg:pb-20 lg:pt-12">
        <div className="grid items-end gap-x-10 gap-y-6 lg:grid-cols-12">
          <div className="cluster lg:col-span-7" data-reveal="left">
            <h2 className="topics-head display text-brand">
              <span className="th-1">Unsere </span>
              <em className="th-2">Punkte</em>
            </h2>
          </div>
        </div>

        <div className="mt-12 lg:mt-16">
          <TopicRows items={mainTopics} />
        </div>

        <div
          className="grid items-center gap-x-10 gap-y-6 border-t-4 border-brand pt-8 lg:grid-cols-12 lg:pt-10"
          data-reveal="up"
        >
          <div className="lg:col-span-8">
            <p className="label text-[1.12rem] text-brand">Gehört für uns dazu</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {furtherTopics.map((topic) => (
                <li key={topic.slug}>
                  <Link href={`/themen#${topic.slug}`} className="chip">
                    {plainTitle(topic)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Pill href="/themen" className="text-[1.2rem] sm:text-[1.5rem]">
              Alle <em>Themen</em>
            </Pill>
          </div>
        </div>
      </div>

      <HalftoneEdge direction="down" className="-mb-px" />
    </section>
  );
}
