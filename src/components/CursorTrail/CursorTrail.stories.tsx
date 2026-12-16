import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CursorTrail } from "./CursorTrail";

const description = `
Слід за курсором: дрібні елементи з мови сайту вискакують біля курсора, трохи обертаються й падають донизу.
Ідея — демо GSAP Cursor Trail, але стриманіше, щоб не відволікати від кейсів.

### Параметри

| Пропс | Значення | За замовчуванням |
|---|---|---|
| \`gap\` | скільки пікселів має пройти курсор до наступного елемента; більше — рідше | \`160\` |

### Поведінка

- Шість елементів по черзі: помаранчевий стікер, мітка \`01\`, курсор логотипа, тег \`AI\`, галочка, рукописне «рутина». Одночасно на екрані не більше шести.
- Кожен зʼявляється за 0,4 с, падає на 96 px і зникає приблизно за секунду.
- Над полями форми слід вимикається, щоб не заважати набирати текст.
- Декор: \`aria-hidden\`, \`pointer-events: none\`, кліки проходять крізь нього.
- Лише миша чи трекпад: на сенсорних екранах і з \`prefers-reduced-motion: reduce\` нічого не відбувається.

### Токени

\`accent\`, \`accent-ink\`, \`ink\`, \`ink-muted\`, \`surface\`, \`font-mono\`, \`font-hand\`, \`text-caption\`, \`text-lead\`, відступ 2, розміри 3 і 6.

### Коли використовувати

- Один раз на весь сайт, у \`src/app/(site)/layout.tsx\`.

### Коли не використовувати

- Не додавай на окремі сторінки вдруге: два сліди подвоять кількість елементів.

### Як брати в код

\`\`\`tsx
import { CursorTrail } from "@/components/CursorTrail/CursorTrail";

<body>
  <CursorTrail />
  ...
</body>
\`\`\`

Поводьте мишею над полотном історії.
`;

const meta = {
  title: "Components/CursorTrail",
  component: CursorTrail,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: description } },
  },
  argTypes: {
    gap: { control: { type: "range", min: 80, max: 320, step: 20 } },
  },
  args: {
    gap: 160,
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-screen items-center justify-center bg-grid p-8">
        <p className="font-mono text-caption uppercase text-ink-muted">Поводьте мишею тут</p>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CursorTrail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
