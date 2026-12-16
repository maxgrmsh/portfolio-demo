"use client";

import { useRef } from "react";
import { gsap, motionQuery, useGSAP } from "@/lib/gsap";

/**
 * The trail's pieces, taken from the site itself: orange stickers, the logo cursor,
 * a numbered label, an "AI" tag and a check mark. Used in turn, so at most this many are on screen.
 */
const pieces = [
  <span key="sticker" className="block h-6 w-6 bg-accent" />,
  <span key="label" className="block border border-accent-ink px-2 font-mono text-caption text-accent-ink">
    01
  </span>,
  <span key="cursor" className="block h-6 w-3 bg-accent" />,
  <span key="tag" className="block border border-ink-muted bg-surface px-2 font-mono text-caption text-ink">
    AI
  </span>,
  <span key="check" className="block font-mono text-lead text-accent-ink">
    ✓
  </span>,
  <span key="note" className="block bg-accent px-2 font-hand text-lead text-ink">
    рутина
  </span>,
];

/** Where the cursor is ignored: typing in a form and dragging board pieces (DragBoard) should stay calm. */
const QUIET_ZONE = "input, textarea, select, [contenteditable], [data-drag]";

type CursorTrailProps = {
  /** Distance in px the cursor travels before the next piece drops. Bigger means fewer pieces. */
  gap?: number;
};

/**
 * Small pieces of the site's visual language pop out behind the cursor and fall away.
 * Restrained on purpose: one piece per `gap` px of movement, six pieces in rotation, each gone
 * within a second. Decorative only: hidden from screen readers, never catches clicks.
 * Runs only with a mouse or trackpad and without prefers-reduced-motion.
 */
export function CursorTrail({ gap = 160 }: CursorTrailProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionQuery.pointer, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-trail-item]", root.current);
        let next = 0;
        let last: { x: number; y: number } | null = null;

        function drop(x: number, y: number) {
          const item = items[next];
          next = (next + 1) % items.length;
          gsap.killTweensOf(item);
          gsap.set(item, { x, y, xPercent: -50, yPercent: -50, rotation: 0 });
          gsap
            .timeline()
            .fromTo(item, { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2)" })
            .to(item, { y: y + 96, rotation: gsap.utils.random(-25, 25), duration: 0.9, ease: "power2.in" }, 0)
            .to(item, { autoAlpha: 0, duration: 0.3 }, 0.6);
        }

        function onMove(event: PointerEvent) {
          if (event.pointerType !== "mouse") return;
          const target = event.target instanceof Element ? event.target : null;
          if (target?.closest(QUIET_ZONE)) {
            last = null;
            return;
          }
          if (!last) {
            last = { x: event.clientX, y: event.clientY };
            return;
          }
          if (Math.hypot(event.clientX - last.x, event.clientY - last.y) < gap) return;
          last = { x: event.clientX, y: event.clientY };
          drop(event.clientX, event.clientY);
        }

        window.addEventListener("pointermove", onMove, { passive: true });
        return () => {
          window.removeEventListener("pointermove", onMove);
          gsap.killTweensOf(items);
          gsap.set(items, { autoAlpha: 0 });
        };
      });
    },
    { scope: root, dependencies: [gap], revertOnUpdate: true },
  );

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {pieces.map((piece) => (
        <div key={piece.key} data-trail-item="" className="invisible absolute left-0 top-0">
          {piece}
        </div>
      ))}
    </div>
  );
}
