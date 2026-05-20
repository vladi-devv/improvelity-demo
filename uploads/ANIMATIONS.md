# ANIMATIONS.md

Scroll-анімації та loading states. Доповнює `INTERACTIONS.md` (hover/tap) і `DESIGN.md` (timing/easing tokens).

**Загальний принцип:** анімації мінімальні. Fade-in — основний інструмент. Жодного руху заради руху.

---

## Scroll-анімації

### Базова анімація входу

Застосовується до більшості елементів при появі у viewport:

```css
.scroll-reveal {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity 500ms cubic-bezier(0.16, 1, 0.3, 1),
    transform 500ms cubic-bezier(0.16, 1, 0.3, 1);
}

.scroll-reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-reveal {
    opacity: 0;
    transform: none;
    transition: opacity 300ms ease;
  }
}
```

Тригер: `IntersectionObserver`, threshold `0.15`, `once: true`.

---

### Правила по блоках

| Елемент | Анімація | Затримка |
|---|---|---|
| H2 заголовок блоку | fade + translateY(16px) | 0ms |
| Вступний абзац | fade + translateY(12px) | 80ms |
| Картки (grid) | fade + translateY(16px), stagger | 60ms між картками |
| Фото / зображення | fade only (без translate) | 0ms |
| CTA кнопка під блоком | fade + translateY(8px) | 120ms після останньої картки |
| Акордеон (список) | fade + translateY(12px), stagger | 40ms між пунктами |
| Цитата клієнтки | fade only | 0ms |

### Що НЕ анімується на scroll

- Header (завжди видимий)
- Hero-блок (above the fold, scroll trigger не потрібен)
- Footer
- Плаваюча CTA кнопка на mobile

---

## Stagger для карток

Картки в grid з'являються послідовно — не всі разом.

```css
.card:nth-child(1) { transition-delay: 0ms; }
.card:nth-child(2) { transition-delay: 60ms; }
.card:nth-child(3) { transition-delay: 120ms; }
.card:nth-child(4) { transition-delay: 180ms; }
.card:nth-child(5) { transition-delay: 240ms; }
.card:nth-child(6) { transition-delay: 300ms; }
.card:nth-child(7) { transition-delay: 360ms; }
```

На mobile (1 колонка) stagger прибирати — всі картки з'являються з затримкою 0.

---

## Loading states

### Skeleton для карток

Поки дані або компоненти завантажуються — skeleton з pulse-анімацією. Ніяких спінерів.

```css
.skeleton {
  background: var(--color-accent-beige);
  border-radius: var(--radius-md);
  position: relative;
  overflow: hidden;
}

.skeleton::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    oklch(0.982 0.008 80 / 0.6) 50%,
    transparent 100%
  );
  animation: shimmer 1.8s ease-in-out infinite;
}

@keyframes shimmer {
  from { transform: translateX(-100%); }
  to   { transform: translateX(100%); }
}
```

Skeleton відповідає формі реального контенту:
- Картка результату: прямокутник 100% × 160px
- Іконка: коло 40px
- Заголовок картки: рядок 60% ширини, 16px висота
- Текст: два рядки 80% і 50%

### Форма в стані відправки

Без спінера — кнопка змінює текст:

```
«Надіслати повідомлення» → «Відправляю...»
```

- Opacity кнопки: 0.65
- `pointer-events: none`
- Transition: `opacity 200ms ease`

### Зображення

Поки фото не завантажилось — фон `--color-accent-beige`.  
Не використовувати blur-up placeholder (може виглядати як помилка рендеру).

```css
.site-image-wrapper {
  background: var(--color-accent-beige);
}

.site-image {
  opacity: 0;
  transition: opacity 400ms ease;
}

.site-image.loaded {
  opacity: 1;
}
```
