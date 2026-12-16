import Image from "next/image";
import contactDesk from "@/assets/contact-desk.jpg";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { HeroReveal } from "@/components/HeroReveal/HeroReveal";

/**
 * Contact page, first screen: title and reply time, a taped photo, the channels card.
 * Below md everything stacks; from md text spans the row, photo 5 columns and card 7 under it;
 * from lg all three sit in one row: text 5, photo 3, card 4.
 */
export function ContactIntro() {
  return (
    <HeroReveal>
      <section
        id="contact-intro"
        aria-labelledby="contact-intro-title"
        className="mt-8 grid items-start gap-8 md:mt-section md:grid-cols-12 md:gap-6"
      >
        <div className="flex flex-col items-start gap-6 md:col-span-12 lg:col-span-5">
          <p data-reveal="label" className="flex items-center gap-3 font-mono text-caption uppercase text-accent-ink">
            <span className="border border-accent-ink px-2">01</span>
            На звʼязку
          </p>
          <h1 id="contact-intro-title" data-reveal="title" className="font-mono text-heading md:text-display">
            Контакти
          </h1>
          <p data-reveal="text" className="font-sans text-lead text-ink-muted">
            Розкажіть про проєкт або просто напишіть. Відповідаю протягом одного робочого дня
          </p>
          {/* Hand-written note pointing down to the form, like the notes on the home page. */}
          <p aria-hidden="true" data-reveal="text" className="-rotate-2 font-hand text-heading text-accent">
            можна без готового ТЗ ↓
          </p>
        </div>

        {/* Photo pinned like a sticker: frame, tape, slight tilt. */}
        <div data-reveal="media" className="relative w-5/6 justify-self-center rotate-2 border border-line bg-surface p-3 md:col-span-5 md:w-full lg:col-span-3">
          <span
            aria-hidden="true"
            className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 bg-accent"
          />
          <Image
            src={contactDesk}
            alt="Дерев'яний стіл у вечірньому світлі: конверти з листом, блокнот зі схемою процесу, олівець, чашка кави й помаранчеві стікери"
            placeholder="blur"
            sizes="(min-width: 1224px) 280px, (min-width: 1024px) 23vw, (min-width: 768px) 40vw, 85vw"
            className="aspect-portrait w-full object-cover"
          />
        </div>

        {/* No box of its own: the card stays a grid item and rises as one. */}
        <div data-reveal="actions" className="contents">
          <ContactChannels />
        </div>
      </section>
    </HeroReveal>
  );
}
