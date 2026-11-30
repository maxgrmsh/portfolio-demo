/** Projects from the site plan (section 5). Plain text: case pages do not exist yet. */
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
        Досвід
      </h2>

      <ul className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <li
            key={project.title}
            className="flex flex-col gap-3 border border-line bg-surface p-6"
          >
            <h3 className="font-mono text-lead">{project.title}</h3>
            <p className="font-sans text-body text-ink-muted">{project.result}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
