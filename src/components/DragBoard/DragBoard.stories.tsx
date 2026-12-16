import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DragBoard } from "./DragBoard";

const description = `
Дошка з елементами, які можна перетягувати мишею чи пальцем і «кидати»: елемент ковзає за інерцією
й зупиняється в межах дошки. Узятий елемент вирівнюється, трохи збільшується й піднімається над іншими,
відпущений — знову трохи нахиляється. Кнопка під дошкою повертає все на місця.

### Параметри

| Пропс | Значення | За замовчуванням |
|---|---|---|
| \`children\` | елементи дошки з \`position: absolute\`; ті, що тягаються, — з \`data-drag\` | обовʼязковий |
| \`className\` | розмір дошки | \`aspect-portrait w-full\` |
| \`hint\` | підказка під дошкою | «Елементи на дошці можна перетягувати» |
| \`resetLabel\` | текст кнопки скидання | «Скинути дошку» |

### Стани

- **Звичайний**: фон \`surface\` із сіткою \`bg-grid\`, рамка \`line\`, кути \`rounded-card\`. Курсор \`grab\`, під час перетягування \`grabbing\`.
- **Перетягування**: елемент без нахилу, масштаб 1,06, над іншими. Після відпускання — інерція й легкий нахил (±3° від початкового).
- **Зменшений рух** (\`prefers-reduced-motion: reduce\`): перетягувати можна, елемент рухається лише за пальцем чи мишею. Без інерції, без збільшення взятого елемента, нахил і скидання — одразу.
- **Без JavaScript**: елементи просто лежать на своїх місцях.

### Токени

\`surface\`, \`line\`, \`ink-muted\`, \`rounded-card\`, \`bg-grid\`, \`font-mono\`, \`text-caption\`, відступ 4. Кнопка — \`Button\` \`secondary\`.

### Коли використовувати

- Декоративний інтерактивний блок, де елементи не мають певного порядку: нотатки, стікери, графіка.

### Коли не використовувати

- Для важливого вмісту, який треба прочитати в певному порядку: перетягування доступне лише мишею чи пальцем, не з клавіатури.

### Як брати в код

\`\`\`tsx
import { DragBoard } from "@/components/DragBoard/DragBoard";

<DragBoard>
  <span data-drag="" className="absolute left-6 top-6 -rotate-3 bg-accent p-3 font-hand text-lead">
    стікер
  </span>
</DragBoard>
\`\`\`

Початкове місце — класи \`left-*\`/\`top-*\`, нахил — \`rotate-*\`.
`;

const meta = {
  title: "Components/DragBoard",
  component: DragBoard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    hint: { control: "text" },
    resetLabel: { control: "text" },
    className: { control: false },
    children: { control: false },
  },
  args: {
    hint: "Елементи на дошці можна перетягувати",
    resetLabel: "Скинути дошку",
    children: (
      <>
        <span data-drag="" className="absolute left-6 top-6 w-1/2 -rotate-3 cursor-grab bg-accent p-3 font-hand text-lead text-ink">
          пости, банери, розсилки
        </span>
        <span data-drag="" className="absolute right-6 top-1/3 w-1/2 rotate-2 cursor-grab border border-line bg-canvas p-3 font-hand text-lead text-ink">
          плагіни й скрипти за клік
        </span>
        <span data-drag="" className="absolute bottom-8 left-6 w-1/2 -rotate-1 cursor-grab bg-ink p-3 font-hand text-lead text-canvas">
          воркшопи для редакцій
        </span>
        <span data-drag="" className="absolute left-1/2 top-1/2 -rotate-6 cursor-grab border border-ink-muted bg-surface px-2 font-mono text-caption text-ink">
          AI
        </span>
        <span data-drag="" className="absolute left-1/3 top-1/4 h-6 w-3 rotate-12 cursor-grab bg-accent" />
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="grid max-w-page gap-6 p-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof DragBoard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
