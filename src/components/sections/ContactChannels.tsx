"use client";

import { useEffect, useState } from "react";

const EMAIL = "hello@example.com";

/** Placeholder profiles and CV: swap for the real addresses and file (public/resume.pdf). */
const links = [
  { label: "LinkedIn", value: "Профіль ↗", href: "https://www.linkedin.com/in/example", external: true },
  { label: "Behance", value: "Портфоліо ↗", href: "https://www.behance.net/example", external: true },
  { label: "Резюме", value: "PDF ↓", href: "/resume.pdf", external: false },
];

const focusRing = "outline-ink focus-visible:outline-2 focus-visible:outline-offset-2";
const labelClass = "font-mono text-caption uppercase text-ink-muted";

type CopyStatus = "idle" | "copied" | "failed";

/** Two overlapping sheets: the usual "copy" icon. */
function CopyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
      <rect x="5.5" y="5.5" width="8" height="8" />
      <path d="M10.5 5.5V2.5H2.5V10.5H5.5" />
    </svg>
  );
}

/** Check mark shown for a few seconds after a successful copy. */
function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
      <path d="M2.5 8.5L6 12L13.5 4" />
    </svg>
  );
}

/**
 * Contact channels card: email with a small copy action, then "label — value" rows.
 * Placed by ContactIntro's grid: full width below md, 7 columns from md, 4 from lg.
 */
export function ContactChannels() {
  const [status, setStatus] = useState<CopyStatus>("idle");

  // The copy result resets after a few seconds.
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section
      id="contact-channels"
      aria-labelledby="contact-channels-title"
      className="flex flex-col gap-6 border border-line bg-surface p-6 md:col-span-7 md:p-8 lg:col-span-4"
    >
      <h2 id="contact-channels-title" className="sr-only">
        Канали звʼязку
      </h2>

      <div className="flex flex-col gap-3">
        <span className={labelClass}>Пошта</span>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className={`font-mono text-lead underline hover:text-accent-ink ${focusRing}`}
          >
            {EMAIL}
          </a>
          {/* Small icon-only copy button; same colours as the secondary Button. */}
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Скопіювати пошту"
            title="Скопіювати пошту"
            className={`inline-flex shrink-0 items-center justify-center rounded-control border border-ink-muted p-2 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas ${focusRing}`}
          >
            {status === "copied" ? <CheckIcon /> : <CopyIcon />}
          </button>
        </div>
        {/* Copy result: visible and announced to screen readers; empty while idle. */}
        <p role="status" className="font-sans text-caption text-ink-muted">
          {status === "copied" && "Пошту скопійовано"}
          {status === "failed" && "Не вдалося скопіювати, скопіюйте адресу вручну"}
        </p>
      </div>

      <ul className="flex flex-col">
        {links.map((link) => (
          <li
            key={link.href}
            className="flex items-baseline justify-between gap-4 border-t border-line py-4 last:pb-0"
          >
            <span className={labelClass}>{link.label}</span>
            <a
              href={link.href}
              className={`font-mono text-body underline hover:text-accent-ink ${focusRing}`}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {link.value}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
