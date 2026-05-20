# BRAND_DIRECTION.md

## Психологічна мета сайту:

- Клієнтка впізнає себе, відчуває силу коуча і експертність.
- Кожен блок — маленький досвід «зсуву всередині».
- М’яко підводить до контакту без тиску.
- Сайт як живий коучинг у міні-форматі.

**Слоган сайту:** `Великі зміни починаються з довіри до себе`

**Головний меседж:**
> Тут ти можеш побачити себе цілісно, відчути ясність і легкість.
> Я не змінюю людей — допомагаю повернути довіру до себе.
> Достатньо бути собою і рухатися далі з власної опори.

**Опорна фраза (повторюється в блоках):**
> Тут не потрібно ставати кращим. Достатньо бути собою, побачити себе цілісно і рухатися далі з ясністю та опорою.

**Автор:** Тетяна Гороховська — сертифікований коуч.

## Стилістика і UX:

- Мінімалістичний, світлий фон.
- «Повітряні» блоки. Анімації м’які, ненав’язливі.
- Шрифти чисті, легкі для читання.
- Інтерактивність там, де вона підсилює емоційний стан.
- Сайт адаптивний для мобільних (ключові блоки не втрачають сили).
- Сучасний premium бренд емоційного wellness та коучингу для жіночої аудиторії.
- Токени кольорів, шрифт, іконки, компоненти → `docs/DESIGN.md`
- Основні емоційні якості бренду:
  - emotional safety
  - warmth
  - trust
  - softness
  - intimacy
  - psychological openness
  - approachable premium feeling
  - feminine restraint
  - emotional clarity
- premium, feminine, emotional, modern, restrained, believable, non-corporate

## Чого уникати:

- SaaS aesthetics
- startup feeling
- corporate UI
- aggressive luxury
- dark cinematic tension
- fake spirituality
- Pinterest wellness clichés
- glossy glassmorphism
- hard contrasts
- overly polished AI-generated layouts
- productivity-app composition
- cold tech minimalism
- emotionally sterile interfaces

## Візуальні концепції:

**Visual direction:** Apple calm editorial minimalism.

**Обрана палітра:** Apple calm editorial minimalism — ivory base, lavender accent, sand/beige/sage surfaces, ink text. CSS-токени → `docs/DESIGN.md`

**Візуальні референси** (емоційний орієнтир, не точний UI-шаблон):
- `docs/Improvelity_concept.jpg`
- `docs/Improvelity_concept_2.jpg`

## Веб-дизайн 2026: що використовувати і що застаріло

### Актуально — використовувати

**Типографіка як дизайн:**
- Великий display-текст (weight 300) сам по собі є візуальним елементом, не просто підписом до зображення
- Fluid typography через `clamp()` — текст плавно масштабується між брейкпоінтами
- Змішані ваги в одному заголовку для акценту (одне слово weight 300, інше 600)
- Variable font для анімації ваги при hover або scroll

**Лейаут:**
- Навмисна асиметрія — не все по центру, текст може «виходити» за сітку
- Щедрий whitespace як твердження якості, а не заповнення порожнечі
- Overlapping elements — легке перекриття між секціями дає глибину без тіней
- Container queries — компоненти адаптуються до свого контейнера, не тільки до вьюпорту

**Колір і поверхня:**
- Монохромна глибина: один колірний родич на різних рівнях lightness/chroma замість строкатої палітри
- Subtle grain/noise texture на поверхнях — органічний premium-відчуття, уникає «надто цифрового» вигляду
- `color-mix()` для динамічних відтінків у CSS без додаткових токенів
- OKLCH як стандарт — P3 gamut де підтримується

**Анімації:**
- CSS scroll-driven animations (`animation-timeline: scroll()`) — нативно, без JS
- Фізичні мікроінтеракції: scale при натисканні, resistance при drag
- `@starting-style` для анімації входу елементів без JavaScript
- View Transitions API для переходів між станами

**Загальне:**
- Текст безпосередньо на фоні (без карток-контейнерів) де можливо
- Один сильний акцент замість рівномірного розподілу кольорів
- Реальна фотографія > ілюстрація > AI-зображення

---

### Застаріло — уникати

**Структурні кліше (лейаут):**
- Стандартна структура coaching-сайту: hero → про мене → послуги → відгуки → контакт — саме так виглядають всі подібні сайти
- Симетричний hero: великий центрований H1, підзаголовок, дві CTA кнопки, фото праворуч
- Три колонки «переваг» з іконкою + заголовок + текст
- Чергування білих і кольорових full-width секцій як єдиний засіб розділення
- «Trusted by» / «As seen in» logo marquee або ticker

**Візуальні кліше:**
- AI gradient mesh — різнокольорові blob-градієнти (виглядають як «зроблено ШІ»)
- Glassmorphism картки — сигналізує «2022-2023», особливо з blur > 20px
- Фіолетовий градієнт як маркер «преміальності»
- Bento grid — хороший паттерн, але масово перевикористаний
- Animated counters: «500+ клієнток», «5 років досвіду» — дуже 2019
- Cursor follower (коло що слідує за мишею) — перевикористано до банальності

**Контентні кліше:**
- Карусель відгуків із зіркочками і фото клієнта
- Instagram feed внизу сторінки
- Блок із сертифікатами і бейджами
- «Запишись на безкоштовну консультацію» як єдиний CTA

**Анімаційні кліше:**
- Parallax що просто зсуває фонове фото при скролі
- Scroll-triggered count-up на статистиці
- Full-page scroll snapping (дуже 2021)
- Hover що повністю змінює картку (flip effect) — театрально, не преміально

---

The experience should prioritize emotional clarity, restraint, softness, and premium calmness over visual complexity or feature richness.

Interactions, animations, spacing, and visual effects should remain subtle and emotionally supportive rather than attention-seeking.

Every UI decision should reinforce:

- trust
- emotional openness
- feminine restraint
- calm confidence
- psychological comfort
