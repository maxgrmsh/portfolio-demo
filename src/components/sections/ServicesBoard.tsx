import { DragBoard } from "@/components/DragBoard/DragBoard";

/** The three services as notes pinned to the board (placeholders until the service list is final). */
const notes = [
  { text: "пости, банери, розсилки", className: "left-6 top-6 -rotate-3 bg-accent text-ink" },
  { text: "плагіни й скрипти за клік", className: "right-6 top-1/3 rotate-2 border border-line bg-canvas text-ink" },
  { text: "воркшопи для редакцій", className: "bottom-8 left-6 -rotate-1 bg-ink text-canvas" },
];

/** A small process scheme like the ones pinned on the wall in the photos. */
function ProcessScheme() {
  return (
    <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="2" className="w-full">
      <rect x="2" y="2" width="40" height="24" />
      <rect x="78" y="2" width="40" height="24" className="fill-accent" />
      <rect x="40" y="54" width="40" height="24" />
      <path d="M42 14H76M70 8l6 6-6 6M22 26v40h16M32 60l6 6-6 6" />
    </svg>
  );
}

/** Hand-drawn arrow, the same stroke as the note next to the home page title. */
function ScribbleArrow() {
  return (
    <svg viewBox="0 0 67.631 57.2131" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-16">
      <path d="M67.25 56.0225C42.25 48.0225 17.25 30.0225 1.25 2.02254M17.25 10.0225L1.25 2.02254V21.0225" />
    </svg>
  );
}

const piece = "absolute cursor-grab touch-none select-none";

/**
 * "Що я роблю" board on the home page: the three services as pinned notes plus a few pieces
 * of the site's graphics (a process scheme, an AI tag, a stamp, the arrow, the logo cursor),
 * all of which can be dragged around. The notes are a real list; the rest is decoration.
 */
export function ServicesBoard() {
  return (
    <DragBoard>
      <ol aria-label="Напрями роботи">
        {notes.map((note, index) => (
          <li key={note.text} data-drag="" className={`${piece} flex w-1/2 flex-col gap-2 p-3 ${note.className}`}>
            <span className="font-mono text-caption">{String(index + 1).padStart(2, "0")}</span>
            <span className="font-hand text-lead">{note.text}</span>
          </li>
        ))}
      </ol>

      <div aria-hidden="true">
        <div data-drag="" className={`${piece} right-6 top-6 w-1/3 rotate-3 text-ink-muted`}>
          <ProcessScheme />
        </div>
        <span
          data-drag=""
          className={`${piece} left-6 top-1/2 -rotate-6 border border-ink-muted bg-surface px-2 font-mono text-caption text-ink`}
        >
          AI
        </span>
        <span
          data-drag=""
          className={`${piece} bottom-1/3 right-8 rotate-6 border-2 border-accent-ink px-2 font-mono text-caption uppercase text-accent-ink`}
        >
          ✓ без рутини
        </span>
        <div data-drag="" className={`${piece} bottom-6 right-6 -rotate-12 text-accent`}>
          <ScribbleArrow />
        </div>
        <span data-drag="" className={`${piece} bottom-8 left-2/3 h-6 w-3 rotate-12 bg-accent`} />
      </div>
    </DragBoard>
  );
}
