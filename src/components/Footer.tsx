"use client";

import Link from "next/link";
import { useRef, type ReactNode, type RefObject } from "react";
import { channels, legal, strike } from "../content";
import { CopyEmailButton } from "./CopyEmailButton";
import { ExternalIcon, Ikarus, MailIcon, Wordmark, useSafeId } from "./ui";

type DialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  children: ReactNode;
};

function LegalDialog({ dialogRef, title, children }: DialogProps) {
  const titleId = useSafeId("legal");
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="legal-dialog"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="p-6 sm:p-8">
        <h2 id={titleId} className="display text-[2.3rem] text-red">
          {title}
        </h2>
        <div className="copy mt-5 space-y-3.5">{children}</div>
        <form method="dialog" className="mt-7">
          <button type="submit" className="pill text-[1.15rem]">
            Schließen
          </button>
        </form>
      </div>
    </dialog>
  );
}

const PAGES = [
  { href: "/", label: "Start" },
  { href: "/themen", label: "Themen" },
  { href: "/schulstreik-gegen-wehrpflicht", label: "Schulstreik gegen Wehrpflicht" },
  { href: "/bundeswehrfreie-schulen", label: "Bundeswehrfreie Schulen" },
];

export function Footer() {
  const impressum = useRef<HTMLDialogElement>(null);
  const datenschutz = useRef<HTMLDialogElement>(null);
  const { whatsapp, signal, email } = channels;
  const linkClass = "label nav-link inline-flex items-center gap-1.5 text-[1.06rem]";

  return (
    <footer className="on-red relative overflow-hidden">
      <div className="page pb-12 pt-14 lg:pb-14 lg:pt-16">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-6 lg:col-span-5" data-reveal="left">
            <div className="flex items-end gap-6">
              <Wordmark className="text-[clamp(3.6rem,7.8vw,6.8rem)]" />
              <Ikarus label="Ikarus mit Megafon" className="ikarus--swap ikarus--hover hidden h-[clamp(7rem,13vw,11rem)] sm:block" />
            </div>
            <p className="copy max-w-[30rem] text-[1.05rem] text-cream/90">
              Initiativgruppe von Schüler*innen des FWG. Keine Schulveranstaltung, keine SV. Für diese Inhalte ist
              die Schulleitung nicht verantwortlich.
            </p>
          </div>

          <div className="lg:col-span-7" data-reveal="up">
            {/* Auf jeder Seite gut sichtbarer Kontakt- & E-Mail-Block */}
            <div
              id="kontakt"
              className="contact-panel group scroll-mt-24 rounded-[1.6rem] bg-cream/[0.12] p-5 ring-1 ring-cream/30 transition-all duration-300 hover:bg-cream/[0.16] hover:ring-cream/55 sm:p-6"
            >
              <p className="label inline-flex items-center gap-2 text-[0.9rem] text-cream/90">
                <MailIcon className="icon-tilt h-[1.15em] w-[1.15em]" />
                <span>Kontakt · {email.label}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={email.url}
                  className="break-all text-[clamp(1.3rem,2.6vw,2rem)] font-black leading-[1.1] tracking-[-0.03em] text-cream underline decoration-cream/70 decoration-[0.09em] underline-offset-[0.16em] transition-colors hover:decoration-cream"
                >
                  {email.address}
                </a>
                <CopyEmailButton email={email.address} variant="on-red" />
              </div>
            </div>

            <nav aria-label="Seiten" className="mt-8">
              <ul className="flex flex-wrap gap-x-7 gap-y-3.5">
                {PAGES.map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} className={linkClass}>
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3.5 border-t border-cream/35 pt-6">
              <li>
                <button
                  type="button"
                  className={`${linkClass} cursor-pointer`}
                  aria-haspopup="dialog"
                  onClick={() => impressum.current?.showModal()}
                >
                  Impressum
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`${linkClass} cursor-pointer`}
                  aria-haspopup="dialog"
                  onClick={() => datenschutz.current?.showModal()}
                >
                  Datenschutz
                </button>
              </li>
              {[
                { label: "WhatsApp-Kanal", href: whatsapp.url },
                { label: "Bundesweite Kampagne", href: strike.campaignUrl },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${linkClass} group/ext`}>
                    {link.label}
                    <ExternalIcon className="transition-transform duration-200 group-hover/ext:-translate-y-0.5 group-hover/ext:translate-x-0.5" />
                    <span className="sr-only"> (öffnet in neuem Tab)</span>
                  </a>
                </li>
              ))}
              <li>
                <a href="#top" className={linkClass}>
                  Nach oben
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <LegalDialog dialogRef={impressum} title="Impressum">
        <p>
          <strong className="font-bold">Ikarus bleibt zivil</strong> – Initiativgruppe von Schüler*innen des FWG. Wir
          sind keine Schulveranstaltung und keine SV-Arbeit.
        </p>
        <p>
          <strong className="font-bold">Verantwortlich für den Inhalt:</strong>{" "}
          {legal.responsible || "Angaben folgen vor der Veröffentlichung."}
        </p>
        <p>
          <strong className="font-bold">Kontakt:</strong>{" "}
          <a href={whatsapp.url} target="_blank" rel="noopener noreferrer" className="nav-link font-bold">
            WhatsApp-Kanal
          </a>{" "}
          –{" "}
          {signal.url ? (
            <a href={signal.url} target="_blank" rel="noopener noreferrer" className="nav-link font-bold">
              {signal.label}
            </a>
          ) : (
            <span className="font-bold">{signal.label} (Link folgt)</span>
          )}{" "}
          –{" "}
          <a href={email.url} className="nav-link font-bold break-all">
            {email.address}
          </a>
        </p>
        <p>Diese Website ist ein Angebot der Initiative, nicht der Schule.</p>
      </LegalDialog>

      <LegalDialog dialogRef={datenschutz} title="Datenschutz">
        <p>
          Diese Website setzt keine Cookies, nutzt kein Tracking und lädt keine Inhalte von Drittanbietern. Schriften
          und Bilder liegen direkt auf unserer Seite.
        </p>
        <p>
          Beim Aufruf verarbeitet der Hosting-Anbieter technisch notwendige Daten wie die IP-Adresse.{" "}
          {legal.hosting ? `Hosting: ${legal.hosting}.` : "Angaben zum Hosting folgen vor der Veröffentlichung."}
        </p>
        <p>
          <strong className="font-bold">Petition:</strong> Wenn du unterschreibst, speichern wir deinen Namen, deine
          Rolle (zum Beispiel Schüler*in) und – falls angegeben – deine Klasse. Wir fragen keine E-Mail-Adresse ab.
          Die Liste nutzen wir nur für die Petition und übergeben sie mit dem Antrag an die Schulkonferenz. Öffentlich
          erscheint dein Name nur abgekürzt und nur, wenn du das ankreuzt. Du kannst deine Unterschrift jederzeit
          löschen lassen:{" "}
          <a href={email.url} className="nav-link font-bold break-all">
            {email.address}
          </a>
          .
        </p>
        <p>
          Links zu WhatsApp, Signal, zur bundesweiten Kampagne und zu unseren Quellen führen zu fremden Angeboten.
          Diese Anbieter verarbeiten Daten nach ihren eigenen Bedingungen. Für deren Inhalte sind die jeweiligen
          Betreiber verantwortlich.
        </p>
      </LegalDialog>
    </footer>
  );
}
