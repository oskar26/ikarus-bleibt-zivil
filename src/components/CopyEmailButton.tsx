"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { CheckIcon, CopyIcon } from "./ui";

type Props = {
  email: string;
  variant?: "on-cream" | "on-brand";
  className?: string;
};

/** Ein-Klick-Kopie für die E-Mail-Adresse mit kurzem Status-Hinweis. */
export function CopyEmailButton({ email, variant = "on-cream", className }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const input = document.createElement("textarea");
        input.value = email;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-copied={copied ? "true" : undefined}
      aria-label={copied ? `${email} kopiert` : `${email} kopieren`}
      className={cn(
        "copy-btn",
        variant === "on-brand" ? "copy-btn--on-brand" : "copy-btn--on-cream",
        className,
      )}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{copied ? "Kopiert!" : "Kopieren"}</span>
    </button>
  );
}
