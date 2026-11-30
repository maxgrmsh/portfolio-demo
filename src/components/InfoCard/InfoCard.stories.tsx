import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { InfoCard } from "./InfoCard";

const description = `
Некликабельна інформаційна картка для переліків: напрями роботи, послуги, проєкти без окремої сторінки.
Номер, назва, опис і рукописна примітка на фоні \`surface\` з рамкою \`line\`.

### Параметри

| Пропс | Значення | За замовчуванням |
|---|---|---|
| \`title\` | назва картки, заголовок \`h3\` | обовʼязковий |
| \`number\` | номер над назвою, наприклад \`01\` | немає, номер не показується |
| \`description\` | один-два рядки під назвою | немає, опис не показується |
| \`note\` | рукописна примітка внизу картки | немає, примітка не показується |

### Варіанти і стани

- **default**: рамка \`line\`, фон \`surface\`, кути \`rounded-card\`. Номер \`accent-ink\` (\`font-mono\`, \`text-caption\`), назва \`ink\` (\`font-mono\`, \`text-lead\`), опис \`ink-muted\` (\`font-sans\`, \`text-body\`), примітка \`accent-ink\` (\`font-hand\`, \`text-lead\`).
- Номер, опис і примітка необовʼязкові: порожній рядок у Controls прибирає їх із картки.
- Картка розтягується на висоту комірки сітки, примітка притискається донизу: картки в одному рядку однакові.
- Hover і focus немає: картка не посилання і не кнопка.

### Токени

\`surface\`, \`line\`, \`ink\`, \`ink-muted\`, \`accent-ink\`, \`rounded-card\`, \`font-mono\`, \`font-sans\`, \`font-hand\`, \`text-caption\`, \`text-body\`, \`text-lead\`, відступи 3, 6.

### Коли використовувати

- Перелік із 2–4 пунктів у сітці (3 в рядок на широкому екрані, по одному на вузькому).
- Коли за пунктом немає окремої сторінки.

### Коли не використовувати

- Якщо за пунктом є сторінка кейса: тоді \`WorkCard\`, уся картка якого посилання.
- Не клади всередину кнопки чи посилання: картка задумана як текстовий блок.

### Як брати в код

\`\`\`tsx
import { InfoCard } from "@/components/InfoCard/InfoCard";

<ul className="grid gap-6 md:grid-cols-3">
  <li>
    <InfoCard number="01" title="Агенти для контенту" note="пости, банери, розсилки" />
  </li>
</ul>
\`\`\`
`;

const meta = {
  title: "Components/InfoCard",
  component: InfoCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    title: { control: "text" },
    number: { control: "text" },
    description: { control: "text" },
    note: { control: "text" },
  },
  args: {
    number: "01",
    title: "Агенти для контенту",
    description: "Налаштовую агентів, які готують чернетки, а людина їх перевіряє.",
    note: "пости, банери, розсилки",
  },
  decorators: [
    (Story) => (
      <div className="max-w-page p-6">
        <div className="grid gap-6 md:grid-cols-3">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof InfoCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
