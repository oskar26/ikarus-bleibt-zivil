"use client";

import { useState } from "react";
import { bwMapExamples } from "../content";
import { ExternalIcon } from "./ui";
import GERMANY_PATH from "./germany-path";

/**
 * Interaktive Beispielkarte: links die schematische Deutschlandkarte,
 * rechts die ausgewählte Geschichte. Auf kleinen Bildschirmen entfällt die Karte,
 * die Beispiele bleiben als Liste und Detailkarte nutzbar.
 */
export function BwExamples() {
  const [activeId, setActiveId] = useState(bwMapExamples[0].id);
  const active = bwMapExamples.find((example) => example.id === activeId) ?? bwMapExamples[0];

  return (
    <div className="mt-10 grid gap-x-12 gap-y-10 lg:mt-14 lg:grid-cols-12">
      <div className="hidden md:block lg:col-span-7">
        <div className="card-paper rounded-[1.75rem] border-[3px] border-dashed border-brand/70 p-4 sm:p-6" data-reveal>
          <svg
            viewBox="0 0 1000 1000"
            role="group"
            aria-label="Schematische Deutschlandkarte mit Beispielen aus Düsseldorf, Berlin, Bochum, Offenbach und Gelsenkirchen"
            className="mx-auto h-auto w-full max-w-[34rem]"
          >
            <path
              d={GERMANY_PATH}
              fill="var(--color-brand)"
              fillOpacity="0.14"
              stroke="var(--color-brand)"
              strokeOpacity="0.45"
              strokeWidth="2.5"
            />
            {bwMapExamples.map((example, index) => {
              const x = example.marker?.x ?? example.x;
              const y = example.marker?.y ?? example.y;
              const isActive = example.id === active.id;
              return (
                <g
                  key={example.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${example.city}: ${example.title}`}
                  aria-pressed={isActive}
                  className="cursor-pointer outline-none focus-visible:opacity-90"
                  onClick={() => setActiveId(example.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveId(example.id);
                    }
                  }}
                >
                  {example.marker && (
                    <>
                      <line
                        x1={example.x}
                        y1={example.y}
                        x2={x}
                        y2={y}
                        stroke="var(--color-brand)"
                        strokeWidth="3"
                      />
                      <circle cx={example.x} cy={example.y} r="5.5" fill="var(--color-brand)" />
                    </>
                  )}
                  {isActive && (
                    <>
                      <circle
                        cx={x}
                        cy={y}
                        r="32"
                        fill="var(--color-brand)"
                        opacity="0.16"
                        className="map-ping"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r="36"
                        fill="none"
                        stroke="var(--color-brand)"
                        strokeWidth="3"
                        opacity="0.34"
                      />
                    </>
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r={isActive ? 26 : 20}
                    fill={isActive ? "var(--color-brand)" : "var(--color-paper-light)"}
                    stroke={isActive ? "var(--color-paper-light)" : "var(--color-brand)"}
                    strokeWidth={isActive ? 4 : 3}
                  />
                  <text
                    x={x}
                    y={y + 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={isActive ? "var(--color-cream)" : "var(--color-brand)"}
                    fontSize="20"
                    fontWeight="700"
                  >
                    {index + 1}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="label mt-3 text-center text-[0.8rem] text-brand/75">
            Schematische Karte, keine vollständige Liste
          </p>
        </div>
      </div>

      <div className="lg:col-span-5">
        <div className="flex flex-wrap gap-2.5" data-reveal>
          {bwMapExamples.map((example, index) => {
            const isActive = example.id === active.id;
            return (
              <button
                key={example.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(example.id)}
                className={`chip cursor-pointer ${isActive ? "chip--active" : ""}`}
              >
                <span aria-hidden="true" className="font-bold">
                  {index + 1}
                </span>
                {example.city}
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="card-paper mt-6 rounded-[1.75rem] border-[3px] border-brand p-6 sm:p-7"
          data-reveal
        >
          <p className="label text-[0.9rem] text-brand">
            {active.kind === "stadt" ? "Stadt" : "Schule"} · {active.year}
          </p>
          <h3 className="display mt-3 text-[clamp(1.8rem,3vw,2.55rem)] text-brand">{active.title}</h3>
          <p className="copy mt-4 text-[1.15rem]">{active.text}</p>
          <a
            href={active.source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="label nav-link mt-5 inline-flex items-center gap-2 text-[0.95rem] text-brand"
          >
            {active.source.label}
            <ExternalIcon />
            <span className="sr-only"> (öffnet in neuem Tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
