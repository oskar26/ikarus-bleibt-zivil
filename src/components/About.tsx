import type { CSSProperties } from "react";

/** Klartext: Wer wir sind – eigenständig, aber ohne unnötige Angriffsfläche. */
const POINTS: { title: [string, string]; text: string }[] = [
  {
    title: ["Von", "uns"],
    text: "Selbst organisiert, freiwillig, offen für alle am FWG.",
  },
  {
    title: ["Selbst", "bestimmt"],
    text: "Wir sind keine Schulveranstaltung. Für unsere Inhalte ist die Schule nicht verantwortlich.",
  },
  {
    title: ["Nicht die", "SV"],
    text: "Wir sind keine Schülervertretung. Der SV-Raum ist nur unser Treffpunkt.",
  },
];

export function About() {
  return (
    <section id="wir" className="on-brand relative overflow-hidden">
      <div className="page pb-20 pt-12 lg:pb-24 lg:pt-14">
        <div className="cluster" data-reveal="left">
          <h2 className="about-head display">
            <span className="ah-1">Wir sind </span>
            <em className="ah-2">Schüler*innen. </em>
            <span className="ah-3">Nicht die </span>
            <span className="ah-4">Schule.</span>
          </h2>
        </div>

        <p className="copy-xl mt-10 max-w-[48rem] lg:mt-14" data-reveal="up" style={{ "--reveal-delay": "90ms" } as CSSProperties}>
          Wir organisieren uns selbst, bestimmen unsere Themen und lassen niemanden mit Ärger allein.
        </p>

        <ul className="mt-12 grid gap-x-10 gap-y-10 lg:mt-16 lg:grid-cols-3">
          {POINTS.map((point, index) => (
            <li
              key={point.title.join(" ")}
              className="rule-draw @container border-t-[3px] border-cream/85 pt-5 transition-transform duration-300 hover:-translate-y-1"
              data-reveal="up"
              style={{ "--reveal-delay": `${140 + index * 100}ms` } as CSSProperties}
            >
              <h3 className="display text-[min(13cqw,2.6rem)]">
                <span className="block">{point.title[0]} </span>
                <em className="block">{point.title[1]}</em>
              </h3>
              <p className="copy-xl mt-4 max-w-[34rem]">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
