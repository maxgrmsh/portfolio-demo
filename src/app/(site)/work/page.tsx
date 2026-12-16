import type { Metadata } from "next";
import { WorkGrid } from "@/app/_components/WorkGrid";
import { HeroReveal } from "@/components/HeroReveal/HeroReveal";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";

export const metadata: Metadata = {
  title: "Роботи — maxharmash",
  description: "Кейси AI-автоматизації для медіа й команд: задача, процес, рішення, результат.",
};

/** All published cases from Keystatic, in Order. Header and footer come from the layout. */
export default function WorkPage() {
  return (
    <section aria-labelledby="work-title" className="mt-8 flex flex-col gap-8 md:mt-section">
      <HeroReveal>
        <div className="flex flex-col items-start gap-6">
          <p data-reveal="label" className="flex items-center gap-3 font-mono text-caption uppercase text-accent-ink">
            <span className="border border-accent-ink px-2">01</span>
            Кейси
          </p>
          <h1 id="work-title" data-reveal="title" className="font-mono text-heading md:text-display">
            Роботи
          </h1>
          <p data-reveal="text" className="font-sans text-lead text-ink-muted">
            Як я знаходжу рутину в процесах команди й віддаю її агентам.
          </p>
        </div>
      </HeroReveal>

      <ScrollReveal>
        <WorkGrid />
      </ScrollReveal>
    </section>
  );
}
