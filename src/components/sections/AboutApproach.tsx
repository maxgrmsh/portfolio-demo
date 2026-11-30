/** What I do, in three directions. Same wording as the home page manifesto and its notes. */
const directions = [
  { title: "Агенти для контенту", note: "пости, банери, розсилки" },
  { title: "Інструменти за один клік", note: "плагіни й скрипти за клік" },
  { title: "Навчання редакцій роботі з AI", note: "воркшопи для редакцій" },
];

/**
 * About page: approach. Below md the directions stack in one column; from md they sit in three.
 */
export function AboutApproach() {
  return (
    <section aria-labelledby="about-approach-title" className="mt-section flex flex-col gap-8">
      <h2
        id="about-approach-title"
        className="flex items-center gap-3 font-mono text-caption uppercase text-accent-ink"
      >
        <span className="border border-accent-ink px-2">02</span>
        Підхід
      </h2>

      <p className="font-sans text-statement text-ink-muted">
        Щодня команди витрачають години на те, що можна віддати машині.{" "}
        <span className="text-ink">Цю частину забирають агенти,</span> а людям лишається робота,
        яку може зробити тільки людина.
      </p>

      <ol className="grid gap-6 md:grid-cols-3">
        {directions.map((item, index) => (
          <li key={item.title} className="flex flex-col gap-3 border-t border-line pt-4">
            <span className="font-mono text-caption text-accent-ink">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-mono text-lead">{item.title}</h3>
            <p className="font-hand text-lead text-accent-ink">{item.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
