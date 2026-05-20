# SPECIFICATION.md

## Сайт для Сертифікованого коуча, який створює простір довіри та опори.

Односторінковий сайт для коуча Тетяни Гороховської. Головна мета — чітко показати інтерактивність карток і максимально скоротити шлях до кнопки запису на консультацію.

## Індекс документації

| Файл | Зміст |
|---|---|
| `docs/PRODUCT.md` | Бренд, користувачі, тон, anti-references, стратегічні принципи |
| `docs/DESIGN.md` | Токени кольорів, типографіка, тіні, спейсинг, компоненти |
| `docs/spec/BRAND_DIRECTION.md` | Емоційна естетика, візуальні референси, чого уникати |
| `docs/spec/HEADER_DIRECTION.md` | Хедер: візуальний напрям + контент |
| `docs/spec/SITE_STRUCTURE.md` | Карта блоків, психологічний флоу |
| `docs/spec/PRODUCTS.md` | Продуктова лінійка з цінами |
| `docs/spec/INTERACTIONS.md` | Hover/tap стани по блоках |
| `docs/spec/ANIMATIONS.md` | Scroll-анімації, loading/skeleton states |
| `docs/spec/FORM.md` | Форма запису: поля, стани, мікрокопі, success state |
| `docs/spec/COPY.md` | Голос і тон, пунктуація, CTA, заборонені фрази, meta |
| `docs/spec/PHOTOGRAPHY.md` | Art direction для фото: stock-критерії, обробка, фотосесія |
| `docs/spec/FAQ.md` | Контент блоку FAQ |

## Архітектурні конвенції

### Mock data — весь контент через дані

**Правило: жодного хардкоду тексту в шаблонах.**

Весь контент (заголовки, підзаголовки, тексти карток, питання, відповіді, ціни, FAQ, відгуки) — виключно з data-файлів у `src/data/`.

```
src/data/
  hero.ts          — заголовок, підзаголовок, CTA
  questions.ts     — блок 3: інтерактивні питання + відповіді
  results.ts       — блок 4: 7 карток результатів (іконка, заголовок, текст)
  process.ts       — блок 5: before/after картки
  products.ts      — блок 7: формати роботи з цінами
  testimonials.ts  — відгуки / кейси
  faq.ts           — питання і відповіді FAQ
  partners.ts      — логотипи партнерів (назва, src, alt)
  nav.ts           — навігаційні посилання
```

**Чому:** шаблони описують структуру і поведінку, дані — контент. Це дозволяє:
- легко оновлювати тексти без зміни коду
- підключити CMS або API в майбутньому без рефакторингу шаблонів
- тестувати компоненти з різним контентом

**Формат файлу:**

```ts
// src/data/results.ts
export interface ResultCard {
  id: string
  icon: string        // iconify icon name або hugeicons
  title: string
  description: string
}

export const results: ResultCard[] = [
  {
    id: 'clarity',
    icon: 'ph:sparkle',
    title: 'Ясність у складних ситуаціях',
    description: 'Бачиш ситуацію без туману тривоги',
  },
  // ...
]
```

Компонент імпортує дані безпосередньо або через Pinia store — залежно від того, чи потрібен реактивний стан.

## Технічні вимоги

### Відгуки / кейси

- **Де:** після блоку «7 результатів» або після «Як я працюю»
- **Формат:** інтерактивні картки / слайдер
- **Картка:** цитата (коротка) → hover/клік → розкривається міні-кейс / емоційний стан
- **Mobile:** вертикальний скрол

### CTA — Conversion Path

- Кнопка «Записатися на консультацію» після кожного великого блоку
- Hover/клік → легка анімація (тінь, підсвітка, стрілка вперед)
- Переадресація → форма запису на консультацію
- **Максимум 2–3 кліки до запису**

### Мобільна адаптація

- Акордеони для інтерактивних підзаголовків
- Мінімальний розмір кнопок: **44px** (доступність для пальця)
- Вертикальний скрол для всіх карток і блоків
- Плаваюча кнопка CTA на мобільному

### SEO та структура

| Елемент | Вимога                                                              |
| ------- | ------------------------------------------------------------------- |
| H1      | Головний заголовок сторінки (`Identity & Inner System Development`) |
| H2      | Підзаголовки інтерактивних блоків                                   |
| Alt     | Для логотипів партнерів та іконок карток результатів                |
| Meta    | Короткий мета-опис для сторінки                                     |

### Іконки

Детальна специфікація іконок → `docs/DESIGN.md` (секція Icons).

### Партнери (CMS-ready)

Блок партнерів має бути реалізований так, щоб нові логотипи можна було додавати без зміни коду (через конфіг або адмін-панель).

## Технічний стек

| Пакет | Роль |
|---|---|
| `vue` 3.5 | UI-фреймворк (Composition API + `<script setup>`) |
| `vite` 8 | Build tool + dev server |
| `typescript` | Типізація |
| `vue-router` 5 | Роутинг (SPA, hash або history mode) |
| `pinia` | State management |
| `@vueuse/core` | Composables-утиліти (useIntersectionObserver, useScroll, useMediaQuery, тощо) |
| `tailwindcss` v4 | Utility CSS. Токени через `@theme {}` у main.css — не `tailwind.config` |
| `fluid-tailwindcss` | Fluid-утиліти: `fl-text-*`, `fl-p-*`, `fl-gap-*` — авто `clamp()` між брейкпоінтами. Синтаксис: `fl-{utility}-{min}/{max}`. Підключення: `@plugin "fluid-tailwindcss"` у main.css ([документація](https://fluid-tailwindcss.vercel.app/)) |
| `tailwindcss-text-box-trim` | Прибирає оптичний leading: `text-box-trim-both` |
| `tw-animate-css` | Tailwind animation utilities (`animate-fade-in`, `animate-slide-up`, тощо) |
| `reka-ui` | Headless primitives (Accordion, Dialog, Tooltip, Popover). CSS-змінна: `--reka-popover-content-transform-origin` |
| `shadcn-vue` | Styled-компоненти поверх reka-ui |
| `@fontsource-variable/manrope` | Self-hosted variable font Manrope. Підключення: `import '@fontsource-variable/manrope'` у main.ts |
| `@hugeicons/core-free-icons` | UI-іконки (навігація, дії, стрілки). Не залежить від `@hugeicons/vue` |
| `@hugeicons/vue` | Vue-обгортка для HugeIcons: компонент `<HugeiconsIcon>` |
| `unplugin-icons` + `@iconify/json` | Дизайнерські/кастомні іконки з [iconify.design](https://icon-sets.iconify.design/). Auto-import: `import PhSparkleFill from '~icons/ph/sparkle-fill'` |
| `vite-imagetools` | Авто-конвертація зображень у WebP/AVIF при імпорті |
| `vite-svg-loader` | SVG як Vue-компоненти: `import Logo from './logo.svg?component'` |
