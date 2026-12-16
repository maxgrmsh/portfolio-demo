import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import portraitHero from "@/assets/portrait-hero.jpg";
import { Button } from "@/components/Button/Button";
import { HeroReveal } from "./HeroReveal";

const description = `
Поява першого екрана сторінки. Елементи виходять по черзі: мітка, заголовок по словах, текст, кнопки,
потім фото розкривається згори вниз. Увесь вихід — до 1,5 секунди: довгий заголовок не затягує появу,
а прискорює її.

Обгортка не додає власного блоку (\`display: contents\`), тож не ламає сітку чи flex. Що й коли
показувати, вона знаходить за атрибутом \`data-reveal\` на елементах усередині.

### Параметри

| Пропс | Значення | За замовчуванням |
|---|---|---|
| \`children\` | перший екран з елементами, позначеними \`data-reveal\` | обовʼязковий |

### Позначки \`data-reveal\`

| Значення | Що це | Як зʼявляється |
|---|---|---|
| \`label\` | мітка секції (\`01 Кейси\`) | проявляється й піднімається |
| \`title\` | заголовок \`h1\` | по словах, після появи розмітка повертається до звичайної |
| \`text\` | абзаци, рукописні примітки | по черзі, проявляються й піднімаються |
| \`actions\` | обгортка кнопок або картки (може мати клас \`contents\`) | кожна дитина окремо |
| \`media\` | фото або рамка з фото | розкривається згори вниз (\`clip-path\`) |

Немає якоїсь частини — її крок пропускається без паузи. Неозначені елементи зʼявляються разом з екраном.

### Стани

- **Звичайний**: до появи екран прихований через CSS (\`[data-hero]\` у \`globals.css\`), тому не блимає.
- **Зменшений рух** (\`prefers-reduced-motion: reduce\`): той самий порядок, але лише проявлення: нічого не піднімається, слова заголовка проявляються на місці, фото проявляється замість розкриття.
- **Без JavaScript**: нічого не ховається. Якщо скрипт не запустився, екран показується через 3 с.

### Токени

Власних класів немає, лише \`contents\`. Рух — у \`src/lib/gsap.ts\` (GSAP, SplitText).

### Коли використовувати

- Перший екран кожної сторінки, один раз на сторінку.

### Коли не використовувати

- Блоки нижче першого екрана: для появи під час скролу буде окремий компонент.

### Як брати в код

\`\`\`tsx
import { HeroReveal } from "@/components/HeroReveal/HeroReveal";

<HeroReveal>
  <section className="grid gap-8 md:grid-cols-12">
    <div className="flex flex-col items-start gap-6 md:col-span-8">
      <p data-reveal="label">01 Кейси</p>
      <h1 data-reveal="title">Роботи</h1>
      <p data-reveal="text">Опис</p>
      <div data-reveal="actions" className="flex gap-4">
        <Button href="/contact">Написати</Button>
      </div>
    </div>
    <Image data-reveal="media" src={photo} alt="..." />
  </section>
</HeroReveal>
\`\`\`

Змініть будь-яке поле в Controls, щоб програти появу знову.
`;

type PlaygroundArgs = {
  label: string;
  title: string;
  text: string;
  withButtons: boolean;
  withPhoto: boolean;
};

function Demo({ label, title, text, withButtons, withPhoto }: PlaygroundArgs) {
  return (
    <HeroReveal>
      <section className="grid gap-8 md:grid-cols-12 md:gap-6">
        <div className="flex flex-col items-start gap-6 md:col-span-8">
          <p data-reveal="label" className="flex items-center gap-3 font-mono text-caption uppercase text-accent-ink">
            <span className="border border-accent-ink px-2">01</span>
            {label}
          </p>
          <h1 data-reveal="title" className="font-mono text-heading md:text-display">
            {title}
          </h1>
          <p data-reveal="text" className="font-sans text-lead text-ink-muted">
            {text}
          </p>
          {withButtons && (
            <div data-reveal="actions" className="flex flex-wrap gap-4">
              <Button size="lg" href="/contact">
                Розказати про задачу →
              </Button>
              <Button variant="secondary" size="lg" href="/work">
                Дивитись кейси
              </Button>
            </div>
          )}
        </div>
        {withPhoto && (
          <Image
            data-reveal="media"
            src={portraitHero}
            alt="Чоловік у світлій лляній сорочці стоїть біля стіни зі схемами процесів"
            placeholder="blur"
            sizes="(min-width: 768px) 28vw, 100vw"
            className="aspect-portrait w-full object-cover md:col-span-4 md:w-5/6 md:justify-self-end"
          />
        )}
      </section>
    </HeroReveal>
  );
}

const meta = {
  title: "Components/HeroReveal",
  component: Demo,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    label: { control: "text" },
    title: { control: "text" },
    text: { control: "text" },
    withButtons: { control: "boolean" },
    withPhoto: { control: "boolean" },
  },
  args: {
    label: "AI для медіа й команд",
    title: "Автоматизую рутину медіа й команд з AI‑агентами",
    text: "Рішення — за людьми, рутина — за агентами.",
    withButtons: true,
    withPhoto: true,
  },
  // A new key on every change remounts the component, so the entrance plays again.
  render: (args) => <Demo key={JSON.stringify(args)} {...args} />,
  decorators: [
    (Story) => (
      <div className="max-w-page p-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
