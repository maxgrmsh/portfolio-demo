export interface InfoCardProps {
  /** Назва картки. Показується заголовком `h3`, тож картку ставлять у секцію із заголовком `h2`. */
  title: string;
  /** Номер над назвою, наприклад `01`. Без нього номера немає. */
  number?: string;
  /** Короткий опис під назвою: один-два рядки. Без нього опису немає. */
  description?: string;
  /** Рукописна примітка внизу картки (шрифт `font-hand`). Без неї примітки немає. */
  note?: string;
}

/**
 * Некликабельна інформаційна картка: номер, назва, опис і рукописна примітка
 * на фоні `surface` з рамкою `line`. Для переліків послуг, напрямів, проєктів без сторінки.
 * Розтягується на висоту комірки сітки, примітка притискається донизу,
 * тож картки в одному рядку виходять однакової висоти.
 */
export function InfoCard({ title, number, description, note }: InfoCardProps) {
  return (
    <div className="flex h-full flex-col gap-3 rounded-card border border-line bg-surface p-6">
      {number && <span className="font-mono text-caption text-accent-ink">{number}</span>}
      <h3 className="font-mono text-lead text-ink">{title}</h3>
      {description && <p className="font-sans text-body text-ink-muted">{description}</p>}
      {note && <p className="mt-auto font-hand text-lead text-accent-ink">{note}</p>}
    </div>
  );
}
