"use client";

import { useRef, type ReactNode } from "react";
import { Button } from "@/components/Button/Button";
import { Draggable, gsap, motionQuery, useGSAP } from "@/lib/gsap";

type DragBoardProps = {
  /**
   * What lies on the board: absolutely positioned elements. Mark each one that can be moved
   * with `data-drag`. Its starting tilt comes from a `rotate-*` class.
   */
  children: ReactNode;
  /** Size of the board, e.g. `aspect-portrait w-full`. */
  className?: string;
  /** Short line under the board telling people they can drag. */
  hint?: string;
  /** Label of the button that puts everything back. */
  resetLabel?: string;
};

/**
 * A pinboard whose pieces can be dragged with a mouse or a finger and thrown (they glide to a stop
 * and stay inside the board). A picked-up piece straightens, grows a little and comes to the top;
 * on release it tilts back. With prefers-reduced-motion dragging still works (the piece moves only
 * with the pointer), without the throw, the growth and the easing: tilt and reset are instant.
 * The reset button returns every piece to where it started.
 */
export function DragBoard({
  children,
  className = "aspect-portrait w-full",
  hint = "Елементи на дошці можна перетягувати",
  resetLabel = "Скинути дошку",
}: DragBoardProps) {
  const board = useRef<HTMLDivElement>(null);
  const draggables = useRef<Draggable[]>([]);
  const reduced = useRef(false);
  /** Each piece's starting tilt, so the reset can put it back too. */
  const tilts = useRef(new Map<HTMLElement, number>());

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ ok: motionQuery.ok, reduce: motionQuery.reduce }, (context) => {
        const reduce = Boolean(context.conditions?.reduce);
        reduced.current = reduce;
        const pieces = gsap.utils.toArray<HTMLElement>("[data-drag]", board.current);
        // Starting tilt from the rotate-* class, read once GSAP has taken over the transform.
        const tilt = new Map(pieces.map((piece) => [piece, Number(gsap.getProperty(piece, "rotation")) || 0]));
        tilts.current = tilt;
        const time = reduce ? 0 : 0.2;

        draggables.current = Draggable.create(pieces, {
          type: "x,y",
          bounds: board.current,
          inertia: !reduce,
          edgeResistance: 0.75,
          onPress() {
            // Reduced motion: the piece is not enlarged; it only straightens and comes to the top.
            gsap.to(this.target, { scale: reduce ? 1 : 1.06, rotation: 0, duration: time, ease: "power2.out" });
          },
          onRelease() {
            const rest = (tilt.get(this.target) ?? 0) + gsap.utils.random(-3, 3);
            gsap.to(this.target, { scale: 1, rotation: rest, duration: time * 2, ease: "back.out(3)" });
          },
        });

        return () => {
          draggables.current.forEach((draggable) => draggable.kill());
          draggables.current = [];
        };
      });
    },
    { scope: board },
  );

  // Wrapped at click time, so the tweens belong to the board's context and are cleaned up with it.
  const reset = () =>
    contextSafe(() => {
      const pieces = draggables.current.map((draggable) => draggable.target as HTMLElement);
      gsap.killTweensOf(pieces);
      gsap.to(pieces, {
        x: 0,
        y: 0,
        scale: 1,
        rotation: (_index: number, piece: HTMLElement) => tilts.current.get(piece) ?? 0,
        duration: reduced.current ? 0 : 0.6,
        ease: "power3.inOut",
        stagger: reduced.current ? 0 : 0.03,
        onComplete: () => draggables.current.forEach((draggable) => draggable.update()),
      });
    })();

  return (
    <div className="flex flex-col gap-4">
      <div ref={board} className={`relative overflow-hidden rounded-card border border-line bg-surface bg-grid ${className}`}>
        {children}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-caption uppercase text-ink-muted">{hint}</p>
        <Button variant="secondary" onClick={reset}>
          {resetLabel}
        </Button>
      </div>
    </div>
  );
}
