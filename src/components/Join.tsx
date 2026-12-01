import type { CSSProperties } from "react";
import { channels } from "../content";
import { ExternalIcon, HalftoneEdge } from "./ui";

function ChannelCards() {
  const { whatsapp, signal } = channels;

  return (
    <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2">
      <div className="on-red rounded-[1.75rem] p-6 sm:p-8" data-reveal>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="display text-[clamp(2.2rem,4vw,3.2rem)]">{whatsapp.label}</h3>
          <span className="chip chip--solid">{whatsapp.role}</span>
        </div>
        <p className="copy-xl mt-4 max-w-[30rem]">{whatsapp.description}</p>
        <a
          href={whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="pill mt-6 text-[1.15rem] sm:text-[1.35rem]"
        >
          Kanal abonnieren
          <ExternalIcon />
          <span className="sr-only"> (öffnet in neuem Tab)</span>
        </a>
      </div>

      <div className="rounded-[1.75rem] border-[3px] border-dashed border-red p-6 sm:p-8" data-reveal>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="display text-[clamp(2.2rem,4vw,3.2rem)] text-red">{signal.label}</h3>
          <span className="chip">{signal.role}</span>
        </div>
        <p className="copy text-[1.2rem] mt-4 max-w-[30rem]">{signal.description}</p>
        <p className="mt-6">
          {signal.url ? (
            <a
              href={signal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pill text-[1.15rem] sm:text-[1.35rem]"
            >
              In die {signal.label} beitreten
              <ExternalIcon />
              <span className="sr-only"> (öffnet in neuem Tab)</span>
            </a>
          ) : (
            <span className="chip chip--dashed">Link folgt</span>
          )}
        </p>
      </div>
    </div>
  );
}

export function Join() {
  return (
    <section id="mitmachen" className="on-cream relative overflow-hidden">
      <HalftoneEdge direction="up" className="-mt-px" />

      <div className="page pb-14 pt-10 lg:pb-20 lg:pt-14">
        <div className="grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
          <div className="cluster lg:col-span-7" data-reveal>
            <h2 className="join-head display text-red">
              <span className="jh-1">Mach </span>
              <em className="jh-2">mit!</em>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-5" data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
            <p className="copy text-[1.25rem] lg:text-[1.4rem]">
              Du musst nichts vorbereiten. Komm einfach vorbei.
            </p>
          </div>
        </div>

        <ChannelCards />
      </div>

      <HalftoneEdge direction="down" className="-mb-px" />
    </section>
  );
}
