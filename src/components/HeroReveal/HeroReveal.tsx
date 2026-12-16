"use client";

import { useRef, type ReactNode } from "react";
import { fontsReady, gsap, motionQuery, splitWords, useGSAP } from "@/lib/gsap";

/** Parts of a first screen, in the order they appear. Mark elements with `data-reveal="<slot>"`. */
export const revealSlots = ["label", "title", "text", "actions", "media"] as const;
export type RevealSlot = (typeof revealSlots)[number];

/** The whole entrance never takes longer than this, whatever the title length. */
const MAX_SECONDS = 1.5;

/** Rise for text and buttons, in px. */
const RISE = 16;

/** Photo hidden above its top edge; negative insets keep tape and tilt corners inside the clip. */
const CLIP_HIDDEN = "inset(-10% -10% 110% -10%)";
const CLIP_SHOWN = "inset(-10% -10% -10% -10%)";

type HeroRevealProps = {
  /** The first screen: elements inside marked with `data-reveal` (label, title, text, actions, media). */
  children: ReactNode;
};

/**
 * Entrance of a page's first screen: label, title word by word, text, buttons, then the photo
 * opening from top to bottom. Adds no box of its own (`display: contents`), so it can wrap any
 * part of a grid or flex layout. The server HTML is hidden by CSS (`[data-hero]` in globals.css)
 * until the timeline is built, so nothing blinks; without JS it is not hidden.
 * With prefers-reduced-motion the same order plays as fades only: nothing rises, the photo fades in
 * instead of opening.
 */
export function HeroReveal({ children }: HeroRevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add({ ok: motionQuery.ok, reduce: motionQuery.reduce }, (context) => {
        const calm = Boolean(context.conditions?.reduce);
        // Wait for the site fonts: the fallback font wraps the title differently, so starting
        // early showed other line breaks and then words jumping when Martian Mono arrived.
        let cancelled = false;
        fontsReady(el, "[data-reveal]").then(() => {
          if (!cancelled) context.add(() => play(el, calm));
        });
        return () => {
          cancelled = true;
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} data-hero="" className="contents">
      {children}
    </div>
  );
}

/** Builds and plays the entrance inside `el`, then shows it. `calm`: reduced motion, fades only. */
function play(el: HTMLElement, calm: boolean) {
  const rise = calm ? 0 : RISE;
  // Very slow load: the CSS failsafe has already shown the screen, so hiding it again would blink.
  if (getComputedStyle(el).visibility === "visible") return;

  const pick = (slot: RevealSlot) => gsap.utils.toArray<HTMLElement>(`[data-reveal="${slot}"]`, el);
  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

  const labels = pick("label");
  if (labels.length) {
    tl.fromTo(labels, { autoAlpha: 0, y: rise }, { autoAlpha: 1, y: 0, duration: 0.4 });
  }

  const titles = pick("title");
  if (titles.length) {
    const split = splitWords(titles);
    tl.fromTo(
      split.words,
      { autoAlpha: 0, y: rise * 1.5 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        stagger: { amount: 0.3 },
        // Back to the original markup: plain heading for screen readers and later re-renders.
        onComplete: () => split.revert(),
      },
      "-=0.25",
    );
  }

  const texts = pick("text");
  if (texts.length) {
    tl.fromTo(
      texts,
      { autoAlpha: 0, y: rise },
      { autoAlpha: 1, y: 0, duration: 0.5, stagger: { amount: 0.15 } },
      "-=0.35",
    );
  }

  // The marked element is a group: each child (button, card) rises on its own.
  const actions = pick("actions").flatMap((group) => Array.from(group.children));
  if (actions.length) {
    tl.fromTo(
      actions,
      { autoAlpha: 0, y: rise },
      { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.1 },
      "-=0.3",
    );
  }

  const media = pick("media");
  if (media.length && calm) {
    tl.fromTo(media, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, "-=0.35");
  } else if (media.length) {
    tl.fromTo(
      media,
      { clipPath: CLIP_HIDDEN },
      { clipPath: CLIP_SHOWN, duration: 0.8, ease: "power3.inOut", clearProps: "clipPath" },
      "-=0.35",
    );
  }

  // Long CMS titles or many items: speed the whole entrance up instead of running over.
  if (tl.duration() > MAX_SECONDS) tl.timeScale(tl.duration() / MAX_SECONDS);

  // Start states are applied; now the screen can be shown.
  gsap.set(el, { visibility: "visible" });
}
