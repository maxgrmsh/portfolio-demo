@AGENTS.md

# portfolio-demo

Сайт-портфоліо UI-дизайнера.

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4 (токени в блоці `@theme` у `src/app/globals.css`)
- GSAP з ScrollTrigger і `@gsap/react` (анімації)

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel деплоїть кожен пуш), тому перед пушем завжди питай мене.

## Токени

Єдине джерело значень: блок `@theme` у `src/app/globals.css`. Огляд у Storybook: `Foundations/Tokens` (`src/tokens/Tokens.mdx`). Стандартні палітра, розміри тексту, радіуси й шрифти Tailwind скинуті.

- Кольори: `canvas` (фон сторінки), `surface` (картки й поля), `line` (декоративні лінії й рамки карток), `accent` (заливки, іконки, великі декоративні елементи; не для дрібного тексту), `accent-ink` (акцентний текст на `canvas`/`surface`), `ink` (текст, темні заливки), `ink-muted` (другорядний текст; межа поля й кнопки без заливки), `danger` (текст і межа поля з помилкою).
- Текст на заливці `ink` — колір `canvas`; текст на заливці `accent` — колір `ink`.
- Шрифти: `font-mono` (Martian Mono 500/700: заголовки, меню, кнопки, мітки), `font-sans` (Geologica 400: основний текст), `font-hand` (Caveat 700: рукописні примітки). Підключення в `src/app/fonts.ts`, латиниця й кирилиця.
- Розміри тексту: `text-caption`, `text-body`, `text-lead`, `text-heading` (заголовки секцій, заголовок hero на вузькому екрані), `text-statement` (великий абзац Geologica 400, блок-маніфест), `text-display` (кожен разом із висотою рядка, трекінгом і жирністю).
- Макет: `max-w-page` (ширина контенту, поля `px-4`), `section` (проміжок між секціями: `mt-section`, `pb-section`), `bg-grid` (декоративна сітка фону, крок `--spacing-grid`), `animate-blink` (курсор логотипа, лише з `motion-safe:`).
- Радіуси: `rounded-control`, `rounded-card` (обидва 0, кути прямі).
- Пропорції: `aspect-cover` (21:8, обкладинка кейса), `aspect-portrait` (5:6, портрет).
- Відступи: тільки 8, 12, 16, 24, 32 px, тобто 2, 3, 4, 6, 8 у класах, і іменований `section` для проміжків між секціями.
- Сторінки: головна (`src/app/(site)/page.tsx`) зібрана з компонентів `Navigation`, `Button`, `WorkCard` на токенах; блок «Останні кейси» на ній — перші три кейси за Order.

## Компоненти

Кожен компонент лежить у `src/components/<Назва>/` разом з історією `<Назва>.stories.tsx` (одна історія `Playground` з Controls і сторінка Docs).

- **Button** (`src/components/Button/Button.tsx`, Storybook: `Components/Button`). Пропси: `variant` (`primary` — заливка `accent`, текст `ink`; `secondary` — без заливки, межа `ink-muted`), `size` (`md`, `lg`), `disabled` (через `aria-disabled`, кнопка лишається у фокусі), `disabledReason` (пояснення під кнопкою, звʼязане через `aria-describedby`), `href` (робить кнопку посиланням `next/link`). Hover: заливка `ink`, текст `canvas`. Фокус: контур `ink`. Натискання: стискається до 97%. Переходи 200 мс.
- **FormField** (`src/components/FormField/FormField.tsx`, Storybook: `Components/FormField`). Поле форми з підписом над ним, однорядкове (`<input>`) або багаторядкове (`<textarea>`). Пропси: `label`, `multiline` (`<textarea>` для повідомлення, розтягується лише по вертикалі), `rows` (висота `textarea`, за замовчуванням 5), `type` (`text`, `email`, `tel`, `url`; лише однорядкове), `defaultValue`, `placeholder`, `autoComplete`, `hint` (підказка `ink-muted` під полем, звʼязана через `aria-describedby`; поки є помилка, замість неї текст помилки), `error` (межа `danger`, `aria-invalid`), `errorText` (іконка й текст `danger` під полем, звʼязані через `aria-describedby`; перед текстом візуально прихований префікс «Помилка:», клас `sr-only`), `disabled` (атрибут `disabled`, фон і межа `line`), `id` (власний id для посилань зі зведення помилок, текст помилки отримує `<id>-error`, підказка — `<id>-hint`; без нього id створюється автоматично). Межа `ink-muted`, hover і фокус — `ink`; у фокусі фон `canvas`, підпис `accent-ink`. Переходи 200 мс. Фон і колір тексту задаються лише в класах станів, щоб не конфліктували.
- **Navigation** (`src/components/Navigation/Navigation.tsx`, Storybook: `Components/Navigation`). Пункти меню з активним станом. Пропси: `items` (`{ label, href }`, за замовчуванням Роботи, Про мене, Контакти), `activeHref` (активний пункт: текст і лінія `accent-ink`, `aria-current="page"`; без пропса визначається за адресою сторінки через `usePathname`, включно з вкладеними сторінками; `""` вимикає), `label`. Hover пункту — `accent-ink`, фокус — контур `ink`. Нижче `md` згортається в `Button` «Меню»; список відкривається поверх контенту (`absolute`, фон `surface`), закривається Escape, кліком поза меню або вибором пункту.
- **WorkCard** (`src/components/WorkCard/WorkCard.tsx`, Storybook: `Components/WorkCard`). Клікабельна картка кейса. Пропси: `title`, `description`, `href`, `cover` (імпорт із `src/assets` або обкладинка кейса з Keystatic `{ src, width, height }` від `getWorkCards()`; розмите прев'ю лише в імпортованих; без `cover` — порожня рамка `surface`), `coverAlt`. Обкладинка `aspect-cover`, кути `rounded-card`. Hover і фокус: назва `accent-ink`, рамка обкладинки `ink`, фото збільшується до 105%. Фокус ще й контур `ink` навколо всієї картки. Натискання: 99%.
- **InfoCard** (`src/components/InfoCard/InfoCard.tsx`, Storybook: `Components/InfoCard`). Некликабельна інформаційна картка для переліків без окремих сторінок (напрями, послуги, проєкти). Пропси: `title` (заголовок `h3`), `number` (номер над назвою `accent-ink`), `description` (опис `ink-muted`), `note` (рукописна примітка `font-hand`, `accent-ink`, притиснута донизу); усі, крім `title`, необовʼязкові. Фон `surface`, рамка `line`, кути `rounded-card`, розтягується на висоту комірки сітки. Hover і фокусу немає. Якщо за пунктом є сторінка — `WorkCard`.

Картинки компонентів лежать у `src/assets` і імпортуються в код. Після додавання нового файлу компонента перезапусти `npm run storybook`, інакше Storybook може не підхопити його класи.

## Анімації (GSAP)

**Перед будь-якою роботою з рухом** (поява, скрол, hover/фокус/натискання, перехід між сторінками, ефекти за курсором) застосовуй скіл проєкту `site-motion` (`.claude/skills/site-motion/SKILL.md`). Там правила й причини: де код і `"use client"`, поява при скролі й сітка кейсів, мікровзаємодії на Tailwind, перехід через `ViewTransition`, зменшений рух, тривалості, правило «після переходу й повернення все видно» і як перевіряти. Він доповнює скіли `gsap-*` (API GSAP), а не повторює їх. Змінилися правила руху — онови і скіл, і цей розділ.

- Для руху на сайті використовуємо GSAP (`gsap`, `@gsap/react`, плагін ScrollTrigger). Інших бібліотек анімацій і CSS-анімацій для появи блоків не додаємо; винятки — `animate-blink` з токенів і перехід між сторінками (нижче).
- Єдина точка входу: `src/lib/gsap.ts`. Він реєструє ScrollTrigger і `useGSAP`, задає спільні тривалість і плавність (`gsap.defaults`) і медіазапити `motionQuery`. Імпортуй `gsap`, `ScrollTrigger`, `useGSAP` лише звідти, не з `gsap` напряму. Там же спільні помічники: `fontsReady` (чекає шрифтів перед розбиттям тексту, щоб слова не перескакували) і `splitWords` (SplitText по словах, `&nbsp;` не розриває).
- Код анімацій живе в клієнтських компонентах-обгортках (`"use client"`) у `src/components/<Назва>/` з історією в Storybook, як інші компоненти. Сторінки й серверні компоненти (`WorkGrid` тощо) лишаються серверними й лише загортають свій вміст в обгортку.
- Лише через `useGSAP` зі `scope` (ref на корінь обгортки); без `useEffect` і без селекторів поза scope. Прибирання при демонтажі робить `useGSAP`.
- **Зменшений рух** (`prefers-reduced-motion: reduce`, люди вимикають анімації в налаштуваннях системи, бо рух їм шкодить): сайт не рухається, але плавне проявлення лишається. Дозволено лише прозорість (`opacity`): поява блоків, слів, рядків, карток і фото як проявлення, crossfade між сторінками, переходи кольорів. Заборонено: зсуви (`x`, `y`, `translate`), масштаб (`scale`, `scaleX`), обертання, розкриття `clip-path`, рух за скролом чи курсором, інерція. Як робити:
  - GSAP: `gsap.matchMedia().add({ ok: motionQuery.ok, reduce: motionQuery.reduce }, …)`, у гілці `reduce` той самий порядок появи, але зсув 0, а лінії й фото проявляються замість малювання й розкриття (`HeroReveal`, `ScrollReveal`: параметр `calm`). Ефекти, що є лише рухом (`CursorTrail`), працюють тільки з `motionQuery.ok`/`motionQuery.pointer`.
  - Tailwind: масштаб і зсув у станах — лише з `motion-safe:` (`motion-safe:active:scale-97`, `motion-safe:group-hover:scale-105`); кольори й контур фокусу — без умов.
  - Перехід між сторінками: crossfade лишається, а анімація груп `::view-transition-group(*)` (зміна розміру й місця) вимкнена в `@media (prefers-reduced-motion: reduce)`.
  - Новий рух — одразу продумай, як він виглядає зі зменшеним рухом, і перевір обидва варіанти.
- Вміст має бути видимим без JavaScript. Початковий стан окремих елементів (прозорість, зсув) задає GSAP (`fromTo`), а не класи в розмітці. Виняток — корінь першого екрана `[data-hero]`: його ховає CSS у `globals.css` лише в `@media (scripting: enabled)` (і зі зменшеним рухом теж: там він проявляється), щоб серверний HTML не блимав до анімації; якщо скрипт не запустився, CSS показує екран через 3 с. Так само CSS ховає `[data-scroll-root] [data-scroll]` (елементи `ScrollReveal`) з тим самим запобіжником 3 с.
- Анімуємо `opacity`, трансформації (`x`, `y`, `scale`) і `clip-path` для розкриття фото, не розміри й відступи.
- Стани наведення, фокусу й натискання — лише Tailwind, без GSAP: `transition`/`transition-all`/`transition-colors`, `duration-200` (фото — `duration-300`), `ease-out`, без значень у дужках. Контур фокусу завжди є з товщиною 0 (`outline-0 outline-offset-0`) і плавно виростає на `focus-visible:outline-2 focus-visible:outline-offset-2`. Натискання: кнопка `motion-safe:active:scale-97`, картка кейса `motion-safe:active:scale-99`. Масштаб на hover — на окремій обгортці, не на елементі, який рухає GSAP (фото `WorkCard`).
- **Перехід між сторінками сайту** — легкий crossfade через React `<ViewTransition default="page-fade">` навколо `<main>` у `(site)/layout.tsx` (View Transitions API, налаштувань Next не треба). CSS у `globals.css`: `::view-transition-old/new(.page-fade)`, лише прозорість, 250 мс, `ease-out`; кліки під час переходу проходять на нову сторінку (`::view-transition { pointer-events: none }`); зі зменшеним рухом лишається лише crossfade, без зміни розміру й місця груп. Шапка й футер не анімуються окремо. Без підтримки в браузері сторінки просто змінюються. Адмінка `/keystatic` має власний кореневий layout без `globals.css`, тож переходу там немає; не додаємо.
- **HeroReveal** (`src/components/HeroReveal/HeroReveal.tsx`, Storybook: `Components/HeroReveal`). Поява першого екрана на кожній сторінці. Обгортка без власного блоку (`display: contents`). Елементи всередині позначаються `data-reveal`: `label` (мітка), `title` (`h1`, по словах через SplitText, після появи розмітка повертається), `text` (абзаци й рукописні примітки), `actions` (обгортка: кожна її дитина — кнопка чи картка — зʼявляється окремо; щоб не ламати сітку, обгортка може мати клас `contents`), `media` (фото розкривається згори вниз). Відсутні частини пропускаються. Увесь вихід — до 1,5 с: якщо таймлайн довший, він прискорюється. Нова сторінка — загорни її перший екран у `HeroReveal` і познач елементи.
- **ScrollReveal** (`src/components/ScrollReveal/ScrollReveal.tsx`, Storybook: `Components/ScrollReveal`). Поява під час скролу для всього нижче першого екрана на кожній сторінці й футера. Обгортка без власного блоку (`display: contents`). Елементи позначаються `data-scroll`: `title` (по словах, потім розмітка повертається), `line` (лінія малюється зліва направо; лінії робимо окремими елементами `h-px bg-line`, а не `border`), `text` (абзац, кнопка, блок: підйом на 32 px і поява), `items` (кожна дитина окремо, по черзі, через `ScrollTrigger.batch`), `sequence` (коли блок заходить в екран, усі діти по черзі з кроком 0,2 с, фото `media` всередині розкривається разом зі своєю карткою; так зʼявляється сітка кейсів `WorkGrid` на `/work` і на головній), `media` (фото розкривається згори вниз, потім трохи рухається за скролом: фото в рамці з `overflow-hidden` збільшене до 1,12 і ковзає в ній, картинка без рамки зсувається сама), `flow` (текст кейса: дитина за тегом). Ховає лише `opacity` (не `visibility`), щоб ще не показані посилання лишалися доступні з клавіатури. Кожна поява 0,5–0,8 с, один раз (`once`), старт — верх елемента на 85% екрана; те, що вже на екрані при відкритті сторінки, зʼявляється одразу, а низ сторінки — коли догорнуто донизу (функція `START`; `clamp()` не беремо: з ним видиме при завантаженні лишалося прихованим, поки не прокрутиш). Обгортки: секції під hero на сторінках і футер у `(site)/layout.tsx`. Елементи всередині `HeroReveal` не позначаємо. `WorkCard` уже має `data-scroll="media"` на рамці обкладинки: поза `ScrollReveal` позначка нічого не робить. Якщо висота сторінки змінюється (надіслана форма), позиції тригерів перераховуються самі (`ResizeObserver`). Нова секція — загорни сторінку нижче hero в `ScrollReveal` і познач елементи.
- **CursorTrail** (`src/components/CursorTrail/CursorTrail.tsx`, Storybook: `Components/CursorTrail`). Слід за курсором за мотивами демо GSAP Cursor Trail, стриманий: раз на `gap` px руху (за замовчуванням 160) біля курсора вискакує один із шести елементів сайту (стікер `accent`, мітка `01`, курсор логотипа, тег `AI`, галочка, рукописне «рутина»), трохи обертається, падає на 96 px і зникає приблизно за секунду. Лише миша чи трекпад і без reduced motion (`motionQuery.pointer`), над полями форми вимкнений, `aria-hidden`, кліків не ловить. Підключений один раз — останнім у `body` в `(site)/layout.tsx`: над контентом, під відкритим мобільним меню (`z-10`).
- **DragBoard** (`src/components/DragBoard/DragBoard.tsx`, Storybook: `Components/DragBoard`). Дошка, елементи якої можна тягати мишею чи пальцем і кидати (Draggable з InertiaPlugin, межі — дошка). Елементи — діти з `position: absolute` і `data-drag`; початкове місце задають `left-*`/`top-*`, нахил — `rotate-*`. Узятий елемент вирівнюється, збільшується до 1,06 і стає нагору; відпущений нахиляється знову (±3°). Пропси: `className` (розмір, за замовчуванням `aspect-portrait w-full`), `hint` (підказка під дошкою), `resetLabel` (кнопка `Button` `secondary`, що повертає все на місця). Зі зменшеним рухом тягати можна (елемент рухається лише за пальцем чи мишею), але без інерції, збільшення й плавних переходів. Фон `surface` із `bg-grid`, рамка `line`. Перетягування недоступне з клавіатури, тож важливий вміст на дошці має бути звичайним текстом (список), а графіка — `aria-hidden`.
- Блок «Що я роблю» на головній: маніфест (`md:col-span-7`) і дошка `ServicesBoard` (`src/components/sections/ServicesBoard.tsx`, `md:col-span-5`) — три напрями як нотатки-список, плюс схема процесу, тег `AI`, штамп «✓ без рутини», рукописна стрілка й курсор логотипа.
- `CursorTrail` вимкнений над полями форми й над елементами `data-drag`.
- Скіли GSAP для агентів лежать у `.agents/skills/gsap-*` (посилання в `.claude/skills/`), версія зафіксована в `skills-lock.json`. Скіл `site-motion` — наш власний, лежить прямо в `.claude/skills/site-motion/` (не в `.agents`, бо той каталог керується `npx skills` і `skills-lock.json`).

## Правила

- Усе будується тільки з токенів. Заборонено: hex і rgb у компонентах, стандартні класи Tailwind поза системою (`text-white`, `bg-black`, `text-sm`), значення в квадратних дужках (`p-[13px]`), відступи поза набором.
- Tailwind не повідомляє про невідомий клас, тому після кожної зміни перевіряй, що в коді немає класів, яких немає в `@theme`.
- Змінився `@theme`: онови `Foundations/Tokens` і перезапусти `npm run dev`.
- Компоненти й токени переглядаємо тільки в Storybook (`npm run storybook`), тимчасових сторінок на сайті не створюємо.
- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють.
- Сторінки сайту кладемо в `src/app/(site)/`. Кореневих layout два: сайту (`(site)/layout.tsx`) і адмінки (`(admin)/layout.tsx`); спільного `src/app/layout.tsx` немає й не додаємо.

## CMS (Keystatic)

- Конфіг: `keystatic.config.ts` у корені проєкту. Режим залежить від запуску:
  - продакшн-збірка (живий сайт на Vercel) — GitHub-режим, репозиторій `maxgrmsh/portfolio-demo`: кожне збереження — коміт одразу в `main`, Vercel його деплоїть. Гілок в адмінці не створюємо;
  - `npm run dev` — локальний режим, правки йдуть у файли проєкту;
  - `NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev` — GitHub-режим локально, лише щоб створити GitHub App з екрана налаштування Keystatic (адмінку відкривати на `http://127.0.0.1:3000/keystatic`, для цього в `next.config.ts` є `allowedDevOrigins: ["127.0.0.1"]`).
- Змінні GitHub-режиму: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`. Keystatic записує їх у `.env` після створення GitHub App; на Vercel їх треба додати в Environment Variables. Без них збірка проходить (обробник `src/app/api/keystatic/` створюється при першому запиті), але адмінка на живому сайті не працює.
- Адмінка: `/keystatic` (`npm run dev`), код у `src/app/(admin)/keystatic/`, API — `src/app/api/keystatic/`. Інтерфейс і підказки полів — англійською, простою мовою. Стилі й токени сайту на адмінку не поширюються.
- Колекція «Work»: кейси в `src/content/work/<slug>.mdoc` (поля зверху, текст кейсу нижче).
- Картинки кейсів: `public/images/work/<slug>/`. Теку зі slug Keystatic додає сам. Це виняток із правила про `src/assets`.
- Сторінки кейсів: `src/app/(site)/work/[slug]/page.tsx`, по одній на кожен кейс без позначки Draft (чернетка дає 404). Дані читає `src/lib/work.ts` (`createReader` з `@keystatic/core/reader`) прямо з файлів у будь-якому режимі: на живому сайті кожне збереження в адмінці — коміт, Vercel перезбирає сайт. Читання загорнуте в `"use cache"` з `cacheLife("max")`.
- Текст кейсу (Markdoc) рендерить `CaseContent.tsx` поруч зі сторінкою: класи для кожного тегу в `tagClasses`, лише токени. Розміри картинок беруться з файлів (`image-size`). Новий тип блоку в тексті кейсу — додай його класи в `tagClasses`.
- Якщо кейсів без Draft немає, `generateStaticParams` повертає заглушку `__no-cases__` (з Cache Components порожній список ламає збірку).
- Сітка карток кейсів — `src/app/_components/WorkGrid.tsx` (`"use cache"`, дані з `getWorkCards()` у `src/lib/work.ts`): на сторінці «Роботи» (`src/app/(site)/work/page.tsx`) усі кейси без Draft, на головній `limit={3}`. Порядок — поле Order.
- Превʼю чернеток (Next.js Draft Mode). Кнопка Preview в адмінці (`previewUrl` колекції Work) відкриває `/api/preview/start?slug=<slug>`. На живому сайті превʼю вмикається лише з cookie `keystatic-gh-access-token` (її ставить Keystatic після входу) і лише якщо цей токен має право запису в репозиторій; окремого токена немає. Локально в local-режимі вхід не потрібен.
- У превʼю сторінка кейса читає `main` з GitHub через `createGitHubReader` (`src/lib/preview.ts`, `getPreview()`), без кешу, тож видно чернетки й зміни ще до деплою. Картинки, яких ще немає в деплої, віддає `/api/preview/image/...` з GitHub. Сітки на головній і `/work` у превʼю показують лише опубліковане.
- Плашка превʼю з кнопкою «Вийти з превʼю» — `src/app/_components/PreviewBanner.tsx` у `(site)/layout.tsx`; вихід — Server Action `exitPreview` (`src/app/actions/preview.ts`), веде на `/work`. Без превʼю все як раніше: опубліковане береться з кешу, чернеток не видно. Cookies читаються лише коли превʼю ввімкнене, інакше сторінки перестали б бути статичними.
- Репозиторій публічний: чернетки (`draft: true`) можна прочитати на GitHub, на сайті — лише в превʼю.
- `outputFileTracingIncludes` у `next.config.ts` кладе файли кейсів і картинки поруч із серверним кодом для `/`, `/work` і `/work/*`. Нова сторінка, що читає кейси, — додай її туди.

## Форма заявки

- Блок «Заявка» (`#contact`) на головній, форма — `src/app/_components/ContactForm.tsx` (`useActionState`, поля `FormField`, зведення помилок, пастка для ботів `hp_check`).
- Серверна функція (Server Action): `src/app/actions/contact.ts`, `submitContact`. Перевіряє поля й пастку, потім надсилає лист через Resend (`resend.emails.send()`, простий текст, `replyTo` — пошта відвідувача). Клієнт Resend створюється всередині функції.
- Ключ — у змінній `RESEND_API_KEY`, пошта отримувача — у `CONTACT_EMAIL` (з `onboarding@resend.dev` це має бути пошта, на яку зареєстровано Resend). Обидві змінні — у `.env.local` локально і в Environment Variables на Vercel.
- Будь-який збій (немає змінної, виняток, `error` у відповіді Resend) — повідомлення про збій над формою, введене лишається; помилка йде в `console.error` без ключа.
- Файли `.env*` не відкриваємо й не читаємо, ключі в код не пишемо. `.env*` є в `.gitignore`.

## Посилання

- План сайту: [docs/site-plan.md](docs/site-plan.md)
- Спільне для всіх сторінок (шапка, футер, обгортка): [docs/layout.md](docs/layout.md)
