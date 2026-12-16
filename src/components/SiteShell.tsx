import type { ReactNode } from "react";
import { ViewTransition } from "react";
import { cn } from "../utils/cn";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { Reveal } from "./Reveal";
import { ScrollProgress } from "./ScrollProgress";

type Props = {
  /** "blue" = Blau (Standard), "orange" = Schulstreik-Orange, "green" = Dunkelgrün (Bundeswehrfreie Schulen). */
  theme?: "blue" | "orange" | "green";
  children: ReactNode;
};

/** Gemeinsamer Rahmen aller Seiten: Fortschrittsbalken, Sprunglink, Navigation, Inhalt, Footer. */
export function SiteShell({ theme = "blue", children }: Props) {
  return (
    <div
      id="top"
      className={cn(
        theme === "orange" && "theme-orange",
        theme === "green" && "theme-green",
      )}
    >
      <ScrollProgress />
      <a
        href="#inhalt"
        className="label sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
      >
        Zum Inhalt springen
      </a>
      <Nav />
      {/* Seitenübergang: alter Inhalt geht schnell, neuer blendet sanft ein */}
      <ViewTransition enter="page-in" exit="page-out" default="none">
        <main id="inhalt">{children}</main>
      </ViewTransition>
      <Footer />
      <Reveal />
    </div>
  );
}
