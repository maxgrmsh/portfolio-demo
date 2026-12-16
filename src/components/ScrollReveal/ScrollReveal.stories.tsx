import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import workCover from "@/assets/work-cover-dashboard.jpg";
import { InfoCard } from "@/components/InfoCard/InfoCard";
import { ScrollReveal } from "./ScrollReveal";

const description = `
Поява під час скролу для всього, що нижче першого екрана. Кожен позначений елемент зʼявляється один раз,
коли доходить до 85% висоти екрана, за 0,5–0,8 с. Обгортка не додає власного блоку (\`display: contents\`).

### Параметри

| Пропс | Значення | За замовчуванням |
|---|---|---|
| \`children\` | секції з елементами, позначеними \`data-scroll\` | обовʼязковий |

### Позначки \`data-scroll\`

| Значення | Що це | Як зʼявляється | Тривалість |
|---|---|---|---|
| \`title\` | заголовок секції (текст мітки, \`h2\`) | по словах, знизу вгору | 0,55 с + 0,25 с на всі слова |
| \`line\` | лінія (\`h-px bg-line\`, \`hr\`) | малюється зліва направо | 0,8 с |
| \`text\` | абзац, кнопка, блок | піднімається на 32 px і проявляється | 0,7 с |
| \`items\` | список (рядки, картки \`InfoCard\`) | кожна дитина окремо, коли доходить до екрана; ті, що дійшли разом, — по черзі | 0,6 с, крок 0,12 с |
| \`sequence\` | сітка карток кейсів (\`WorkGrid\`) | коли сітка заходить в екран, усі картки по черзі, одна за одною; фото кожної розкривається разом із нею | 0,7 с, крок 0,2 с |
| \`media\` | рамка з фото (\`overflow-hidden\`) або картинка | розкривається згори вниз; фото в рамці збільшене до 1,12 і ковзає в ній за скролом, картинка без рамки трохи зсувається сама | 0,8 с |
| \`flow\` | текст кейса з Markdoc | кожна дитина за тегом: \`h2–h4\` як title, \`hr\` як line, \`ul/ol\` як items, картинка як media, решта як text | — |

### Стани

- **Клавіатура**: ще не показані елементи сховані лише прозорістю, тож посилання в них доступні з Tab; фокус прокручує до елемента, і той зʼявляється.
- **Звичайний**: до появи елемент прихований через CSS (\`[data-scroll-root] [data-scroll]\` у \`globals.css\`), тому не блимає.
- **Зменшений рух** (\`prefers-reduced-motion: reduce\`): кожна поява — лише проявлення на місці. Нічого не піднімається, лінії й фото проявляються замість малювання й розкриття, фото не рухаються за скролом.
- **Без JavaScript**: нічого не ховається. Якщо скрипт не запустився, елементи показуються через 3 с.
- **Кінець сторінки**: елементи, які не можуть піднятися до 85% екрана, зʼявляються, коли сторінку догорнуто донизу.

### Токени

Власних класів немає, лише \`contents\`. Рух — у \`src/lib/gsap.ts\` (ScrollTrigger, SplitText).

### Коли використовувати

- Усе нижче першого екрана на кожній сторінці та футер. Перший екран — \`HeroReveal\`.

### Як брати в код

\`\`\`tsx
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";

<ScrollReveal>
  <section>
    <h2 className="flex items-center gap-3">
      <span data-scroll="title">Підхід</span>
      <span aria-hidden="true" data-scroll="line" className="h-px grow bg-line" />
    </h2>
    <p data-scroll="text">Абзац</p>
    <ul data-scroll="items">…</ul>
  </section>
</ScrollReveal>
\`\`\`

Прогорніть полотно історії вниз.
`;

function Demo() {
  return (
    <ScrollReveal>
      <div className="flex flex-col gap-8">
        <p className="font-mono text-caption uppercase text-ink-muted">Прогорніть вниз ↓</p>
        <div className="h-screen" />
        <section className="flex flex-col gap-8">
          <h2 className="flex items-center gap-3 font-mono text-caption uppercase text-accent-ink">
            <span className="border border-accent-ink px-2">02</span>
            <span data-scroll="title">Підхід до роботи</span>
            <span aria-hidden="true" data-scroll="line" className="h-px grow bg-line" />
          </h2>
          <p data-scroll="text" className="font-sans text-statement text-ink-muted">
            Щодня команди витрачають години на те, що можна віддати машині.
          </p>
          <ul data-scroll="items" className="grid gap-6 md:grid-cols-3">
            {["Агенти для контенту", "Інструменти за один клік", "Навчання редакцій"].map((title, index) => (
              <li key={title}>
                <InfoCard number={String(index + 1).padStart(2, "0")} title={title} />
              </li>
            ))}
          </ul>
          <div data-scroll="media" className="aspect-cover w-full overflow-hidden rounded-card border border-line">
            <Image
              src={workCover}
              alt="Дашборд з графіками на моніторі"
              placeholder="blur"
              sizes="100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </section>
        <div className="h-screen" />
      </div>
    </ScrollReveal>
  );
}

const meta = {
  title: "Components/ScrollReveal",
  component: Demo,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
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
