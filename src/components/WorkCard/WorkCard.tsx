import Image from "next/image";
import type { StaticImageData } from "next/image";
import Link from "next/link";

export interface WorkCardProps {
  /** Назва роботи або продукту. */
  title: string;
  /** Короткий опис: один рядок про задачу чи результат. */
  description: string;
  /** Адреса сторінки кейса. Уся картка — одне посилання. */
  href: string;
  /**
   * Обкладинка: імпорт із `src/assets` (`import cover from "@/assets/cover.jpg"`)
   * або картинка кейса з Keystatic у вигляді `{ src, width, height }` (див. `getWorkCards`).
   * Без неї на місці обкладинки порожня рамка тієї самої пропорції.
   */
  cover?: StaticImageData;
  /** Опис обкладинки для скрінрідерів. Порожній рядок, якщо картинка лише декоративна. */
  coverAlt: string;
}

// Hover and keyboard focus look the same: the cover frame turns ink, the photo zooms in a little.
const coverClass =
  "aspect-cover w-full rounded-card border border-line transition-colors duration-300 ease-out " +
  "group-hover:border-ink group-focus-visible:border-ink";

/**
 * Картка роботи для сітки кейсів: обкладинка у пропорції `aspect-cover`,
 * назва й короткий опис. Уся картка клікабельна й веде на сторінку кейса.
 */
export function WorkCard({ title, description, href, cover, coverAlt }: WorkCardProps) {
  return (
    <Link
      href={href}
      className={
        "group flex flex-col gap-3 rounded-card transition-all duration-200 ease-out " +
        // The outline is always there, 0 wide; keyboard focus grows it, so it never pops in.
        "outline-0 outline-offset-0 outline-ink focus-visible:outline-2 focus-visible:outline-offset-2 " +
        // Press: the whole card sinks a little.
        "motion-safe:active:scale-99"
      }
    >
      {cover ? (
        // The frame opens on scroll inside ScrollReveal and the photo drifts in it; elsewhere the mark does nothing.
        <span data-scroll="media" className={`${coverClass} block overflow-hidden`}>
          {/* Hover zoom lives on this wrapper: the photo inside is moved by the scroll drift (GSAP). */}
          <span
            className={
              "block h-full w-full transition-transform duration-300 ease-out " +
              "motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
            }
          >
            <Image
              src={cover}
              alt={coverAlt}
              // Blur preview exists only for imported pictures; Keystatic covers load without it.
              placeholder={cover.blurDataURL ? "blur" : "empty"}
              sizes="(min-width: 768px) 33vw, 100vw"
              className="h-full w-full object-cover"
            />
          </span>
        </span>
      ) : (
        <span aria-hidden="true" className={`${coverClass} block bg-surface`} />
      )}
      <span className="flex flex-col gap-2">
        <span className="font-mono text-body text-ink transition-colors duration-200 ease-out group-hover:text-accent-ink group-focus-visible:text-accent-ink">
          {title}
        </span>
        <span className="font-sans text-body text-ink-muted">{description}</span>
      </span>
    </Link>
  );
}
