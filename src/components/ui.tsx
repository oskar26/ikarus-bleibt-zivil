import { useId, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "../utils/cn";

export function useSafeId(prefix: string) {
  return prefix + useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

/** Wortmarke „Ikarus bleibt zivil“ – Open Sauce Bold, drei Zeilen. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("wordmark block", className)}>
      <span>Ikarus </span>
      <span>bleibt </span>
      <span>zivil</span>
    </span>
  );
}

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5" />
    </svg>
  );
}

export function ExternalIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="0.82em"
      height="0.82em"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M6.5 17.5 17.5 6.5M8 6.5h9.5V16" />
    </svg>
  );
}

export function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="0.88em"
      height="0.88em"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M12 3.5v11.5M6.5 10 12 15.5 17.5 10M4.5 20.5h15" />
    </svg>
  );
}

export function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function CopyIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
    </svg>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M5 12.5 10 17.5 19 6.5" />
    </svg>
  );
}

export function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="0.92em"
      height="0.92em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect x="3" y="5" width="18" height="16" rx="2.5" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  );
}

export function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="0.92em"
      height="0.92em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function BroadcastIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
      <circle cx="5" cy="19" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function ChatIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.8A8 8 0 1 1 21 12Z" />
    </svg>
  );
}

type PillProps = {
  href: string;
  children: ReactNode;
  variant?: "red" | "cream";
  external?: boolean;
  /** Dateiname für Downloads – zeigt zusätzlich ein Download-Symbol */
  download?: string;
  className?: string;
};

/** Runder Button im Plakat-Stil: fett, kontrastreich, mit taktilem Schatten. */
export function Pill({ href, children, variant = "red", external = false, download, className }: PillProps) {
  const classes = cn("pill", variant === "cream" && "pill--cream", className);

  // Interne Seiten: ohne Neuladen wechseln
  if (href.startsWith("/") && !download && !external) {
    return (
      <Link href={href} className={classes}>
        <span>{children}</span>
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(download ? { download } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      {download && <DownloadIcon />}
      {external && (
        <>
          <ExternalIcon />
          <span className="sr-only"> (öffnet in neuem Tab)</span>
        </>
      )}
    </a>
  );
}

type ArrowProps = { className?: string; outline?: boolean; mirrored?: boolean; style?: CSSProperties };

/** Handgeschnittener Pfeil, der auf einen Button zeigt. */
export function Arrow({ className, outline = false, mirrored = false, style }: ArrowProps) {
  const shaft = "M12 15 C 40 5, 71 21, 78 54";
  const head = "97.3,48.8 58.7,59.2 86,84";
  const front = outline ? "var(--color-red)" : "currentColor";
  return (
    <svg
      viewBox="0 0 108 94"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("arrow", mirrored && "arrow--mirrored", className)}
      style={style}
    >
      {outline && (
        <g stroke="var(--color-cream)" strokeLinecap="round" strokeLinejoin="round">
          <path d={shaft} strokeWidth="19" />
          <polygon points={head} strokeWidth="9" fill="var(--color-cream)" />
        </g>
      )}
      <g stroke={front} strokeLinecap="round" strokeLinejoin="round">
        <path d={shaft} strokeWidth="12" />
        <polygon points={head} strokeWidth="3" fill={front} />
      </g>
    </svg>
  );
}

/** Raster-Explosion (Halbton), reine Deko. */
export function Burst({ className, style }: { className?: string; style?: CSSProperties }) {
  const id = useSafeId("burst");
  const spikes = 13;
  const points = Array.from({ length: spikes * 2 }, (_, i) => {
    const angle = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    const outer = 97 - ((i * 37) % 5) * 9;
    const inner = 33 + ((i * 13) % 4) * 4;
    const r = i % 2 === 0 ? outer : inner;
    return `${(100 + Math.cos(angle) * r).toFixed(1)},${(100 + Math.sin(angle) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" className={className} style={style}>
      <defs>
        <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="4.5" cy="4.5" r="3.2" fill="currentColor" />
        </pattern>
      </defs>
      <polygon points={points} fill={`url(#${id})`} />
      <polygon points={points} fill="currentColor" transform="translate(100 100) scale(0.4) translate(-100 -100)" />
    </svg>
  );
}

/**
 * Halbton-Kante zwischen cremefarbenen und farbigen Flächen.
 * "down": Punkte wachsen nach unten zur farbigen Fläche, "up": lösen sich nach unten auf.
 */
export function HalftoneEdge({ direction, className }: { direction: "down" | "up"; className?: string }) {
  const id = useSafeId("ht");
  const pitch = 14;
  const rows = 12;
  const step = pitch / 2;
  const height = rows * step;
  const dots: ReactNode[] = [];
  for (let i = 0; i < rows; i++) {
    const t = (i + 0.5) / rows;
    const density = direction === "down" ? t : 1 - t;
    const r = 0.5 + Math.pow(density, 1.2) * pitch * 0.58;
    const cy = i * step + step / 2;
    const xs = i % 2 === 0 ? [0, pitch] : [-pitch / 2, pitch / 2, pitch * 1.5];
    xs.forEach((cx) => dots.push(<circle key={`${i}-${cx}`} cx={cx} cy={cy} r={r.toFixed(2)} />));
  }
  return (
    <svg
      height={height}
      aria-hidden="true"
      focusable="false"
      className={cn("relative z-[1] block w-full", className)}
      style={{ height }}
    >
      <defs>
        <pattern id={id} width={pitch} height={height} patternUnits="userSpaceOnUse">
          <g fill="var(--color-red)">{dots}</g>
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  );
}

/** Runder Stempel: macht klar, dass die Schule nicht hinter der Gruppe steht. */
export function Stamp({ className }: { className?: string }) {
  const id = useSafeId("stamp");
  const r = 72;
  return (
    <div className={cn("stamp", className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="stamp-ring" focusable="false">
        <defs>
          <path id={id} d={`M ${100 - r},100 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 ${-r * 2},0`} />
        </defs>
        <text fill="currentColor" fontSize="17" fontWeight="700" letterSpacing="0.2">
          <textPath href={`#${id}`} textLength={Math.round(2 * Math.PI * r) - 2} lengthAdjust="spacing">
            NICHT DIE SCHULE • NICHT DIE SV •
          </textPath>
        </text>
      </svg>
      <div className="stamp-core">
        <b>FWG</b>
        <i>initiative</i>
      </div>
    </div>
  );
}

/** Ikarus mit Megafon. Das Megafon gehört zum Streik – nur dort einsetzen. */
export function Ikarus({ className, label }: { className?: string; label?: string }) {
  return label ? (
    <span role="img" aria-label={label} className={cn("ikarus", className)} />
  ) : (
    <span aria-hidden="true" className={cn("ikarus", className)} />
  );
}
