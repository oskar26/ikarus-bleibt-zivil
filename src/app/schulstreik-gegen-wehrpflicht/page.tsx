import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { Poster } from "@/components/Strike";
import { ArrowRightIcon, Burst, HalftoneEdge, Pill } from "@/components/ui";
import { channels, meeting, strike } from "@/content";

export const metadata: Metadata = {
  title: "Schulstreik gegen Wehrpflicht",
  description:
    "Warum wir den Schulstreik gegen Wehrpflicht unterstützen, wie wir gemeinsam hingehen und was bei Fehlzeiten hilft.",
};

const SUPPORT = [
  {
    no: "01",
    title: "Informieren",
    text: "Wir erklären am FWG, worum es beim Streik geht.",
  },
  {
    no: "02",
    title: "Zusammen hingehen",
    text: "Zu den Demos in Köln gehen wir gemeinsam.",
  },
  {
    no: "03",
    title: "Rücken stärken",
    text: "Bei Ärger oder Druck stehen wir an deiner Seite.",
  },
];

const UPDATE_LINKS = [
  { label: "Bundesweite Kampagne", href: strike.campaignUrl },
  { label: "Schulstreik Köln", href: strike.cologneUrl },
  { label: "WhatsApp-Kanal", href: channels.whatsapp.url },
];

/** Dauerhaft erreichbare Informationsseite – kein abgelaufener Streiktermin. */
export default function SchulstreikPage() {
  return (
    <SiteShell>
      <section className="on-cream relative overflow-hidden">
        <div aria-hidden="true" className="blob left-[-18%] top-[-13rem] h-[33rem] w-[45rem] max-w-[95vw] rotate-[-18deg]" />
        <div className="page relative pb-14 pt-9 lg:pb-20 lg:pt-14">
          <div className="grid items-center gap-x-14 gap-y-14 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="chip">Kein eigener Streikaufruf</p>
              <div className="cluster mt-8">
                <h1 className="strike-page-title display text-red">
                  <span>Schul</span>
                  <em>streik</em>
                  <span className="strike-page-title-small">gegen Wehrpflicht</span>
                </h1>
              </div>
              <p className="copy mt-8 max-w-[39rem] text-[1.25rem] lg:text-[1.4rem]">
                Wir unterstützen den Schulstreik gegen Wehrpflicht. Organisiert wird er vom bundesweiten Bündnis.
                Wir mobilisieren am FWG, wenn ein Termin feststeht.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Pill href="#gut-zu-wissen" className="text-[1.1rem] sm:text-[1.35rem]">
                  Gut zu <em>wissen</em>
                </Pill>
                <Pill href={strike.campaignUrl} external className="text-[1.1rem] sm:text-[1.35rem]">
                  Aktuelle <em>Termine</em>
                </Pill>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-5">
              <Poster />
            </div>
          </div>
        </div>
        <HalftoneEdge direction="down" className="-mb-px" />
      </section>

      <section className="on-red relative overflow-hidden">
        <div className="page pb-20 pt-12 lg:pb-24 lg:pt-16">
          <div className="cluster" data-reveal>
            <h2 className="page-head display">
              <span style={{ fontSize: "max(6cqw,1.4rem)" }}>Wir sind</span>
              <em style={{ fontSize: "min(15cqw,12rem)", marginTop: "0.12em" }}>dabei</em>
            </h2>
          </div>
          <p className="copy-xl mt-9 max-w-[50rem]" data-reveal>
            Die Wehrpflicht greift in unsere Zukunft ein. Wir wollen selbst entscheiden, wie wir leben.
            Dafür gehen wir auf die Straße.
          </p>
          <ul className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-3">
            {SUPPORT.map((item) => (
              <li key={item.no} className="border-t-[3px] border-cream pt-5" data-reveal>
                <p aria-hidden="true" className="label text-[1.05rem]">{item.no}</p>
                <h3 className="display mt-3 text-[clamp(2rem,3vw,2.75rem)]">{item.title}</h3>
                <p className="copy-xl mt-4">{item.text}</p>
              </li>
            ))}
          </ul>

          <div id="gut-zu-wissen" className="mt-20 grid gap-x-14 gap-y-9 lg:mt-28 lg:grid-cols-12">
            <div className="lg:col-span-5" data-reveal>
              <p className="chip chip--solid">Vor der Teilnahme</p>
              <h2 className="display mt-5 text-[clamp(2.8rem,5.5vw,5rem)]">
                Gut zu <em>wissen</em>
              </h2>
              <p className="copy-xl mt-6">
                Der Streik ist keine Veranstaltung des FWG. Termine und Orte kommen vom Bündnis.
              </p>
              <Burst className="mt-10 hidden w-32 rotate-12 opacity-70 lg:block" />
            </div>
            <div className="lg:col-span-7" data-reveal>
              <div className="rounded-[1.75rem] bg-cream p-6 text-ink sm:p-8">
                <h3 className="display text-[clamp(1.85rem,3.4vw,2.6rem)] text-red">Fehlzeiten &amp; Eltern</h3>
                <p className="copy mt-4 text-[1.2rem]">
                  Wer während der Unterrichtszeit mitgeht, bekommt in der Regel Fehlzeiten. Sprich vorher mit deinen
                  Eltern.
                </p>
                <div className="mt-7 border-t-[3px] border-red pt-6">
                  <h3 className="display text-[clamp(1.85rem,3.4vw,2.6rem)] text-red">Du bist nicht allein.</h3>
                  <p className="copy mt-4 text-[1.2rem]">
                    Bei Druck wegen Fehlzeiten oder Attestpflicht: Schreib uns oder komm donnerstags in der{" "}
                    {meeting.lesson} in den {meeting.place}.
                  </p>
                  <a href={channels.email.url} className="label nav-link mt-5 inline-flex items-center gap-2 text-[1.1rem] text-red">
                    Schreib uns <ArrowRightIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="on-cream relative overflow-hidden">
        <div className="page pb-16 pt-14 lg:pb-24 lg:pt-20">
          <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-6" data-reveal>
              <p className="label text-red">Immer auf dem Laufenden</p>
              <h2 className="display mt-4 text-[clamp(3.2rem,8vw,7rem)] text-red">
                Bleib <em className="text-red-hot">dabei.</em>
              </h2>
              <p className="copy-xl mt-6 max-w-[34rem]">
                Termine, Aktionen und kurze Updates. Donnerstags sind wir im SV-Raum.
              </p>
            </div>

            <div className="lg:col-span-6" data-reveal>
              <ul className="border-t-[3px] border-red">
                {UPDATE_LINKS.map((link) => (
                  <li key={link.label} className="border-b-[3px] border-red">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-6 py-5"
                    >
                      <span className="display text-[clamp(1.6rem,3.2vw,2.6rem)] text-red">{link.label}</span>
                      <ArrowRightIcon className="w-7 shrink-0 text-red transition-transform duration-200 group-hover:translate-x-1" />
                      <span className="sr-only"> (öffnet in neuem Tab)</span>
                    </a>
                  </li>
                ))}
              </ul>

              <p className="copy mt-6 text-[1.15rem]">
                Donnerstags, {meeting.lesson}, {meeting.place}. Komm einfach vorbei.
              </p>
              <Pill href="/#mitmachen" className="mt-6 text-[1.1rem] sm:text-[1.3rem]">
                So machst du <em>mit</em>
              </Pill>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
