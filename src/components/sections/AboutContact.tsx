import { Button } from "@/components/Button/Button";

/**
 * About page: call to action that leads to the contact page.
 * Below md text and button stack; from md the button moves to the right of the text.
 */
export function AboutContact() {
  return (
    <section
      aria-labelledby="about-contact-title"
      className="mt-section flex flex-col items-start gap-6 border border-line bg-surface p-6 md:flex-row md:items-end md:justify-between md:p-8"
    >
      <div className="flex flex-col gap-6">
        <p className="flex items-center gap-3 font-mono text-caption uppercase text-accent-ink">
          <span className="border border-accent-ink px-2">04</span>
          <span data-scroll="title">Співпраця</span>
        </p>
        <h2 id="about-contact-title" data-scroll="title" className="font-mono text-heading">
          Розкажіть про задачу
        </h2>
        <p data-scroll="text" className="font-sans text-lead text-ink-muted">
          Можна без готового ТЗ: опишіть, який процес з&apos;їдає час і скільки людей у ньому.
        </p>
      </div>
      <div data-scroll="text">
        <Button size="lg" href="/contact">
          Перейти до контактів →
        </Button>
      </div>
    </section>
  );
}
