import { InfoCard } from "@/components/InfoCard/InfoCard";

/** Projects from the site plan (section 5). Plain cards: case pages do not exist yet. */
const projects = [
  { title: "Тренінг ЦЕДЕМ", result: "Менше рутини в роботі журналіста" },
  { title: "Система бренду в коді", result: "Тексти й рендер — на агентах" },
  { title: "Figma-плагін", result: "Український плейсхолдер за клік" },
];

/**
 * About page: experience through projects. Below md one column; from md three columns.
 */
export function AboutExperience() {
  return (
    <section aria-labelledby="about-experience-title" className="mt-section flex flex-col gap-8">
      <h2
        id="about-experience-title"
        className="flex items-center gap-3 font-mono text-caption uppercase text-accent-ink"
      >
        <span className="border border-accent-ink px-2">03</span>
        <span data-scroll="title">Досвід</span>
        <span aria-hidden="true" data-scroll="line" className="h-px grow bg-line" />
      </h2>

      <ul data-scroll="items" className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <li key={project.title}>
            <InfoCard title={project.title} description={project.result} />
          </li>
        ))}
      </ul>
    </section>
  );
}
