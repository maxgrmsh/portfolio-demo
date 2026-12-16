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

const coverClass =
  "aspect-cover w-full rounded-card border border-line transition-colors group-hover:border-ink";

/**
 * Картка роботи для сітки кейсів: обкладинка у пропорції `aspect-cover`,
 * назва й короткий опис. Уся картка клікабельна й веде на сторінку кейса.
 */
export function WorkCard({ title, description, href, cover, coverAlt }: WorkCardProps) {
  return (
    <Link
      href={href}
      className={
        "group flex flex-col gap-3 rounded-card " +
        "outline-ink focus-visible:outline-2 focus-visible:outline-offset-2"
      }
    >
      {cover ? (
        // The frame opens on scroll inside ScrollReveal and the photo drifts in it; elsewhere the mark does nothing.
        <span data-scroll="media" className={`${coverClass} block overflow-hidden`}>
          <Image
            src={cover}
            alt={coverAlt}
            // Blur preview exists only for imported pictures; Keystatic covers load without it.
            placeholder={cover.blurDataURL ? "blur" : "empty"}
            sizes="(min-width: 768px) 33vw, 100vw"
            className="h-full w-full object-cover"
          />
        </span>
      ) : (
        <span aria-hidden="true" className={`${coverClass} block bg-surface`} />
      )}
      <span className="flex flex-col gap-2">
        <span className="font-mono text-body text-ink transition-colors group-hover:text-accent-ink">
          {title}
        </span>
        <span className="font-sans text-body text-ink-muted">{description}</span>
      </span>
    </Link>
  );
}
