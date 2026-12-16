import Link from "next/link";
import { channels } from "../content";
import { Arrow, ArrowRightIcon, HalftoneEdge, Ikarus, MailIcon, Pill } from "./ui";

export function Hero() {
  return (
    <section className="on-cream relative overflow-hidden">
      <div
        aria-hidden="true"
        className="blob blob-drift-a left-[-16%] top-[-11rem] h-[34rem] w-[46rem] max-w-[95vw] rotate-[-18deg]"
      />
      <div
        aria-hidden="true"
        className="blob blob-drift-b bottom-[-8rem] right-[-12%] h-[25rem] w-[38rem] max-w-[85vw] rotate-[24deg]"
      />
      {/* Punktring im Halbton-Look hinter der blauen Ikarus-Figur (atmet sanft) */}
      <div
        aria-hidden="true"
        className="hero-halo right-[-2rem] top-[18%] hidden h-[26rem] w-[26rem] lg:block"
      />

      <div className="page relative pb-10 pt-6 lg:pb-12 lg:pt-8">
        <div className="hero-board">
          <div className="hero-art">
            <h1 className="hero-wordmark wordmark">
              <span className="hero-enter hero-enter-1">Ikarus </span>
              <span className="hero-enter hero-enter-2">bleibt </span>
              <span className="hero-enter hero-enter-3">zivil</span>
            </h1>

            <p className="hero-slogan">
              <span className="hs-1 hero-enter-side hero-delay-2">
                <span className="sm">Wir</span> <em className="fat">lernen</em>
              </span>{" "}
              <span className="hs-2 hero-enter-side hero-delay-3">
                <em>fliegen.</em>
              </span>{" "}
              <span className="hs-3 hero-enter-side hero-delay-4">
                <span className="sm fat">Nicht</span> <em>marschieren.</em>
              </span>
            </p>
          </div>

          {/* Nur die Figur – blau, ohne Karte und ohne Stempel, schwebt sanft */}
          <Ikarus label="Ikarus mit Megafon" className="hero-ikarus ikarus--float" />

          <div className="hero-foot hero-enter hero-delay-5">
            <div className="cta">
              <Arrow className="h-[3.1rem] w-auto -translate-y-2 sm:h-[3.6rem]" />
              <Pill href="#mitmachen" className="text-[1.6rem] sm:text-[1.95rem]">
                Mach <em>mit</em>!
              </Pill>
              <Arrow mirrored className="h-[3.1rem] w-auto -translate-y-2 max-[339px]:hidden sm:h-[3.6rem]" />
            </div>

            <div className="max-w-[39rem]">
              <p className="copy lg:text-[1.22rem]">
                Wir sind Schüler*innen des FWG. Gegen Wehrpflicht, für eine Schule ohne Bundeswehr.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href="/themen"
                  className="group label nav-link inline-flex items-center gap-2 text-[1.12rem] text-brand"
                >
                  Zu unseren Themen
                  <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1.5" />
                </Link>
                <a
                  href={channels.email.url}
                  className="group inline-flex max-w-full items-center gap-2 rounded-full border-2 border-brand/25 bg-[var(--color-paper-light)] px-3.5 py-1.5 text-[0.95rem] font-bold tracking-[-0.01em] text-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand hover:shadow-md"
                >
                  <MailIcon className="icon-tilt shrink-0 text-brand" />
                  <span className="break-all">{channels.email.address}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HalftoneEdge direction="down" className="-mb-px" />
    </section>
  );
}
