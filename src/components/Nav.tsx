"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { channels } from "../content";
import { MailIcon, Wordmark } from "./ui";

const LINKS = [
  { href: "/themen", label: "Themen" },
  { href: "/bundeswehrfreie-schulen", label: "Bundeswehrfreie Schulen" },
];

/** Im Hamburger-Menü ist Platz für mehr Unterseiten als in der Desktop-Leiste. */
const MENU_LINKS = [
  { href: "/themen", label: "Themen" },
  { href: "/schulstreik-gegen-wehrpflicht", label: "Schulstreik gegen Wehrpflicht" },
  { href: "/bundeswehrfreie-schulen", label: "Bundeswehrfreie Schulen" },
];

export function Nav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (href === pathname ? ("page" as const) : undefined);

  return (
    <header className="pointer-events-none sticky top-0 z-50">
      <div className="page">
        <nav
          aria-label="Hauptnavigation"
          data-scrolled={scrolled ? "true" : undefined}
          className="on-brand nav-bar pointer-events-auto rounded-b-[1.25rem] px-4 sm:px-6"
        >
          <div className="nav-inner flex min-h-[4rem] items-center justify-between gap-6">
            <Link
              href="/"
              aria-label="Ikarus bleibt zivil – zur Startseite"
              aria-current={current("/")}
              className="shrink-0 py-2 transition-transform duration-200 hover:scale-[1.03]"
              onClick={() => setOpenPath(null)}
            >
              <Wordmark className="text-[1rem]" />
            </Link>

            <ul className="hidden items-center gap-x-7 lg:flex xl:gap-x-9">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-current={current(link.href)} className="label nav-link text-[1.08rem]">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#kontakt" className="nav-cta group" onClick={() => setOpenPath(null)}>
                  <MailIcon className="icon-tilt h-[1em] w-[1em]" />
                  <span>Kontakt</span>
                </Link>
              </li>
            </ul>

            <button
              type="button"
              className="label -mr-1 flex cursor-pointer items-center gap-2.5 px-1 py-2 text-[1.12rem] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpenPath((value) => (value === pathname ? null : pathname))}
            >
              <span className="nav-link">{open ? "Schließen" : "Menü"}</span>
              <svg
                viewBox="0 0 24 24"
                width="1.15em"
                height="1.15em"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                aria-hidden="true"
                className={`transition-transform duration-200 ${open ? "rotate-90" : ""}`}
              >
                {open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
              </svg>
            </button>
          </div>

          <div
            id="mobile-menu"
            hidden={!open}
            className="mobile-menu-panel border-t border-cream/30 pb-4 pt-2 lg:hidden"
          >
            <ul>
              {[{ href: "/", label: "Start" }, ...MENU_LINKS].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current(link.href)}
                    className="display block py-3 text-[min(1.9rem,7.4vw)] leading-[0.92] transition-transform duration-150 hover:translate-x-1"
                    onClick={() => setOpenPath(null)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#kontakt"
                  className="display block py-3 text-[min(1.9rem,7.4vw)] leading-[0.92] transition-transform duration-150 hover:translate-x-1"
                  onClick={() => setOpenPath(null)}
                >
                  Kontakt
                </Link>
              </li>
            </ul>
            <a
              href={channels.email.url}
              className="mt-2 inline-flex max-w-full items-center gap-2 rounded-full bg-cream/15 px-4 py-2 text-[0.95rem] font-bold tracking-normal text-cream ring-1 ring-cream/35 transition-colors hover:bg-cream/25"
            >
              <MailIcon className="shrink-0" />
              <span className="truncate">{channels.email.address}</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
