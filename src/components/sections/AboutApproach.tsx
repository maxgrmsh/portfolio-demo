import { InfoCard } from "@/components/InfoCard/InfoCard";

/** What I do, in three directions. Same wording as the home page manifesto and its notes. */
const directions = [
  { title: "Агенти для контенту", note: "пости, банери, розсилки" },
  { title: "Інструменти за один клік", note: "плагіни й скрипти за клік" },
  { title: "Навчання редакцій роботі з AI", note: "воркшопи для редакцій" },
];

/**
 * About page: approach. Below md the cards stack in one column; from md they sit in three.
 */
export function AboutApproach() {
  return (
    <section aria-labelledby="about-approach-title" className="mt-section flex flex-col gap-8">
      <h2
        id="about-approach-title"
        className="flex items-center gap-3 font-mono text-caption uppercase text-accent-ink"
      >
        <span className="border border-accent-ink px-2">02</span>
        <span data-scroll="title">Підхід</span>
        <span aria-hidden="true" data-scroll="line" className="h-px grow bg-line" />
      </h2>

      <p data-scroll="text" className="font-sans text-statement text-ink-muted">
        Щодня команди витрачають години на те, що можна віддати машині.{" "}
        <span className="text-ink">Цю частину забирають агенти,</span> а людям лишається робота,
        яку може зробити тільки людина.
      </p>

      <ol data-scroll="items" className="grid gap-6 md:grid-cols-3">
        {directions.map((item, index) => (
          <li key={item.title}>
            <InfoCard
              number={String(index + 1).padStart(2, "0")}
              title={item.title}
              note={item.note}
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
