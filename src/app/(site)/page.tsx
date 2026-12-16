import Image from "next/image";
import type { ReactNode } from "react";
import portraitHero from "@/assets/portrait-hero.jpg";
import { ContactForm } from "@/app/_components/ContactForm";
import { WorkGrid } from "@/app/_components/WorkGrid";
import { Button } from "@/components/Button/Button";
import { HeroReveal } from "@/components/HeroReveal/HeroReveal";

/** Hand-written notes for the numbered theses (placeholders until the service list is final). */
const handNotes = ["пости, банери, розсилки", "плагіни й скрипти за клік", "воркшопи для редакцій"];

/** Two-digit footnote number: 1 → "01". */
function footnote(n: number) {
  return String(n).padStart(2, "0");
}

/** Key thesis with a highlighter mark and a small footnote-style number. */
function highlight(text: string, n: number) {
  return (
    <>
  <mark className="bg-accent text-ink box-decoration-clone">{text}</mark>
  <sup className="font-mono text-caption text-accent-ink">{footnote(n)}</sup>
    </>
  );
}

/** Numbered section label: "01 AI для медіа й команд". */
function SectionLabel({ n, children }: { n: number; children: ReactNode }) {
  return (
    <>
      <span className="border border-accent-ink px-2">{footnote(n)}</span>
      {children}
    </>
  );
}

const labelClass = "flex items-center gap-3 font-mono text-caption uppercase text-accent-ink";

/** Hand-drawn arrow from the design, pointing up-left at the title. */
function ScribbleArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 67.631 57.2131"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className="w-16"
    >
      <path d="M67.25 56.0225C42.25 48.0225 17.25 30.0225 1.25 2.02254M17.25 10.0225L1.25 2.02254V21.0225" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <HeroReveal>
        <section
          aria-labelledby="hero-title"
          className="mt-8 grid gap-8 md:mt-section md:grid-cols-12 md:gap-6"
        >
          <div className="relative flex flex-col items-start gap-6 md:col-span-8">
            <p data-reveal="label" className={labelClass}>
              <SectionLabel n={1}>AI для медіа й команд</SectionLabel>
            </p>
            <h1 id="hero-title" data-reveal="title" className="font-mono text-heading md:text-display">
              Автоматизую рутину медіа й команд з&nbsp;AI&#8209;агентами
            </h1>
            <p data-reveal="text" className="font-sans text-lead text-ink-muted">
              Рішення — за людьми, рутина — за агентами.
            </p>
            <div data-reveal="actions" className="flex flex-wrap gap-4">
              <Button size="lg" href="/contact">
                Розказати про задачу →
              </Button>
              <Button variant="secondary" size="lg" href="/work">
                Дивитись кейси
              </Button>
            </div>

            {/* Hand-written note: decorative, only where there is room for it. */}
            <div
              aria-hidden="true"
              data-reveal="text"
              className="pointer-events-none absolute left-4/5 top-1/3 hidden text-accent xl:block"
            >
              <ScribbleArrow />
              <span className="block rotate-4 whitespace-nowrap font-hand text-heading">
                це головне!
              </span>
            </div>
          </div>

          <Image
            data-reveal="media"
            src={portraitHero}
            alt="Чоловік у світлій лляній сорочці стоїть біля стіни з приколотими схемами процесів і помаранчевими стікерами"
            placeholder="blur"
            preload
            sizes="(min-width: 1224px) 340px, (min-width: 768px) 28vw, 100vw"
            className="aspect-portrait w-full object-cover md:col-span-4 md:w-5/6 md:justify-self-end"
          />
        </section>
      </HeroReveal>

      <section aria-labelledby="cases-title" className="mt-section flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="cases-title" className={labelClass}>
            <SectionLabel n={2}>Останні кейси</SectionLabel>
          </h2>
          <Button variant="secondary" href="/work">
            Усі роботи →
          </Button>
        </div>
        <WorkGrid limit={3} />
      </section>

      <section
        aria-labelledby="services-title"
        className="mt-section grid gap-8 md:grid-cols-12 md:gap-6"
      >
        <h2 id="services-title" className={`${labelClass} md:col-span-12`}>
          <SectionLabel n={3}>Що я роблю</SectionLabel>
        </h2>

        <div className="flex flex-col gap-8 md:col-span-8">
          {/* Manifesto: muted context, key theses in ink with a highlighter. */}
          <p className="font-sans text-statement text-ink-muted">
            Щодня команди витрачають години на те, що можна віддати машині.{" "}
            <span className="text-ink">
              Я налаштовую {highlight("агентів для контенту", 1)}, роблю{" "}
              {highlight("інструменти за один клік", 2)} і вчу{" "}
              {highlight("редакції працювати з AI", 3)}.
            </span>{" "}
            Людям лишається робота, яку може зробити тільки людина.
          </p>

          {/* Hand-written margin notes for the numbered theses, like notes pinned to a board. */}
          <ol className="flex flex-wrap gap-x-8 gap-y-2 font-hand text-lead text-accent-ink md:text-heading">
            {handNotes.map((note, index) => (
              <li key={note} className={index % 2 ? "rotate-1" : "-rotate-2"}>
                {footnote(index + 1)} — {note}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="about"
        aria-labelledby="about-title"
        className="mt-section grid scroll-mt-8 gap-8 md:grid-cols-12 md:gap-6"
      >
        <h2 id="about-title" className={`${labelClass} md:col-span-12`}>
          <SectionLabel n={4}>Про мене коротко</SectionLabel>
        </h2>
        <div className="flex flex-col gap-4 font-sans text-lead md:col-span-8">
          <p>
            Я починаю не з агентів, а з процесу: дивлюся, де команда щодня втрачає години на
            однакові дії.
          </p>
          <p className="text-ink-muted">
            Цю частину забирають агенти й інструменти за один клік. Рішення, перевірка й
            творча робота лишаються за людьми, а команду я вчу працювати з AI самостійно.
          </p>
          <div>
            <Button variant="secondary" href="/about">
              Більше про мене →
            </Button>
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="mt-section grid scroll-mt-8 gap-8 border border-line bg-surface p-6 md:p-8 lg:grid-cols-12 lg:gap-6"
      >
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <p className={labelClass}>
            <SectionLabel n={5}>Заявка</SectionLabel>
          </p>
          <h2 id="contact-title" className="font-mono text-heading">
            Розкажіть про задачу
          </h2>
          <p className="font-sans text-lead text-ink-muted">
            Можна без готового ТЗ: опишіть, який процес з&apos;їдає час і скільки людей у ньому.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
