import type { CSSProperties } from "react";
import { channels } from "../content";
import { CopyEmailButton } from "./CopyEmailButton";
import { BroadcastIcon, ChatIcon, ExternalIcon, HalftoneEdge, MailIcon } from "./ui";

function ChannelCards() {
  const { whatsapp, signal, email } = channels;

  return (
    <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
      <div
        className="on-red group flex flex-col rounded-[1.75rem] p-6 shadow-[0_22px_44px_-22px_rgb(var(--shadow-deep-rgb)/0.65)] ring-1 ring-cream/20 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_52px_-20px_rgb(var(--shadow-deep-rgb)/0.72)] sm:p-8"
        data-reveal="left"
      >
        <div className="flex flex-wrap items-center gap-3">
          <BroadcastIcon className="icon-ping h-[1.75rem] w-[1.75rem] text-cream/90" />
          <h3 className="display text-[clamp(2.1rem,3.8vw,3.1rem)]">{whatsapp.label}</h3>
          <span className="chip chip--solid">{whatsapp.role}</span>
        </div>
        <p className="copy-xl mt-4 max-w-[30rem]">{whatsapp.description}</p>
        <div className="mt-auto pt-7">
          <a
            href={whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="pill pill--cream text-[1.1rem] sm:text-[1.28rem]"
          >
            <span>Kanal abonnieren</span>
            <ExternalIcon />
            <span className="sr-only"> (öffnet in neuem Tab)</span>
          </a>
        </div>
      </div>

      <div
        className="card-paper group flex flex-col rounded-[1.75rem] border-[3px] border-dashed border-red p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-8"
        data-reveal="right"
        style={{ "--reveal-delay": "90ms" } as CSSProperties}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ChatIcon className="icon-tilt h-[1.7rem] w-[1.7rem] text-red" />
          <h3 className="display text-[clamp(2.1rem,3.8vw,3.1rem)] text-red">{signal.label}</h3>
          <span className="chip">{signal.role}</span>
        </div>
        <p className="copy mt-4 max-w-[30rem] text-[1.2rem]">{signal.description}</p>
        <p className="mt-auto pt-7">
          {signal.url ? (
            <a
              href={signal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pill text-[1.1rem] sm:text-[1.28rem]"
            >
              <span>In die {signal.label} beitreten</span>
              <ExternalIcon />
              <span className="sr-only"> (öffnet in neuem Tab)</span>
            </a>
          ) : (
            <span className="chip chip--dashed">Link folgt</span>
          )}
        </p>
      </div>

      {/* Gut sichtbare E-Mail-Kontaktkarte */}
      <div
        className="card-paper group rounded-[1.75rem] border-[3px] border-red p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 lg:col-span-2"
        data-reveal="pop"
        style={{ "--reveal-delay": "150ms" } as CSSProperties}
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <p className="label inline-flex items-center gap-2 text-[0.95rem] text-red">
              <MailIcon className="icon-tilt h-[1.15em] w-[1.15em]" />
              <span>{email.label}</span>
            </p>
            <a
              href={email.url}
              className="mt-2 block break-all text-[clamp(1.4rem,3.4vw,2.6rem)] font-black leading-[1.06] tracking-[-0.04em] text-ink underline decoration-red decoration-[0.09em] underline-offset-[0.14em] transition-all duration-200 hover:translate-x-0.5 hover:text-red"
            >
              {email.address}
            </a>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a href={email.url} className="pill text-[1rem] sm:text-[1.15rem]">
              <MailIcon className="h-[1em] w-[1em]" />
              <span>{email.label}</span>
            </a>
            <CopyEmailButton email={email.address} variant="on-cream" />
          </div>
        </div>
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
          <div className="cluster lg:col-span-7" data-reveal="left">
            <h2 className="join-head display text-red">
              <span className="jh-1">Mach </span>
              <em className="jh-2">mit!</em>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-5" data-reveal="right" style={{ "--reveal-delay": "120ms" } as CSSProperties}>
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
