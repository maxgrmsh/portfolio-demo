"use client";

import { useRef, type ReactNode } from "react";
import { fontsReady, gsap, motionQuery, ScrollTrigger, splitWords, useGSAP } from "@/lib/gsap";

/**
 * How a marked element enters. Put `data-scroll="<kind>"` on it:
 * - `title`: word by word (section headings);
 * - `line`: drawn from left to right (rules, borders made as elements);
 * - `text`: rises and fades in (paragraphs, buttons, blocks);
 * - `items`: its children one after another as they reach the screen (list rows, cards);
 * - `sequence`: when the block reaches the screen, all its children one after another, with their
 *   photos (`media` inside) opening in turn (the grid of case cards);
 * - `media`: the picture opens from top to bottom, then drifts slightly with the scroll;
 * - `flow`: rich text (the case text): each child gets a kind by its tag.
 */
export type ScrollKind = "title" | "line" | "text" | "items" | "sequence" | "media" | "flow";

/**
 * Scroll position at which an element starts entering: when its top reaches 85% of the screen height.
 * Two edge cases, both of which a plain "top 85%" or clamp() gets wrong:
 * - already on screen when the page opens: the point is above the top, so it plays at once
 *   (clamp() would pin it to 0, and at scroll 0 a trigger at 0 never counts as passed);
 * - near the page end, where the top never gets that high: it starts at the last scroll position.
 */
function START(self: ScrollTrigger) {
  const el = self.trigger as HTMLElement;
  const top = el.getBoundingClientRect().top + window.scrollY;
  return Math.min(top - window.innerHeight * 0.85, ScrollTrigger.maxScroll(window) - 1);
}
/** Rise for text, rows and cards, in px: big enough to be clearly seen. Fades use opacity only, so an
 * element not shown yet stays in the tab order, and focusing it scrolls it into view and shows it. */
const RISE = 32;
const EASE = "power3.out";
/** Gap between cards in a sequence, in s: each card is clearly seen starting on its own. */
const SEQUENCE_STEP = 0.2;

const CLIP_HIDDEN = "inset(0% 0% 100% 0%)";
const CLIP_SHOWN = "inset(0% 0% 0% 0%)";

type ScrollRevealProps = {
  /** Sections with elements marked `data-scroll` (title, line, text, items, media, flow). */
  children: ReactNode;
};

/**
 * Scroll entrances for everything below a page's first screen. Each marked element appears once,
 * when it scrolls into view, in 0.5–0.8 s. Adds no box of its own (`display: contents`).
 * Marked elements are hidden by CSS (`[data-scroll-root] [data-scroll]` in globals.css) until their
 * start state is set, so nothing blinks; without JS nothing is hidden.
 * With prefers-reduced-motion the same entrances are fades only: nothing rises or scales, lines and
 * photos fade in instead of drawing and opening, photos do not drift with the scroll.
 */
export function ScrollReveal({ children }: ScrollRevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add({ ok: motionQuery.ok, reduce: motionQuery.reduce }, (context) => {
        const calm = Boolean(context.conditions?.reduce);
        // Headings are split into words: wait for their fonts, or the words would wrap differently.
        let cancelled = false;
        fontsReady(el, '[data-scroll="title"], [data-scroll="flow"] > :is(h2, h3, h4)').then(() => {
          if (!cancelled) context.add(() => setup(el, calm));
        });

        // Trigger positions are measured once; when the page grows or shrinks later (a sent form,
        // late content), measure again, or elements below could start at a point no one scrolls to.
        let timer = 0;
        const observer = new ResizeObserver(() => {
          clearTimeout(timer);
          timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
        });
        observer.observe(document.body);

        return () => {
          cancelled = true;
          clearTimeout(timer);
          observer.disconnect();
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} data-scroll-root="" className="contents">
      {children}
    </div>
  );
}

/** The kind of a rich-text child, by its tag. */
function flowKind(node: HTMLElement): Exclude<ScrollKind, "flow"> {
  if (/^H[2-4]$/.test(node.tagName)) return "title";
  if (node.tagName === "HR") return "line";
  if (node.tagName === "UL" || node.tagName === "OL") return "items";
  if (node.tagName === "IMG" || node.tagName === "FIGURE") return "media";
  return "text";
}

/** Sets every start state, shows the marked elements and creates one trigger per entrance. */
function setup(root: HTMLElement, calm: boolean) {
  const marked = gsap.utils.toArray<HTMLElement>("[data-scroll]", root);
  const batches: ScrollTrigger[][] = [];

  for (const node of marked) {
    const kind = node.dataset.scroll as ScrollKind;
    if (kind === "flow") {
      for (const child of Array.from(node.children) as HTMLElement[]) reveal(child, flowKind(child), batches, calm);
    } else {
      reveal(node, kind, batches, calm);
    }
  }

  // Start states are in place: the marked elements can stop being hidden by CSS.
  gsap.set(marked, { visibility: "visible" });
  ScrollTrigger.refresh();

  // Batch triggers fire only on a scroll event. Rows already past their start when the page opens
  // (a short page, a tall screen, a page restored lower down) would wait for a scroll that may never
  // come, so they are shown now, one after another.
  for (const triggers of batches) {
    const passed = triggers.filter((trigger) => trigger.scroll() >= trigger.start);
    if (!passed.length) continue;
    passed.forEach((trigger) => trigger.kill());
    showRows(passed.map((trigger) => trigger.trigger as HTMLElement));
  }
}

/** Rows appearing together: one after another. */
function showRows(rows: HTMLElement[]) {
  gsap.to(rows, { opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: 0.12, overwrite: true });
}

/** Sets up one entrance. `calm`: reduced motion, so opacity only, no shift, scale, clip or drift. */
function reveal(node: HTMLElement, kind: Exclude<ScrollKind, "flow">, batches: ScrollTrigger[][], calm: boolean) {
  const once = { trigger: node, start: START, once: true };
  const rise = calm ? 0 : RISE;
  const fade = () =>
    gsap.fromTo(node, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: EASE, scrollTrigger: once });

  switch (kind) {
    case "title": {
      const split = splitWords(node);
      gsap.fromTo(
        split.words,
        { opacity: 0, yPercent: calm ? 0 : 60 },
        {
          opacity: 1,
          yPercent: 0,
          duration: 0.55,
          ease: EASE,
          stagger: { amount: 0.25 },
          scrollTrigger: once,
          // Back to the original markup: plain heading for screen readers and later re-renders.
          onComplete: () => split.revert(),
        },
      );
      return;
    }
    case "line":
      if (calm) {
        fade();
        return;
      }
      gsap.fromTo(
        node,
        { scaleX: 0, transformOrigin: "0% 50%" },
        { scaleX: 1, duration: 0.8, ease: "power3.inOut", scrollTrigger: once },
      );
      return;
    case "text":
      gsap.fromTo(node, { opacity: 0, y: rise }, { opacity: 1, y: 0, duration: 0.7, ease: EASE, scrollTrigger: once });
      return;
    case "items": {
      const rows = Array.from(node.children) as HTMLElement[];
      gsap.set(rows, { opacity: 0, y: rise });
      // Rows reaching the screen together go one after another; rows further down wait for their turn.
      const triggers = ScrollTrigger.batch(rows, {
        start: START,
        once: true,
        onEnter: (batch) => showRows(batch as HTMLElement[]),
      });
      batches.push(triggers);
      return;
    }
    case "sequence": {
      // One trigger for the whole block: the cards come out one by one, each photo opening just after
      // its card starts rising.
      const rows = Array.from(node.children) as HTMLElement[];
      const tl = gsap.timeline({ scrollTrigger: once });
      rows.forEach((row, index) => {
        const at = index * SEQUENCE_STEP;
        tl.fromTo(row, { opacity: 0, y: rise }, { opacity: 1, y: 0, duration: 0.7, ease: EASE }, at);
        const photo = row.querySelector<HTMLElement>('[data-scroll="media"]');
        // Calm: the photo simply fades in with its card.
        if (photo && !calm) {
          tl.fromTo(photo, { clipPath: CLIP_HIDDEN }, { clipPath: CLIP_SHOWN, duration: 0.8, ease: "power3.inOut" }, at + 0.1);
        }
      });
      return;
    }
    case "media": {
      const inSequence = Boolean(node.parentElement?.closest('[data-scroll="sequence"]'));
      if (calm) {
        // Fades in instead of opening; no drift. Inside a sequence it fades with its card.
        if (!inSequence) fade();
        return;
      }
      // Inside a sequence the photo opens with its card; here it only drifts.
      if (!inSequence) {
        gsap.fromTo(
          node,
          { clipPath: CLIP_HIDDEN },
          { clipPath: CLIP_SHOWN, duration: 0.8, ease: "power3.inOut", scrollTrigger: once },
        );
      }
      // Drift with the scroll: a photo inside a frame (overflow-hidden) is enlarged a little and slides
      // in it; a picture without a frame moves a little itself.
      const picture = node.tagName === "IMG" ? null : node.querySelector("img");
      const drift = { trigger: node, start: "top bottom", end: "bottom top", scrub: true };
      if (picture) {
        gsap.fromTo(picture, { scale: 1.12, yPercent: -5 }, { scale: 1.12, yPercent: 5, ease: "none", scrollTrigger: drift });
      } else {
        gsap.fromTo(node, { y: 24 }, { y: -24, ease: "none", scrollTrigger: drift });
      }
      return;
    }
  }
}
