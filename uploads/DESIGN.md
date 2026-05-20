# DESIGN.md

Visual system for Improvelity. All decisions reinforce: trust, emotional openness, feminine restraint, calm confidence, psychological comfort.

## Stack notes

| Package | Role |
|---|---|
| `tailwindcss v4` | Utility CSS. Tokens declared via `@theme {}` in main CSS — не `tailwind.config` |
| `reka-ui` | Headless primitives: Accordion, Dialog, Tooltip, Popover, etc. |
| `shadcn-vue` | Styled компоненти поверх reka-ui |
| `fluid-tailwindcss` | Fluid utilities: `fl-text-*`, `fl-p-*`, `fl-gap-*` — автоматичний `clamp()` між брейкпоінтами. Підключення: `@plugin "fluid-tailwindcss"` у main.css |
| `tw-animate-css` | Tailwind animation utilities (`animate-fade-in`, `animate-slide-up`, etc.) |
| `tailwindcss-text-box-trim` | Прибирає оптичний leading у заголовках — `text-box-trim-both` |
| `@fontsource-variable/manrope` | Self-hosted variable font, не Google Fonts |
| `vite-imagetools` | Авто-конвертація в WebP/AVIF, blur-placeholder |
| `vite-svg-loader` | SVG як Vue компоненти (`import Logo from './logo.svg?component'`) |

## Color

**Strategy: Restrained** — tinted ivory base with named accent roles used sparingly (≤10% surface each).

**Palette: Apple calm editorial minimalism**

```css
/* Raw tokens */
--color-ivory:          oklch(0.982 0.008 80);   /* page background */
--color-accent-lavender: oklch(0.915 0.022 295);  /* primary accent */
--color-accent-sand:    oklch(0.952 0.014 78);   /* warm card surface */
--color-accent-beige:   oklch(0.928 0.018 78);   /* secondary card surface */
--color-accent-sage:    oklch(0.918 0.018 140);  /* soft green accent */
--color-accent-fog:     oklch(0.918 0.005 250);  /* cool gray accent */
--color-ink:            oklch(0.255 0.008 60);   /* primary text */

/* Semantic roles */
--color-bg:             var(--color-ivory);
--color-surface:        var(--color-accent-beige);
--color-surface-warm:   var(--color-accent-sand);
--color-primary:        var(--color-accent-lavender);
--color-secondary:      var(--color-accent-sage);
--color-text:           var(--color-ink);
--color-text-subtle:    oklch(0.52 0.006 60);
--color-text-faint:     oklch(0.70 0.005 60);
--color-border:         oklch(0.92 0.008 78);
--color-border-subtle:  oklch(0.95 0.006 78);
```

**Rules:**
- Never use `#000` or `#fff` — tint every neutral toward hue 60–80
- Lavender is the primary interactive accent (hover states, CTA underlines, icon highlights)
- Sage is the secondary accent — use for "after" states, positive framing
- Sand and beige are warm surfaces for cards and sections
- Fog is a cool resting surface — use for contrast sections only

### Tailwind v4 — оголошення токенів

```css
/* main.css */
@import 'tailwindcss';

@theme {
  --color-ivory:           oklch(0.982 0.008 80);
  --color-accent-lavender: oklch(0.915 0.022 295);
  --color-accent-sand:     oklch(0.952 0.014 78);
  --color-accent-beige:    oklch(0.928 0.018 78);
  --color-accent-sage:     oklch(0.918 0.018 140);
  --color-accent-fog:      oklch(0.918 0.005 250);
  --color-ink:             oklch(0.255 0.008 60);
}
```

Токени стають Tailwind-утилітами: `bg-ivory`, `text-ink`, `border-accent-lavender`.

## Typography

**Font:** Manrope — self-hosted via `@fontsource-variable/manrope`

```ts
// main.ts
import '@fontsource-variable/manrope'
```

```css
/* main.css */
@theme {
  --font-sans: 'Manrope Variable', sans-serif;
}
```

**Weights:** 300 (Light) · 400 (Regular) · 500 (Medium) · 600 (SemiBold)

**Scale:**

```css
/* Display — Hero headings */
--text-display:   clamp(48px, 6vw, 72px);  weight: 300; line-height: 1.1; letter-spacing: -0.02em;

/* H1 */
--text-h1:        clamp(36px, 4.5vw, 56px); weight: 300; line-height: 1.15; letter-spacing: -0.015em;

/* H2 — section headings */
--text-h2:        clamp(26px, 3vw, 36px);   weight: 500; line-height: 1.25; letter-spacing: -0.01em;

/* H3 — card titles, accordion headers */
--text-h3:        clamp(18px, 2vw, 22px);   weight: 500; line-height: 1.35;

/* Body large — intro paragraphs */
--text-body-lg:   18px;                     weight: 400; line-height: 1.7;

/* Body — main copy */
--text-body:      16px;                     weight: 400; line-height: 1.65;

/* Small — captions, labels, hints */
--text-sm:        14px;                     weight: 400; line-height: 1.5;

/* Label — UI labels, badges */
--text-label:     12px;                     weight: 500; line-height: 1.4; letter-spacing: 0.04em;
```

**Rules:**
- Body line length: 60–70ch max (use `max-width` on paragraphs)
- Light (300) is for large hero text only — too thin below 24px
- Never use 700 (Bold) — SemiBold (600) is the maximum weight
- Heading hierarchy by scale AND weight contrast (≥1.25 ratio between steps)

**[fluid-tailwindcss](https://fluid-tailwindcss.vercel.app/)** — замість ручного `clamp()` використовувати fluid-утиліти.

Підключення у Tailwind v4 (CSS-first):

```css
/* main.css */
@import "tailwindcss";
@plugin "fluid-tailwindcss" {
  minViewport: 375;
  maxViewport: 1440;
}
```

Синтаксис: `fl-{utility}-{min}/{max}` — скейлиться між `minViewport` і `maxViewport`.

```html
<!-- Fluid font size між 375px і 1440px -->
<h1 class="fl-text-4xl/7xl font-light">...</h1>
<h2 class="fl-text-2xl/4xl font-medium">...</h2>
<p  class="fl-text-base/lg">...</p>

<!-- Fluid spacing -->
<section class="fl-py-12/24 fl-px-4/12">...</section>
<div class="fl-gap-4/10">...</div>
```

Всі підтримувані утиліти: `fl-p`, `fl-px/y`, `fl-pt/r/b/l`, `fl-m`, `fl-mx/y`, `fl-mt/r/b/l`, `fl-text`, `fl-leading`, `fl-tracking`, `fl-w`, `fl-h`, `fl-gap`, `fl-gap-x/y`, `fl-rounded`, та інші. Повний список → [документація](https://fluid-tailwindcss.vercel.app/#:~:text=All-,Supported,-Utilities).

**tailwindcss-text-box-trim** — прибирає оптичний leading у заголовках:

```html
<h1 class="text-box-trim-both">Заголовок без зайвого простору зверху і знизу</h1>
```
Використовувати для hero-заголовків і display-тексту, де важливе точне вертикальне вирівнювання.

## Elevation & Shadows

Shadows are warm-tinted (toward ink hue 60). Never cold gray.

```css
--shadow-none:   none;
--shadow-xs:     0 1px 2px oklch(0.255 0.008 60 / 0.05);
--shadow-sm:     0 1px 4px oklch(0.255 0.008 60 / 0.06),
                 0 2px 6px oklch(0.255 0.008 60 / 0.04);
--shadow-md:     0 4px 12px oklch(0.255 0.008 60 / 0.08),
                 0 1px 3px oklch(0.255 0.008 60 / 0.04);
--shadow-lg:     0 8px 24px oklch(0.255 0.008 60 / 0.10),
                 0 2px 6px oklch(0.255 0.008 60 / 0.05);
--shadow-xl:     0 16px 40px oklch(0.255 0.008 60 / 0.12);

/* Usage */
/* Cards (resting):        --shadow-sm  */
/* Cards (hover):          --shadow-md  */
/* Header floating:        --shadow-xs  */
/* Modal / drawer:         --shadow-xl  */
```

## Border Radius

```css
--radius-sm:     6px;    /* buttons, tags, small inputs */
--radius-md:     12px;   /* cards, dropdowns */
--radius-lg:     20px;   /* section cards, large panels */
--radius-xl:     28px;   /* modal, bottom sheet */
--radius-pill:   9999px; /* nav capsule, pill buttons */
```

## Spacing

Base: 4px. All spacing values are multiples of 4.

```
4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128
```

Section vertical padding: 80–128px desktop, 48–64px mobile.  
Card internal padding: 24–32px desktop, 20–24px mobile.  
Block gap within sections: 16–24px.

## Motion

**Library:** CSS transitions + Vue `<Transition>` / `<TransitionGroup>`

**Durations:**

```css
--duration-micro:  150ms;  /* hover, focus rings, color shifts */
--duration-small:  250ms;  /* dropdowns, tooltips, icon animations */
--duration-medium: 350ms;  /* modals, accordions, card reveals */
--duration-large:  500ms;  /* page-level transitions (rare) */
```

**Easing:**

```css
/* Entering elements — starts fast, decelerates */
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);

/* Exiting elements — accelerates to exit */
--ease-in: cubic-bezier(0.55, 0, 1, 0.45);

/* Moving between states */
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);

/* Default for most UI transitions */
--ease-default: var(--ease-out);
```

**Rules:**
- Enter with `ease-out`, exit with `ease-in` (exit always faster than enter)
- Animate only `transform` and `opacity` — never `width`, `height`, `top`, `left`
- Cards on hover: `translateY(-4px)` + `--shadow-md`, duration `--duration-micro`
- Accordion open: max-height or clip-path reveal, `--duration-medium`, `ease-out`
- Icon animation on card hover: subtle `scale(1.1)` or `rotate(±8deg)`, `--duration-small`
- `prefers-reduced-motion`: collapse all durations to `1ms`

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 1ms !important;
    animation-duration: 1ms !important;
  }
}
```

## Components

### Buttons

**Primary CTA:**
- Background: `--color-primary` (lavender) at 15% opacity over ivory surface
- Border: `1px solid --color-primary`
- Text: `--color-ink`, weight 500
- Radius: `--radius-pill`
- Padding: 14px 28px
- Hover: border deepens, subtle `translateY(-1px)`, `--shadow-sm`
- Active: `scale(0.97)`
- Min height mobile: 52px (accessibility)

**Secondary:**
- Background: transparent
- Border: `1px solid --color-border`
- Text: `--color-text-subtle`
- Hover: background `--color-surface-warm`

**Ghost / text link:**
- No border, no background
- Underline on hover (thin, `--color-primary`)

### Cards

- Background: `--color-surface` or `--color-surface-warm`
- Border: `1px solid --color-border-subtle`
- Radius: `--radius-md` (standard) or `--radius-lg` (product cards)
- Shadow: `--shadow-sm` resting, `--shadow-md` hover
- Transition: `box-shadow --duration-micro --ease-out, transform --duration-micro --ease-out`
- Hover: `translateY(-4px)` + `--shadow-md`
- No nested cards

### Accordion

Використовувати `reka-ui` `AccordionRoot` / `AccordionItem` / `AccordionTrigger` / `AccordionContent`.

- Header: H3 weight 500, full-width clickable
- Hover: background tint `--color-surface-warm`, `--duration-micro`
- Expand: clip-path або `data-[state=open]` з `grid-rows` transition, `--duration-medium --ease-out`
- Indicator: chevron icon `rotate-180` при `data-[state=open]`
- Border-bottom: `1px solid --color-border-subtle` між items
- Gap between items: 0 (dividers only)

### Tooltip / Popover

Використовувати `reka-ui` primitives. Transform-origin для popovers — через Reka UI CSS змінну:

```css
.popover-content {
  transform-origin: var(--reka-popover-content-transform-origin);
}
```

Modals (`DialogContent`) зберігають `transform-origin: center` — вони не прив'язані до тригера.

### Header (floating capsule)

- Background: `oklch(0.982 0.008 80 / 0.85)` (ivory 85% opacity)
- Backdrop-filter: `blur(8px)` (subtle, not decorative)
- Border: `1px solid oklch(0.92 0.008 78 / 0.6)`
- Shadow: `--shadow-xs`
- Radius: `--radius-pill`
- Transition: background and shadow on scroll

### Interactive question cards (Block 3)

- Default: no background, question text in `--color-text-subtle`
- Hover/tap: background `--color-surface-warm`, text deepens to `--color-text`
- Reveal: answer fades in with `opacity` + `translateY(4px → 0)`, `--duration-small`

### Result cards (Block 4–5)

- Default: `--color-surface`, icon in `--color-text-faint`
- Hover/tap: border becomes `--color-primary`, icon scales to `1.1` + color shifts to `--color-primary`, answer text fades in
- Transition: `--duration-small --ease-out`

## Icons

### UI-іконки — `@hugeicons/core-free-icons`

Для всіх функціональних UI-елементів (навігація, дії, статус, стрілки):

```vue
<script setup>
import { ArrowRight01Icon, CheckmarkCircle01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
</script>

<template>
  <HugeiconsIcon :icon="ArrowRight01Icon" :size="24" />
</template>
```

### Дизайнерські іконки — Iconify via `unplugin-icons`

Для декоративних або кастомних рішень (картки результатів, секційні акценти).  
Переглянути всі доступні сети: **https://icon-sets.iconify.design/**

```vue
<script setup>
// Auto-imported — prefix відповідає назві сету
import PhSparkleFill from '~icons/ph/sparkle-fill'
import MdiLeaf from '~icons/mdi/leaf'
</script>

<template>
  <PhSparkleFill class="size-6 text-accent-lavender" />
</template>
```

Рекомендовані сети що пасують бренду: `ph` (Phosphor), `lucide`, `solar`, `tabler`, `hugeicons`.

### Загальні правила

- Default size: `24px`
- Hover: `scale(1.08)` через transform — ніколи не міняти `width`/`height`
- Колір: `--color-text-faint` за замовчуванням, `--color-primary` при hover
- Не мішати filled і outline в одній секції
- Стиль: stroke/outline — відповідає бренду (не filled, не heavy)

## Logo

SVG-компонент. Підібрати або згенерувати відповідно до концепції хедера:

- Простий символ, що асоціюється з рухом, ясністю або опорою
- Стилізована буква «I» або абстрактна форма
- Монолінійний stroke, не filled
- Завантажується через `vite-svg-loader`:

```vue
import Logo from '@/assets/logo.svg?component'
```

**Пошук готового SVG:** https://icon-sets.iconify.design/ — шукати за «anchor», «leaf», «flow», «clarity», «inner», «seed», «wave»

**Альтернатива:** сгенерувати через Claude або Figma з мінімальних форм.
