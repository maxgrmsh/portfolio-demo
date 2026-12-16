import Image from "next/image";
import aboutWorkflow from "@/assets/about-workflow.jpg";
import { Button } from "@/components/Button/Button";
import { HeroReveal } from "@/components/HeroReveal/HeroReveal";

/**
 * About page, first screen: who I am and the positioning from the site plan.
 * Below md the photo goes under the text; from md text takes 8 columns, photo 4.
 */
export function AboutIntro() {
  return (
    <HeroReveal>
      <section
        aria-labelledby="about-intro-title"
        className="mt-8 grid gap-8 md:mt-section md:grid-cols-12 md:gap-6"
      >
        <div className="flex flex-col items-start gap-6 md:col-span-8">
          <p data-reveal="label" className="flex items-center gap-3 font-mono text-caption uppercase text-accent-ink">
            <span className="border border-accent-ink px-2">01</span>
            Про мене
          </p>
          <h1 id="about-intro-title" data-reveal="title" className="font-mono text-heading md:text-display">
            Я Макс Гармаш
          </h1>
          <p data-reveal="text" className="font-sans text-lead">
            Автоматизую рутину медіа й команд за допомогою AI-агентів.
          </p>
          <p data-reveal="text" className="font-sans text-lead text-ink-muted">
            Рішення ухвалюють люди, рутину виконують агенти.
          </p>
          <div data-reveal="actions">
            <Button size="lg" href="/contact">
              Розказати про задачу →
            </Button>
          </div>
        </div>

        <Image
          data-reveal="media"
          src={aboutWorkflow}
          alt="Чоловік у світлій лляній сорочці малює маркером схему процесу на аркуші на стіні, поруч помаранчеві стікери"
          placeholder="blur"
          preload
          sizes="(min-width: 1224px) 340px, (min-width: 768px) 28vw, 100vw"
          className="aspect-portrait w-full object-cover md:col-span-4 md:w-5/6 md:justify-self-end"
        />
      </section>
    </HeroReveal>
  );
}
