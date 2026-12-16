"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Blendet Elemente mit [data-reveal] gestaffelt ein, sobald sie ins Bild scrollen. */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    root.classList.add("js-reveal");

    const reveal = (el: Element) => {
      el.classList.add("is-in");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.04 },
    );

    const targets = Array.from(document.querySelectorAll("[data-reveal]:not(.is-in)"));
    for (const element of targets) {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.02) {
        reveal(element);
      } else {
        observer.observe(element);
      }
    }

    // Sicherheitsnetz: falls ein Browser/Anchor-Sprung ein Element überspringt
    const fallback = window.setTimeout(() => {
      for (const el of targets) {
        if (!el.classList.contains("is-in") && el.getBoundingClientRect().top < window.innerHeight * 1.15) {
          reveal(el);
          observer.unobserve(el);
        }
      }
    }, 900);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      root.classList.remove("js-reveal");
    };
  }, [pathname]);

  return null;
}
