import type { CSSProperties, ReactNode } from "react";
import { allies } from "../content";
import { ExternalIcon, Pill } from "./ui";

/**
 * Organisationen und Kampagnen, hinter denen wir stehen.
 * `children` hängt weitere Blöcke auf farbiger Fläche an (auf der Startseite: unser Wochentermin).
 */
export function Support({ children }: { children?: ReactNode }) {
  return (
    <section id="unterstuetzen" className="on-brand relative overflow-hidden">
      <div className="page pb-20 pt-12 lg:pb-28 lg:pt-14">
        <div className="cluster" data-reveal="left">
          <h2 className="page-head display">
            <span style={{ fontSize: "max(6.2cqw, 1.45rem)", marginLeft: "0.4cqw" }}>Wir </span>
            <em className="mt-[0.08em]" style={{ fontSize: "min(11.2cqw, 11.5rem)" }}>
              unterstützen
            </em>
          </h2>
        </div>

        <ul className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
          {allies.map((ally, index) => (
            <li
              key={ally.name}
              className="card-paper ally-card group flex flex-col rounded-[1.75rem] p-6 sm:p-7"
              data-reveal="pop"
              style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties}
            >
              <div className="flex h-[8.5rem] items-center justify-center rounded-2xl bg-white/95 px-5 py-4 ring-1 ring-ink/10 transition-all duration-300 group-hover:ring-brand/30">
                <span
                  aria-hidden="true"
                  className="ally-logo transition-transform duration-300 ease-out group-hover:scale-[1.07]"
                  style={{ backgroundImage: `url(${ally.logo})` }}
                />
              </div>
              <h3 className="display mt-6 text-[clamp(1.7rem,2.4vw,2.15rem)] leading-[0.94] text-brand transition-transform duration-200 group-hover:translate-x-0.5">
                {ally.name}
              </h3>
              <p className="copy mt-3.5 text-[1.12rem]">{ally.text}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
                <Pill href={ally.detailHref ?? ally.links[0].href} external={!ally.detailHref} className="text-[1.02rem]">
                  {ally.detailHref ? "Mehr dazu" : ally.links[0].label}
                </Pill>
                {ally.detailHref && (
                  <a
                    href={ally.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/ext label nav-link inline-flex items-center gap-1.5 text-[1rem] text-brand"
                  >
                    {ally.links[0].label}
                    <ExternalIcon className="transition-transform duration-200 group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5" />
                    <span className="sr-only"> (öffnet in neuem Tab)</span>
                  </a>
                )}
                {ally.links.slice(1).map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/ext label nav-link inline-flex items-center gap-1.5 text-[1rem] text-brand"
                  >
                    {link.label}
                    <ExternalIcon className="transition-transform duration-200 group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5" />
                    <span className="sr-only"> (öffnet in neuem Tab)</span>
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>

        {children}
      </div>
    </section>
  );
}
