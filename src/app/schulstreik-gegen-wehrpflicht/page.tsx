import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { SiteShell } from "@/components/SiteShell";
import { ArrowRightIcon, Burst, HalftoneEdge, MailIcon, Pill } from "@/components/ui";
import { channels, meeting, strike } from "@/content";
import { pageOg } from "@/lib/og";

export const metadata: Metadata = {
  title: "Schulstreik gegen Wehrpflicht",
  description:
    "Warum wir den Schulstreik gegen Wehrpflicht unterstützen, wie wir gemeinsam hingehen und was bei Fehlzeiten hilft.",
  ...pageOg(
    "Schulstreik gegen Wehrpflicht",
    "Warum wir den Schulstreik gegen Wehrpflicht unterstützen, wie wir gemeinsam hingehen und was bei Fehlzeiten hilft.",
    "schulstreik.png",
    "Schulstreik gegen Wehrpflicht – mit dem Megafon der Kampagne",
  ),
};

export const viewport: Viewport = {
  themeColor: "#db4a2b",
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

/** Dauerhaft erreichbare Informationsseite im originalen Schulstreik-Orange mit offiziellem Logo. */
export default function SchulstreikPage() {
  return (
    <SiteShell theme="orange">
      <section className="on-cream relative overflow-hidden">
        <div
          aria-hidden="true"
          className="blob blob-drift-a left-[-18%] top-[-13rem] h-[33rem] w-[45rem] max-w-[95vw] rotate-[-18deg]"
        />
        <div
          aria-hidden="true"
          className="blob blob-drift-b bottom-[-10rem] right-[-10%] h-[24rem] w-[36rem] max-w-[85vw] rotate-[20deg]"
        />
        <div className="page relative pb-14 pt-9 lg:pb-20 lg:pt-14">
          <div className="grid items-center gap-x-14 gap-y-14 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="chip hero-enter hero-enter-1">Kein eigener Streikaufruf</p>
              <div className="cluster mt-8">
                <h1 className="strike-page-title display text-brand">
                  <span className="hero-enter hero-enter-2">Schul</span>
                  <em className="hero-enter-side hero-delay-3">streik</em>
                  <span className="strike-page-title-small hero-enter hero-delay-4">gegen Wehrpflicht</span>
                </h1>
              </div>
              <p className="copy hero-enter hero-delay-4 mt-8 max-w-[39rem] text-[1.25rem] lg:text-[1.4rem]">
                Wir unterstützen den Schulstreik gegen Wehrpflicht. Organisiert wird er vom bundesweiten Bündnis.
                Wir mobilisieren am FWG, wenn ein Termin feststeht.
              </p>
              <div className="hero-enter hero-delay-5 mt-8 flex flex-wrap gap-3">
                <Pill href="#gut-zu-wissen" className="text-[1.1rem] sm:text-[1.32rem]">
                  Gut zu <em>wissen</em>
                </Pill>
                <Pill href={strike.campaignUrl} external className="text-[1.1rem] sm:text-[1.32rem]">
                  Aktuelle <em>Termine</em>
                </Pill>
              </div>
            </div>

            {/* Offizielles Logo des bundesweiten Bündnisses (ohne abgelaufenes Datum) */}
            <div className="min-w-0 lg:col-span-5">
              <a
                href={strike.campaignUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="official-logo-card group relative mx-auto block w-full max-w-[27rem] rounded-[2rem] p-6 sm:p-8"
                aria-label="Offizielles Logo: Schulstreik gegen Wehrpflicht – zur bundesweiten Kampagne"
              >
                <div aria-hidden="true" className="blob blob-drift-a official-logo-blob" />
                <Burst className="official-logo-burst burst-spin" />
                <div className="relative z-[1] flex flex-col items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/logos/schulstreik.png"
                    alt="Offizielles Logo: Schulstreik gegen Wehrpflicht"
                    width={683}
                    height={900}
                    className="h-auto w-full max-w-[21rem] drop-shadow-[0_10px_22px_rgb(106_30_15/0.14)] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
        <HalftoneEdge direction="down" className="-mb-px" />
      </section>

      <section className="on-brand relative overflow-hidden">
        <div className="page pb-20 pt-12 lg:pb-24 lg:pt-16">
          <div className="cluster" data-reveal="left">
            <h2 className="page-head display">
              <span style={{ fontSize: "max(6cqw,1.4rem)" }}>Wir sind</span>
              <em style={{ fontSize: "min(15cqw,12rem)", marginTop: "0.12em" }}>dabei</em>
            </h2>
          </div>
          <p className="copy-xl mt-9 max-w-[50rem]" data-reveal="up">
            Die Wehrpflicht greift in unsere Zukunft ein. Wir wollen selbst entscheiden, wie wir leben.
            Dafür gehen wir auf die Straße.
          </p>
          <ul className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-3">
            {SUPPORT.map((item, index) => (
              <li
                key={item.no}
                className="rule-draw border-t-[3px] border-cream/85 pt-5 transition-transform duration-300 hover:-translate-y-1"
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties}
              >
                <p aria-hidden="true" className="label text-[1.05rem] text-cream/85">{item.no}</p>
                <h3 className="display mt-3 text-[clamp(2rem,3vw,2.75rem)]">{item.title}</h3>
                <p className="copy-xl mt-4">{item.text}</p>
              </li>
            ))}
          </ul>

          <div id="gut-zu-wissen" className="mt-20 grid gap-x-14 gap-y-9 lg:mt-28 lg:grid-cols-12">
            <div className="lg:col-span-5" data-reveal="left">
              <p className="chip chip--solid">Vor der Teilnahme</p>
              <h2 className="display mt-5 text-[clamp(2.8rem,5.5vw,5rem)]">
                Gut zu <em>wissen</em>
              </h2>
              <p className="copy-xl mt-6">
                Der Streik ist keine Veranstaltung des FWG. Termine und Orte kommen vom Bündnis.
              </p>
              <Burst className="burst-spin mt-10 hidden w-32 opacity-70 lg:block" />
            </div>
            <div className="lg:col-span-7" data-reveal="right">
              <div className="card-paper group rounded-[1.75rem] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <h3 className="display text-[clamp(1.85rem,3.4vw,2.6rem)] text-brand">Fehlzeiten &amp; Eltern</h3>
                <p className="copy mt-4 text-[1.2rem]">
                  Wer während der Unterrichtszeit mitgeht, bekommt in der Regel Fehlzeiten. Sprich vorher mit deinen
                  Eltern.
                </p>
                <div className="mt-7 border-t-[3px] border-brand pt-6">
                  <h3 className="display text-[clamp(1.85rem,3.4vw,2.6rem)] text-brand">Du bist nicht allein.</h3>
                  <p className="copy mt-4 text-[1.2rem]">
                    Bei Druck wegen Fehlzeiten oder Attestpflicht: Schreib uns oder komm donnerstags in der{" "}
                    {meeting.lesson} in den {meeting.place}.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <a
                      href={channels.email.url}
                      className="group/mail label nav-link inline-flex items-center gap-2 text-[1.08rem] text-brand"
                    >
                      Schreib uns
                      <ArrowRightIcon className="transition-transform duration-200 group-hover/mail:translate-x-1.5" />
                    </a>
                    <a
                      href={channels.email.url}
                      className="inline-flex max-w-full items-center gap-2 rounded-full border-2 border-brand/25 bg-white px-3.5 py-1.5 text-[0.98rem] font-bold tracking-[-0.01em] text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand"
                    >
                      <MailIcon className="icon-tilt shrink-0 text-brand" />
                      <span className="break-all">{channels.email.address}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="on-cream relative overflow-hidden">
        <div className="page pb-16 pt-14 lg:pb-24 lg:pt-20">
          <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-6" data-reveal="left">
              <p className="label text-brand">Immer auf dem Laufenden</p>
              <h2 className="display mt-4 text-[clamp(3.2rem,8vw,7rem)] text-brand">
                Bleib <em className="text-brand-hot">dabei.</em>
              </h2>
              <p className="copy-xl mt-6 max-w-[34rem]">
                Termine, Aktionen und kurze Updates. Donnerstags sind wir im SV-Raum.
              </p>
            </div>

            <div className="lg:col-span-6" data-reveal="right">
              <ul className="border-t-[3px] border-brand">
                {UPDATE_LINKS.map((link) => (
                  <li key={link.label} className="strike-link-row border-b-[3px] border-brand">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative z-[1] flex items-center justify-between gap-6 px-2 py-5 transition-colors hover:text-brand-deep"
                    >
                      <span className="display text-[clamp(1.6rem,3.2vw,2.6rem)] text-brand transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-brand-deep">
                        {link.label}
                      </span>
                      <ArrowRightIcon className="w-7 shrink-0 text-brand transition-transform duration-200 group-hover:translate-x-2" />
                      <span className="sr-only"> (öffnet in neuem Tab)</span>
                    </a>
                  </li>
                ))}
                <li className="strike-link-row border-b-[3px] border-brand">
                  <a
                    href={channels.email.url}
                    className="group relative z-[1] flex items-center justify-between gap-4 px-2 py-5 transition-colors hover:text-brand-deep"
                  >
                    <span className="min-w-0 transition-transform duration-200 group-hover:translate-x-1.5">
                      <span className="label block text-[0.82rem] text-brand/80">{channels.email.label}</span>
                      <span className="mt-1 block break-all text-[clamp(1.25rem,2.4vw,1.9rem)] font-black tracking-[-0.03em] text-brand transition-colors group-hover:text-brand-deep">
                        {channels.email.address}
                      </span>
                    </span>
                    <MailIcon className="icon-tilt h-7 w-7 shrink-0 text-brand" />
                  </a>
                </li>
              </ul>

              <p className="copy mt-6 text-[1.15rem]">
                Donnerstags, {meeting.lesson}, {meeting.place}. Komm einfach vorbei.
              </p>
              <Pill href="/#mitmachen" className="mt-6 text-[1.1rem] sm:text-[1.28rem]">
                So machst du <em>mit</em>
              </Pill>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
