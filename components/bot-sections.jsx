const { useState } = React;
const REVEAL_HEIGHT_TRANSITION = 'grid-template-rows 380ms cubic-bezier(0.25, 0.46, 0.45, 0.94)';
const revealOpacityTransition = (open) => `opacity 280ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${open ? '80ms' : '0ms'}`;

/* ── Shared accordion item ───────────────────────────────── */
function AccItem({ t, a, ico, open, onToggle }) {
  return (
    <div style={{ borderBottom: '1px solid var(--c-border-s)' }}>
      <button
        aria-expanded={open}
        onClick={onToggle}
        style={{
          width: '100%', display: 'flex', alignItems: 'flex-start',
          justifyContent: 'space-between',
          padding: '20px 0', background: 'none', border: 'none',
          cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
          color: open ? 'var(--c-ink)' : 'var(--c-subtle)',
          transition: 'color var(--t1)', gap: 16
        }}
        onMouseEnter={(e) => {if (!open) e.currentTarget.style.color = 'var(--c-ink)';}}
        onMouseLeave={(e) => {if (!open) e.currentTarget.style.color = 'var(--c-subtle)';}}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {ico && <span style={{ color: open ? 'oklch(0.715 0.045 295)' : 'var(--c-faint)', transition: 'color var(--t2)', flexShrink: 0 }}>{ico}</span>}
          <span style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', fontWeight: 500, lineHeight: 1.4, textBox: 'trim-both cap alphabetic' }}>{t}</span>
        </span>
        <span style={{
          transform: open ? 'rotate(180deg)' : 'none',
          transition: 'transform var(--t3) var(--ease-out)',
          color: 'var(--c-faint)', flexShrink: 0, marginTop: 2
        }}>
          <IcoChevronDown size={17} />
        </span>
      </button>
      <div className="acc-content" data-open={String(open)}>
        <div className="acc-inner">
          <p style={{
            paddingBottom: 24, fontSize: 15, lineHeight: 1.75,
            color: 'var(--c-subtle)', fontStyle: 'italic', fontWeight: 300
          }}>{a}</p>
        </div>
      </div>
    </div>);

}

/* ── Block 6 — Process ───────────────────────────────────── */
const PROCESS = [
{ ico: <IcoEye size={16} />,
  t: 'Я не змінюю тебе — допомагаю побачити себе',
  a: '«Я вперше бачу себе ясно. І мені з собою добре»' },
{ ico: <IcoAnchor size={16} />,
  t: 'Опора формується всередині',
  a: '«Я можу. Я відчуваю. Я знаю, як із собою бути»' },
{ ico: <IcoHeart size={16} />,
  t: 'Це живі розмови, а не техніки',
  a: '«Я навіть не думала про це — але саме тут було головне»' },
{ ico: <IcoLeaf size={16} />,
  t: 'Ми працюємо з коренем, а не поверхнею',
  a: 'Причини, чому вибираєш не себе, губиться енергія, важко приймати рішення — зміни відбуваються природно' },
{ ico: <IcoSun size={16} />,
  t: 'Я поважаю твій темп і шлях',
  a: 'Без тиску «швидше» чи «правильно» — поруч уважна присутність і професійність' }];


function ProcessBlock() {
  const [open, setOpen] = useState(0);
  const toggle = (i) => setOpen((p) => p === i ? null : i);

  return (
    <section id="process" style={{ paddingBlock: 'clamp(72px, 9vw, 128px)', background: 'var(--c-sand)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 48px)' }}>
        <SR><SectionLabel>Мій підхід</SectionLabel></SR>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'clamp(40px, 6vw, 96px)',
          alignItems: 'start'
        }}>
          {/* Left col */}
          <div>
            <SR delay={80}>
              <h2 style={{
                fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 400,
                lineHeight: 1.2, letterSpacing: '-0.018em',
                margin: '22px 0 18px'
              }}>
                Підхід, який повертає<br />тебе <em>до себе</em>
              </h2>
            </SR>
            <SR delay={120}>
              <p style={{ color: 'var(--c-subtle)', lineHeight: 1.75, fontSize: 15, marginBottom: 36 }}>
                Кожна сесія — це простір довіри. Без оцінок, без поспіху, без рецептів.
              </p>
            </SR>

            {/* Fit / not-fit mini cards */}
            <SR delay={160}>
              <div className="fit-cards-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{
                  padding: '18px 16px',
                  background: 'oklch(0.918 0.018 140 / 0.14)',
                  border: '1px solid oklch(0.72 0.07 140 / 0.28)',
                  borderRadius: 'var(--r-md)'
                }}>
                  <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'oklch(0.50 0.09 140)', marginBottom: 12 }}>
                    Твій коуч, якщо
                  </p>
                  {['Відчуваєш, що загубила себе', 'Хочеш ясності зсередини', 'Готова до чесної розмови'].map((l) =>
                  <div key={l} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, marginBottom: 6 }}>
                    <span style={{ color: 'oklch(0.50 0.09 140)', flexShrink: 0, marginTop: 1 }}><IcoCheckCircle size={14} /></span>
                    <p style={{ fontSize: 14, color: 'var(--c-subtle)', lineHeight: 1.55 }}>{l}</p>
                  </div>
                  )}
                </div>
                <div style={{
                  padding: '18px 16px',
                  background: 'oklch(0.922 0.006 250 / 0.25)',
                  border: '1px solid oklch(0.82 0.006 250 / 0.4)',
                  borderRadius: 'var(--r-md)'
                }}>
                  <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'oklch(0.54 0.055 250)', marginBottom: 12 }}>
                    Не твій, якщо
                  </p>
                  {['Потрібні готові відповіді', 'Шукаєш мотиватора', 'Не готова зупинитись'].map((l) =>
                  <div key={l} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, marginBottom: 6 }}>
                    <span style={{ color: 'var(--c-faint)', flexShrink: 0, marginTop: 1 }}><IcoX size={14} /></span>
                    <p style={{ fontSize: 14, color: 'var(--c-subtle)', lineHeight: 1.55 }}>{l}</p>
                  </div>
                  )}
                </div>
              </div>
            </SR>
          </div>

          {/* Right col — accordion */}
          <div>
            {PROCESS.map((item, i) =>
            <SR key={i} delay={i * 45}>
                <AccItem {...item} open={open === i} onToggle={() => toggle(i)} />
              </SR>
            )}
          </div>
        </div>
      </div>
    </section>);

}

/* ── Block 7 — Products ──────────────────────────────────── */
const PRODUCTS = [
{ num: '01', name: 'Простір ясності',
  dur: '30 хв · індивідуально', price: '500 грн',
  badge: 'Для початку',
  forText: 'Відчуваєш втому або розгубленість. Хочеш зрозуміти, що відбувається.',
  result: 'більше спокою → ясність, що зараз важливо → розуміння наступного кроку' },
{ num: '02', name: 'Внутрішній зсув',
  dur: '75 хв · глибока робота', price: '1 800 грн',
  forText: 'Застрягла у виборі. Розумієш головою, але не відчуваєш опори.',
  result: 'ясність у собі → «я знову чую себе» → внутрішнє полегшення → рішення з власного розуміння' },
{ num: '03', name: 'Залишатися собою',
  dur: '4 зустрічі · міні-група', price: '4 800 грн / міс.',
  forText: 'Хочеш процес, а не разову сесію. Важливо бути серед жінок, які йдуть у глибину.',
  result: 'краще розуміння власних реакцій → більше стійкості у рішеннях → зміна стану і реальних дій' },
{ num: '04', name: 'Жити з опори',
  dur: '3 місяці · індивідуально', price: '18 000 грн',
  forText: 'Хочеш глибоких змін. Відчуваєш втрату контакту з собою.',
  resultHead: 'Відновлення внутрішньої опори',
  resultList: [
    'Новий рівень усвідомлення себе',
    'Глибока зміна мислення',
    'Спокійні та точні рішення',
    'Відчуття: «я знову живу своє життя»'] }];


const PRODUCT_ACCENTS = [
{ bar: 'oklch(0.830 0.048 295)', bg: 'oklch(0.915 0.022 295 / 0.08)', solid: 'oklch(0.956 0.018 295)' }, // lavender
{ bar: 'oklch(0.760 0.065 140)', bg: 'oklch(0.918 0.018 140 / 0.08)', solid: 'oklch(0.958 0.014 140)' }, // sage
{ bar: 'oklch(0.820 0.042 78)',  bg: 'oklch(0.952 0.014 78  / 0.14)', solid: 'oklch(0.968 0.012 78)'  }, // sand
{ bar: 'oklch(0.750 0.048 250)', bg: 'oklch(0.922 0.006 250 / 0.18)', solid: 'oklch(0.960 0.005 250)' }  // fog
];

function ProductCard({ num, name, dur, price, forText, result, resultHead, resultList, onCTA, delay, badge, minHeight, cardRef }) {
  const [hov, setHov] = useState(false);
  const idx = parseInt(num) - 1;
  const accent = PRODUCT_ACCENTS[idx] || PRODUCT_ACCENTS[0];
  return (
    <SR delay={delay}>
      <div
        ref={cardRef}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        onClick={() => setHov(p => !p)}
        style={{
          border: `1px solid ${hov ? accent.bar + 'cc' : 'var(--c-border-s)'}`,
          borderRadius: 'var(--r-lg)',
          background: hov ? accent.bg : 'var(--c-ivory)',
          boxShadow: hov ? 'var(--sh-md)' : 'var(--sh-xs)',
          transition: 'box-shadow var(--t2) var(--ease-out), background var(--t2) var(--ease-out), border-color var(--t2) var(--ease-out)',
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
          minHeight: minHeight || undefined,
        }}>
        <div style={{ padding: '24px 26px', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--c-faint)' }}>{num}</span>
            {badge && <span style={{
              fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
              padding: '3px 8px', borderRadius: 'var(--r-pill)',
              background: 'oklch(0.915 0.022 295 / 0.12)',
              border: '1px solid oklch(0.915 0.022 295 / 0.30)',
              color: 'oklch(0.48 0.07 295)'
            }}>{badge}</span>}
            <span style={{ fontSize: 17, fontWeight: 500, color: 'var(--c-ink)', letterSpacing: '-0.01em' }}>{price}</span>
          </div>
          <h3 style={{ fontSize: 17, fontWeight: 500, color: 'var(--c-ink)', marginBottom: 6, letterSpacing: '-0.01em' }}>{name}</h3>
          <p style={{ fontSize: 13, color: 'var(--c-faint)', marginBottom: 16, letterSpacing: '0.01em' }}>{dur}</p>
          <p style={{ fontSize: 14, color: 'var(--c-subtle)', lineHeight: 1.65, marginBottom: 16 }}>{forText}</p>

          {/* Accordion reveal — expands from 0 height, never affects sibling cards (grid uses align-items:start) */}
          <div style={{
            display: 'grid',
            gridTemplateRows: hov ? '1fr' : '0fr',
            transition: REVEAL_HEIGHT_TRANSITION,
          }}>
            <div style={{ overflow: 'hidden' }}>
              {resultList ? (
                <div style={{
                  marginBottom: 16, paddingTop: 2,
                  opacity: hov ? 1 : 0,
                  transition: revealOpacityTransition(hov),
                }}>
                  {resultHead && <p style={{
                    fontSize: 13, fontWeight: 600, color: 'oklch(0.48 0.07 295)',
                    marginBottom: 8,
                  }}>{resultHead}:</p>}
                  <p style={{
                    fontSize: 13, color: 'oklch(0.48 0.07 295)', lineHeight: 1.65,
                    fontStyle: 'italic',
                  }}>{resultList.join(' → ')}</p>
                </div>
              ) : (
                <p style={{
                  fontSize: 13, color: 'oklch(0.48 0.07 295)', lineHeight: 1.65,
                  fontStyle: 'italic', marginBottom: 16, paddingTop: 2,
                  opacity: hov ? 1 : 0,
                  transition: revealOpacityTransition(hov),
                }}>«{result}»</p>
              )}
            </div>
          </div>

          <button className="btn btn-primary btn-sm"
            onClick={e => { e.stopPropagation(); onCTA({ title: name, subtitle: forText }); }}
            style={{ width: '100%', marginTop: 'auto' }}>
            Обрати цей формат
          </button>
        </div>
      </div>
    </SR>);

}

function ProductsBlock({ onCTA }) {
  const productsCarouselRef = React.useRef(null);
  const productsEmblaRef = React.useRef(null);
  const [activeProductSlide, setActiveProductSlide] = useState(0);
  const [canProductsPrev, setCanProductsPrev] = useState(false);
  const [canProductsNext, setCanProductsNext] = useState(false);

  // Height equalization — measure after fonts load so text wrapping is final
  const gridCardRefs = React.useRef([]);
  const [gridMinHeight, setGridMinHeight] = React.useState(0);
  const [measureTick, setMeasureTick] = React.useState(0);

  React.useEffect(() => {
    document.fonts.ready.then(() => {
      requestAnimationFrame(() => {
        const els = gridCardRefs.current.filter(Boolean);
        if (!els.length) return;
        const heights = els.map(el => el.offsetHeight).filter(h => h > 0);
        if (heights.length) setGridMinHeight(Math.max(...heights));
      });
    });
  }, [measureTick]);

  React.useEffect(() => {
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      setGridMinHeight(0); // let cards collapse to natural height first
      timer = setTimeout(() => setMeasureTick(t => t + 1), 200); // re-measure after reflow
    };
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('resize', onResize); clearTimeout(timer); };
  }, []);

  const updateProductsState = (embla) => {
    if (!embla) {
      setActiveProductSlide(0);
      setCanProductsPrev(false);
      setCanProductsNext(false);
      return;
    }

    setActiveProductSlide(embla.selectedScrollSnap());
    setCanProductsPrev(embla.canScrollPrev());
    setCanProductsNext(embla.canScrollNext());
  };

  const scrollProductsPrev = () => {
    productsEmblaRef.current?.scrollPrev();
  };

  const scrollProductsNext = () => {
    productsEmblaRef.current?.scrollNext();
  };

  React.useEffect(() => {
    const node = productsCarouselRef.current;
    const emblaFactory = window.emblaCarousel || window.EmblaCarousel;
    const media = window.matchMedia('(max-width: 767px)');
    let embla = null;

    const setup = () => {
      if (embla) {
        embla.destroy();
        embla = null;
        productsEmblaRef.current = null;
      }

      if (node && media.matches && emblaFactory) {
        embla = emblaFactory(node, {
          axis: 'x',
          align: 'start',
          dragFree: true,
          duration: 35,
          containScroll: 'trimSnaps'
        });
        productsEmblaRef.current = embla;
        embla.on('select', () => updateProductsState(embla));
        embla.on('reInit', () => updateProductsState(embla));
        updateProductsState(embla);
      } else {
        updateProductsState(null);
      }
    };

    setup();
    media.addEventListener('change', setup);

    return () => {
      media.removeEventListener('change', setup);
      if (embla) {
        embla.destroy();
        productsEmblaRef.current = null;
      }
    };
  }, []);

  return (
    <section id="products" style={{ paddingBlock: 'clamp(72px, 9vw, 128px)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 48px)' }}>
        <SR><SectionLabel>Формати роботи</SectionLabel></SR>
        <SR delay={80}>
          <h2 style={{
            fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 400,
            lineHeight: 1.2, letterSpacing: '-0.018em',
            margin: '22px 0 10px', maxWidth: 560
          }}>
            Обери свій формат і поверни <em>внутрішню опору</em>
          </h2>
        </SR>
        <SR delay={120}>
          <p style={{ color: 'var(--c-faint)', fontSize: 13, marginBottom: 48, letterSpacing: '0.01em' }}>
            Наведи або тапни на картку, щоб побачити <span style={{ whiteSpace: 'nowrap' }}>результат →</span>
          </p>
        </SR>

        <div className="products-carousel-tools">
          <div className="products-carousel-hint">
            <span className="products-carousel-hint-line" />
            <span>Потягни вбік</span>
          </div>

          <div className="products-carousel-dots" aria-hidden="true">
            {PRODUCTS.map((_, i) => (
              <span
                key={i}
                className={`products-carousel-dot${i === activeProductSlide ? ' active' : ''}`}
              />
            ))}
          </div>

          <div className="products-carousel-actions">
            <button
              className="products-carousel-btn prev"
              type="button"
              aria-label="Попередній формат"
              disabled={!canProductsPrev}
              onClick={scrollProductsPrev}>
              <IcoArrowRight size={15} />
            </button>
            <button
              className="products-carousel-btn"
              type="button"
              aria-label="Наступний формат"
              disabled={!canProductsNext}
              onClick={scrollProductsNext}>
              <IcoArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="products-carousel-wrap" ref={productsCarouselRef}>
          <div className="products-carousel-track">
            {PRODUCTS.map((p, i) => (
              <div key={i} className="products-carousel-slide">
                <ProductCard {...p} onCTA={onCTA} delay={0} />
              </div>
            ))}
          </div>
          <div className={`products-carousel-fade left${canProductsPrev ? ' visible' : ''}`} />
          <div className={`products-carousel-fade right${canProductsNext ? ' visible' : ''}`} />
        </div>

        {/* 4-column grid, align-items:start so expanded card never stretches siblings.
            minHeight (measured via refs) keeps all cards equal in default state. */}
        <div className="products-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 18,
          alignItems: 'start',
        }}>
          {PRODUCTS.map((p, i) =>
          <ProductCard
            key={i} {...p} onCTA={onCTA} delay={i * 70}
            minHeight={gridMinHeight || undefined}
            cardRef={el => { gridCardRefs.current[i] = el; }}
          />
          )}
        </div>

        <SR delay={220}>
          <div style={{
            marginTop: 44, padding: '24px 28px',
            background: 'var(--c-beige)',
            border: '1px solid var(--c-border-s)',
            borderRadius: 'var(--r-lg)', maxWidth: 620
          }}>
            <p style={{ fontSize: 14, color: 'var(--c-subtle)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: 18 }}>
              Якщо ти читаєш це і відчуваєш: «Ніби про мене» — напиши мені.
              Ми спокійно, без тиску, з повагою знайдемо твій шлях.
            </p>
            <button className="btn btn-ghost btn-sm" onClick={onCTA}>
              Хочеш дізнатися більше? <IcoArrowRight size={14} />
            </button>
          </div>
        </SR>
      </div>
      <style>{`
        .products-carousel-tools,
        .products-carousel-wrap {
          display: none;
        }

        @media (max-width: 767px) {
          #products .products-grid {
            display: none !important;
          }

          .products-carousel-tools {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin: -28px 0 14px;
          }

          .products-carousel-hint {
            display: inline-flex;
            align-items: center;
            gap: 9px;
            min-width: 0;
            color: var(--c-faint);
            font-size: 11px;
            font-weight: 500;
            letter-spacing: 0.045em;
            text-transform: uppercase;
            white-space: nowrap;
          }

          .products-carousel-hint-line {
            position: relative;
            display: block;
            width: 42px;
            height: 1px;
            background: linear-gradient(to right, transparent, oklch(0.70 0.005 60 / 0.8));
            overflow: hidden;
          }

          .products-carousel-hint-line::after {
            content: "";
            position: absolute;
            top: -1px;
            left: 0;
            width: 14px;
            height: 3px;
            border-radius: 999px;
            background: oklch(0.70 0.005 60 / 0.75);
            animation: products-hint-slide 1.8s var(--ease-out) infinite;
          }

          @keyframes products-hint-slide {
            0% { transform: translateX(-16px); opacity: 0; }
            24% { opacity: 1; }
            72% { opacity: 1; }
            100% { transform: translateX(44px); opacity: 0; }
          }

          .products-carousel-dots {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            flex: 1;
          }

          .products-carousel-dot {
            width: 5px;
            height: 5px;
            border-radius: 999px;
            background: oklch(0.70 0.005 60 / 0.32);
            transition: width var(--t2) var(--ease-out), background var(--t2) var(--ease-out);
          }

          .products-carousel-dot.active {
            width: 18px;
            background: var(--c-fog);
          }

          .products-carousel-actions {
            display: flex;
            align-items: center;
            gap: 6px;
            flex-shrink: 0;
          }

          .products-carousel-btn {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            border: 1px solid var(--c-border);
            background: oklch(0.982 0.008 80 / 0.82);
            color: var(--c-subtle);
            display: inline-flex;
            align-items: center;
            justify-content: center;
            box-shadow: var(--sh-xs);
            cursor: pointer;
            transition: color var(--t1), background var(--t1), border-color var(--t1), opacity var(--t1), transform var(--t1);
          }

          .products-carousel-btn.prev i {
            display: inline-block;
            transform: rotate(180deg);
          }

          .products-carousel-btn:active:not(:disabled) {
            transform: scale(0.94);
          }

          .products-carousel-btn:disabled {
            opacity: 0.36;
            cursor: default;
          }

          .products-carousel-wrap {
            display: block;
            position: relative;
            overflow: hidden;
          }

          .products-carousel-track {
            display: flex;
            align-items: stretch;
            gap: 12px;
            overflow: visible;
            touch-action: pan-y pinch-zoom;
          }

          .products-carousel-slide {
            flex: 0 0 86%;
            min-width: 0;
          }

          .products-carousel-slide > .reveal {
            height: 100%;
            min-width: 0;
          }

          /* Картка заповнює розтягнутий слайд → однакова висота в згорнутому
             стані, але може рости при розкритті (min-height, не height) */
          .products-carousel-slide > .reveal > div {
            min-height: 100%;
          }

          .products-carousel-fade {
            position: absolute;
            top: 0;
            bottom: 0;
            width: 26px;
            opacity: 0;
            pointer-events: none;
            transition: opacity var(--t2) var(--ease-out);
          }

          .products-carousel-fade.visible {
            opacity: 1;
          }

          .products-carousel-fade.left {
            left: 0;
            background: linear-gradient(to right, var(--c-ivory), transparent);
          }

          .products-carousel-fade.right {
            right: 0;
            background: linear-gradient(to right, transparent, var(--c-ivory));
          }
        }
      `}</style>
    </section>);

}

/* ── Block 9 — Partners ──────────────────────────────────── */
/* Кожне середовище / організація — окрема картка. Категорія (5 шт.) — бейдж. */
const PARTNER_ITEMS = [
{ cat: 'Підприємництво та управління', name: 'Декопак', desc: 'Створення та розвиток компанії. Досвід управління, побудови команди, розвитку процесів і передачі справи наступному поколінню.' },
{ cat: 'Освіта та професійне переосмислення', name: 'WPG Coaching Mastery Academy', desc: 'Глибоке переосмислення власного досвіду, внутрішніх обмежень і професійного прояву. Формування нового звучання себе в сучасних умовах.' },
{ cat: 'Освіта та професійне переосмислення', name: 'Women For The Future', desc: 'Середовище розвитку, де народжується внутрішня опора, ясність рішень і здатність рухатися до цілей свідомо та впевнено.' },
{ cat: 'Авторство, бренд і сучасний прояв', name: 'Expo 2024/2025', desc: 'Підприємництво як усвідомлений шлях. Розвиток особистого бренду, партнерств і професійної впізнаваності через живу присутність та авторство себе.' },
{ cat: 'Авторство, бренд і сучасний прояв', name: 'Mega Tour', desc: 'У сучасному ритмі справжній відпочинок — це повернення до себе. Кожна подорож, зовнішня чи внутрішня, може ставати точкою глибшого контакту із собою.' },
{ cat: 'Соціальні ініціативи та взаємодія', name: 'Ініціатива «Мрій та Досягай»', desc: 'Підтримка людей у відновленні віри в себе, пошуку нових можливостей і внутрішньої стійкості.' },
{ cat: 'Соціальні ініціативи та взаємодія', name: 'ВО «Козацький оберіг»', desc: 'Гнучкість, оперативність і включеність у спільну справу в час, коли підтримка та взаємодія мають особливу цінність.' },
{ cat: 'Культурні та суспільні проєкти', name: 'Броварський краєзнавчий музей', desc: '«Творимо історію зараз» — простір живої взаємодії, пам\'яті та спільних сенсів. Участь у створенні символічної стіни пам\'яті та книги як прояву об\'єднаної історії, що робить спільноту сильнішою.' }];

const PARTNER_CTA = { name: 'Стати партнером', cat: 'Запрошення', desc: 'Маєш ідею про спільний захід або колаборацію? Зв\'яжись зі мною.' };



function PartnerCard({ name, cat, desc, delay, defaultOpen }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <SR delay={delay}>
      <div
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={() => setOpen((p) => !p)}
        style={{
          padding: '20px 22px',
          border: `1px solid ${open ? 'oklch(0.915 0.022 295 / 0.45)' : 'var(--c-border-s)'}`,
          borderRadius: 'var(--r-md)',
          background: open ? 'oklch(0.915 0.022 295 / 0.055)' : 'var(--c-ivory)',
          boxShadow: open ? 'var(--sh-sm)' : 'none',
          transform: open ? 'translateY(-2px)' : 'none',
          transition: 'transform var(--t2) var(--ease-out), box-shadow var(--t2) var(--ease-out), background var(--t2) var(--ease-out), border-color var(--t2) var(--ease-out)',
          cursor: 'pointer',
          display: 'flex', flexDirection: 'column', gap: 9,
          height: '100%'
        }}>
        <span style={{
          fontSize: 11, fontWeight: 600, letterSpacing: '0.07em',
          textTransform: 'uppercase', lineHeight: 1.35,
          color: open ? 'oklch(0.48 0.07 295)' : 'var(--c-faint)',
          transition: 'color var(--t2)'
        }}>{cat}</span>

        <p style={{
          fontSize: 16, fontWeight: 500,
          color: 'var(--c-ink)', lineHeight: 1.3, letterSpacing: '-0.005em'
        }}>{name}</p>

        {/* Опис розкривається при наведенні / тапі */}
        <div style={{
          display: 'grid',
          gridTemplateRows: open ? '1fr' : '0fr',
          transition: REVEAL_HEIGHT_TRANSITION
        }}>
          <div style={{ overflow: 'hidden' }}>
            <p style={{
              fontSize: 13.5, lineHeight: 1.6, color: 'var(--c-subtle)', paddingTop: 4,
              opacity: open ? 1 : 0,
              transition: revealOpacityTransition(open)
            }}>{desc}</p>
          </div>
        </div>
      </div>
    </SR>);

}

/* ── Partner CTA card — full width ───────────────────────── */
function PartnerCTACard({ name, cat, desc, delay, onCTA }) {
  const [hov, setHov] = useState(false);
  return (
    <SR delay={delay}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          padding: '20px 28px',
          border: `1.5px dashed oklch(0.915 0.022 295 / ${hov ? 0.55 : 0.28})`,
          borderRadius: 'var(--r-md)',
          background: hov ? 'oklch(0.915 0.022 295 / 0.07)' : 'transparent',
          transition: 'background var(--t2) var(--ease-out), border-color var(--t2) var(--ease-out)',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 24,
          flexWrap: 'wrap'
        }}>
        <div>
          <span style={{
            fontSize: 11, fontWeight: 600, letterSpacing: '0.08em',
            textTransform: 'uppercase', color: 'var(--c-faint)', display: 'block', marginBottom: 6
          }}>{cat}</span>
          <p style={{ fontSize: 15, fontWeight: 400, color: 'oklch(0.52 0.055 295)', fontStyle: 'italic' }}>{name}</p>
        </div>
        <p style={{ fontSize: 14, color: 'var(--c-subtle)', lineHeight: 1.65, flex: 1, minWidth: 200 }}>{desc}</p>
        <button className="btn btn-primary btn-sm" onClick={onCTA} style={{ flexShrink: 0 }}>
          Обговорити <IcoArrowRight size={13} />
        </button>
      </div>
    </SR>);

}

function PartnersBlock({ onCTA }) {
  const carouselRef = React.useRef(null);
  const emblaRef = React.useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const regularPartners = PARTNER_ITEMS;
  const ctaPartner = PARTNER_CTA;

  /* Кожен слайд — колонка з 2 карток (2 ряди). 8 карток → 4 слайди. */
  const carouselSlides = [];
  for (let i = 0; i < regularPartners.length; i += 2) {
    carouselSlides.push(regularPartners.slice(i, i + 2));
  }

  const updateCarouselState = (embla) => {
    if (!embla) {
      setActiveSlide(0);
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }

    setActiveSlide(embla.selectedScrollSnap());
    setCanScrollPrev(embla.canScrollPrev());
    setCanScrollNext(embla.canScrollNext());
  };

  const scrollPartnersPrev = () => {
    emblaRef.current?.scrollPrev();
  };

  const scrollPartnersNext = () => {
    emblaRef.current?.scrollNext();
  };

  React.useEffect(() => {
    const node = carouselRef.current;
    const emblaFactory = window.emblaCarousel || window.EmblaCarousel;
    let embla = null;

    /* Карусель активна на всіх ширинах. Налаштування однакові,
       кількість видимих слайдів задається CSS (flex-basis). */
    if (node && emblaFactory) {
      embla = emblaFactory(node, {
        axis: 'x',
        align: 'start',
        dragFree: true,
        duration: 35,
        containScroll: 'trimSnaps'
      });
      emblaRef.current = embla;
      embla.on('select', () => updateCarouselState(embla));
      embla.on('reInit', () => updateCarouselState(embla));
      updateCarouselState(embla);
    } else {
      updateCarouselState(null);
    }

    return () => {
      if (embla) {
        embla.destroy();
        emblaRef.current = null;
      }
    };
  }, []);

  return (
    <section id="partners" style={{ paddingBlock: 'clamp(60px, 7vw, 96px)', background: 'var(--c-sand)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 48px)' }}>
        <SR><SectionLabel>Професійний шлях</SectionLabel></SR>

        <SR delay={70}>
          <h2 style={{
            fontSize: 'clamp(22px, 2.5vw, 34px)', fontWeight: 400,
            lineHeight: 1.25, letterSpacing: '-0.015em',
            margin: '20px 0 12px', maxWidth: 560
          }}>
            Професійні спільноти та <em>середовища розвитку</em>
          </h2>
        </SR>

        <SR delay={110}>
          <p style={{
            color: 'var(--c-faint)', fontSize: 13,
            marginBottom: 40, letterSpacing: '0.01em'
          }}>
            Гортай картки та наведи або тапни, щоб дізнатися <span style={{ whiteSpace: 'nowrap' }}>більше →</span>
          </p>
        </SR>

        <div className="partners-carousel-tools" aria-hidden="false">
          <div className="partners-carousel-hint">
            <span className="partners-carousel-hint-line" />
            <span>Потягни вбік</span>
          </div>

          <div className="partners-carousel-dots" aria-hidden="true">
            {carouselSlides.map((_, i) => (
              <span
                key={i}
                className={`partners-carousel-dot${i === activeSlide ? ' active' : ''}`}
              />
            ))}
          </div>

          <div className="partners-carousel-actions">
            <button
              className="partners-carousel-btn prev"
              type="button"
              aria-label="Попередній слайд партнерів"
              disabled={!canScrollPrev}
              onClick={scrollPartnersPrev}>
              <IcoArrowRight size={15} />
            </button>
            <button
              className="partners-carousel-btn"
              type="button"
              aria-label="Наступний слайд партнерів"
              disabled={!canScrollNext}
              onClick={scrollPartnersNext}>
              <IcoArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Карусель: 2 картки на слайд (2 ряди), активна на всіх ширинах */}
        <div className="partners-carousel-wrap" ref={carouselRef}>
          <div className="partners-carousel-track">
            {carouselSlides.map((slide, si) => (
              <div
                key={si}
                className={`partners-carousel-slide${slide.length === 1 ? ' single-card' : ''}`}>
                {slide.map((p, ci) => (
                  <PartnerCard key={p.name} {...p} delay={0} defaultOpen={si === 0 && ci === 0} />
                ))}
              </div>
            ))}
          </div>
          <div className={`partners-carousel-fade left${canScrollPrev ? ' visible' : ''}`} />
          <div className={`partners-carousel-fade right${canScrollNext ? ' visible' : ''}`} />
        </div>

        {/* "Стати партнером" — always below, outside the carousel */}
        <SR delay={220}>
          <div style={{ marginTop: 14 }}>
            <PartnerCTACard {...ctaPartner} delay={0} onCTA={() => onCTA({ title: 'Обговорити співпрацю', subtitle: 'Розкажи про свою ідею або захід — відповім найближчим часом.' })} />
          </div>
        </SR>
      </div>

      <style>{`
        .partners-carousel-tools {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin: -20px 0 18px;
        }

        /* Десктоп: усі елементи притиснуті праворуч */
        @media (min-width: 768px) {
          .partners-carousel-tools { justify-content: flex-end; }
          .partners-carousel-tools .partners-carousel-dots { flex: 0 0 auto; }
        }

        .partners-carousel-hint {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
          color: var(--c-faint);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.045em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .partners-carousel-hint-line {
          position: relative;
          display: block;
          width: 42px;
          height: 1px;
          background: linear-gradient(to right, transparent, oklch(0.70 0.005 60 / 0.8));
          overflow: hidden;
        }

        .partners-carousel-hint-line::after {
          content: "";
          position: absolute;
          top: -1px;
          left: 0;
          width: 14px;
          height: 3px;
          border-radius: 999px;
          background: oklch(0.70 0.005 60 / 0.75);
          animation: partners-hint-slide 1.8s var(--ease-out) infinite;
        }

        @keyframes partners-hint-slide {
          0% { transform: translateX(-16px); opacity: 0; }
          24% { opacity: 1; }
          72% { opacity: 1; }
          100% { transform: translateX(44px); opacity: 0; }
        }

        .partners-carousel-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          flex: 1;
        }

        .partners-carousel-dot {
          width: 5px;
          height: 5px;
          border-radius: 999px;
          background: oklch(0.70 0.005 60 / 0.32);
          transition: width var(--t2) var(--ease-out), background var(--t2) var(--ease-out);
        }

        .partners-carousel-dot.active {
          width: 18px;
          background: var(--c-fog);
        }

        .partners-carousel-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .partners-carousel-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--c-border);
          background: oklch(0.982 0.008 80 / 0.82);
          color: var(--c-subtle);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--sh-xs);
          cursor: pointer;
          transition: color var(--t1), background var(--t1), border-color var(--t1), opacity var(--t1), transform var(--t1);
        }

        .partners-carousel-btn:hover:not(:disabled) {
          color: var(--c-ink);
          border-color: oklch(0.915 0.022 295 / 0.55);
          background: var(--c-ivory);
        }

        .partners-carousel-btn.prev i { display: inline-block; transform: rotate(180deg); }
        .partners-carousel-btn:active:not(:disabled) { transform: scale(0.94); }
        .partners-carousel-btn:disabled { opacity: 0.36; cursor: default; }

        .partners-carousel-wrap {
          display: block;
          position: relative;
          overflow: hidden;
        }

        .partners-carousel-track {
          display: flex;
          gap: 12px;
          overflow: visible;
          touch-action: pan-y pinch-zoom;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .partners-carousel-track::-webkit-scrollbar { display: none; }

        /* Десктоп: ~2.5 слайда у вікні → 5 карток у 2 ряди.
           Авто-рядки: при розкритті картка росте, висота wrap підлаштовується. */
        .partners-carousel-slide {
          flex: 0 0 38%;
          min-width: 0;
          display: grid;
          grid-template-columns: 1fr;
          grid-template-rows: repeat(2, minmax(116px, max-content));
          align-content: start;
          gap: 12px;
        }

        .partners-carousel-slide > .reveal { height: 100%; min-width: 0; }
        .partners-carousel-slide.single-card > .reveal { grid-row: 1 / -1; }

        .partners-carousel-fade {
          position: absolute;
          top: 0; bottom: 0;
          width: 40px;
          z-index: 2;
          opacity: 0;
          pointer-events: none;
          transition: opacity var(--t2) var(--ease-out);
        }
        .partners-carousel-fade.visible { opacity: 1; }
        .partners-carousel-fade.left  { left: 0;  background: linear-gradient(to right, var(--c-sand), transparent); }
        .partners-carousel-fade.right { right: 0; background: linear-gradient(to right, transparent, var(--c-sand)); }

        @media (max-width: 1024px) {
          .partners-carousel-slide { flex: 0 0 52%; }
        }

        /* Мобільні — як було: 1 слайд у вікні, 2 картки стосом */
        @media (max-width: 767px) {
          .partners-carousel-tools { gap: 12px; margin: -20px 0 14px; }
          .partners-carousel-btn { width: 34px; height: 34px; }
          .partners-carousel-fade { width: 26px; }
          .partners-carousel-slide {
            flex: 0 0 86%;
            grid-template-rows: repeat(2, minmax(128px, max-content));
          }
        }
      `}</style>
    </section>);

}

/* ── Block 10 — FAQ ──────────────────────────────────────── */
const FAQ = [
{ q: 'Як проходить перша зустріч і що від неї очікувати?',
  a: 'Перша зустріч — це 30-хвилинне знайомство. Ми говоримо про те, що зараз відбувається в твоєму житті. Без діагнозів, без тиску. Просто щира розмова, після якої ти відчуєш, чи резонує цей простір для тебе.' },
{ q: 'Чим коучинг відрізняється від психотерапії?',
  a: 'Психотерапія зазвичай працює з минулим і психологічними травмами. Коучинг — зосереджений на сьогодні і на тому, куди ти хочеш рухатись. Я не ставлю діагнозів і не лікую. Я допомагаю тобі почути себе і знайти власний шлях.' },
{ q: 'Як зрозуміти, чи підходить мені цей формат?',
  a: "Якщо ти відчуваєш, що загубила контакт з собою або застрягла у ситуації, яку важко сформулювати — це вже знак. Перша зустріч нічого не зобов'язує. Просто дозволь собі спробувати." },
{ q: 'Онлайн чи офлайн — де відбуваються сесії?',
  a: 'Переважно онлайн — через Zoom або Google Meet. Це зручно, конфіденційно і дозволяє тобі бути у своєму безпечному просторі. Офлайн можливий за попередньою домовленістю.' },
{ q: 'Що відбувається між сесіями?',
  a: 'Між зустрічами залишається простір для рефлексії. Я не даю «домашніх завдань» у традиційному сенсі. Але іноді ми домовляємось про невеликі спостереження за собою — якщо ти цього хочеш.' },
{ q: 'Скільки часу потрібно, щоб відчути результат?',
  a: 'Перший зсув часто відчутний вже після першої-другої сесії. Глибші зміни — це процес. Але якщо ти відкрита до себе, результати приходять природно.' },
{ q: 'Чи можу я зупинити роботу в будь-який момент?',
  a: "Так. Завжди. Ніяких зобов'язань. Ти рухаєшся у своєму темпі — і тільки ти вирішуєш, скільки і як." }];


function FAQBlock() {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(0);

  return (
    <section id="faq" style={{ paddingBlock: 'clamp(72px, 9vw, 128px)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 48px)' }}>
        <SR><SectionLabel>Часті запитання</SectionLabel></SR>
        <SR delay={80}>
          <h2 style={{
            fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 400,
            lineHeight: 1.2, letterSpacing: '-0.018em',
            margin: '22px 0 48px'
          }}>
            Відповіді на <em>часті запитання</em>
          </h2>
        </SR>

        {/* Desktop: split sidebar layout */}
        <div className="faq-split" style={{
          display: 'grid',
          gridTemplateColumns: '2fr 3fr',
          gap: 0,
          border: '1px solid var(--c-border-s)',
          borderRadius: 'var(--r-lg)',
          overflow: 'hidden'
        }}>
          {/* Left — question list */}
          <div style={{ borderRight: '1px solid var(--c-border-s)' }}>
            {FAQ.map((item, i) =>
            <button key={i} onClick={() => setActive(i)} style={{
              display: 'flex', alignItems: 'flex-start', gap: 14,
              width: '100%', padding: '18px 22px',
              background: active === i ? 'oklch(0.915 0.022 295 / 0.07)' : 'transparent',
              border: 'none', borderBottom: i < FAQ.length - 1 ? '1px solid var(--c-border-s)' : 'none',
              cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
              transition: 'background var(--t2)'
            }}
            onMouseEnter={(e) => {if (active !== i) e.currentTarget.style.background = 'oklch(0.915 0.022 295 / 0.03)';}}
            onMouseLeave={(e) => {if (active !== i) e.currentTarget.style.background = 'transparent';}}>
                <span style={{
                fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
                color: active === i ? 'oklch(0.715 0.055 295)' : 'var(--c-faint)',
                flexShrink: 0, paddingTop: 2, fontVariantNumeric: 'tabular-nums',
                transition: 'color var(--t2)'
              }}>{String(i + 1).padStart(2, '0')}</span>
                <span style={{
                fontSize: 'clamp(14px, 1.4vw, 15px)', fontWeight: active === i ? 500 : 400, lineHeight: 1.5,
                color: active === i ? 'var(--c-ink)' : 'var(--c-subtle)',
                transition: 'color var(--t2)'
              }}>{item.q}</span>
              </button>
            )}
          </div>

          {/* Right — answer panel */}
          <div style={{
            padding: 'clamp(28px, 4vw, 44px)',
            background: 'var(--c-sand)',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            minHeight: 280
          }}>
            <div>
              <p style={{
                fontSize: 11, fontWeight: 600, letterSpacing: '0.08em',
                textTransform: 'uppercase', color: 'oklch(0.715 0.055 295)',
                marginBottom: 18
              }}>
                {String(active + 1).padStart(2, '0')} / {String(FAQ.length).padStart(2, '0')}
              </p>
              <p style={{
                fontSize: 'clamp(15px, 1.7vw, 18px)', fontWeight: 500,
                lineHeight: 1.55, color: 'var(--c-ink)', marginBottom: 20
              }}>
                {FAQ[active]?.q}
              </p>
              <p style={{
                fontSize: 15, lineHeight: 1.8, color: 'var(--c-subtle)',
                fontStyle: 'italic'
              }}>
                {FAQ[active]?.a}
              </p>
            </div>

            {/* Nav arrows */}
            <div style={{ display: 'flex', gap: 8, marginTop: 32 }}>
              <button onClick={() => setActive((p) => Math.max(0, p - 1))}
              disabled={active === 0}
              style={{
                width: 44, height: 44, borderRadius: '50%',
                border: '1px solid var(--c-border)',
                background: 'transparent', cursor: active === 0 ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: active === 0 ? 'var(--c-faint)' : 'var(--c-subtle)',
                transition: 'background var(--t1), color var(--t1)', fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => {if (active > 0) {e.currentTarget.style.background = 'var(--c-ivory)';e.currentTarget.style.color = 'var(--c-ink)';}}}
              onMouseLeave={(e) => {e.currentTarget.style.background = 'transparent';e.currentTarget.style.color = active === 0 ? 'var(--c-faint)' : 'var(--c-subtle)';}}>
                <span style={{ display: 'flex', transform: 'rotate(180deg)' }}><IcoArrowRight size={16} /></span>
              </button>
              <button onClick={() => setActive((p) => Math.min(FAQ.length - 1, p + 1))}
              disabled={active === FAQ.length - 1}
              style={{
                width: 44, height: 44, borderRadius: '50%',
                border: '1px solid var(--c-border)',
                background: 'transparent', cursor: active === FAQ.length - 1 ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: active === FAQ.length - 1 ? 'var(--c-faint)' : 'var(--c-subtle)',
                transition: 'background var(--t1), color var(--t1)', fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => {if (active < FAQ.length - 1) {e.currentTarget.style.background = 'var(--c-ivory)';e.currentTarget.style.color = 'var(--c-ink)';}}}
              onMouseLeave={(e) => {e.currentTarget.style.background = 'transparent';e.currentTarget.style.color = active === FAQ.length - 1 ? 'var(--c-faint)' : 'var(--c-subtle)';}}>
                <IcoArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile: vertical accordion */}
        <div className="faq-mobile" style={{ display: 'none' }}>
          {FAQ.map((item, i) =>
          <SR key={i} delay={i * 40}>
              <AccItem t={item.q} a={item.a}
            open={mobileOpen === i}
            onToggle={() => setMobileOpen((p) => p === i ? null : i)} />
            </SR>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .faq-split  { display: none !important; }
          .faq-mobile { display: block !important; }
        }
      `}</style>
    </section>);

}

/* ── Block 11 — Contact CTA ──────────────────────────────── */
function ContactBlock({ onCTA }) {
  return (
    <section id="contact" style={{ paddingBlock: 'clamp(60px, 8vw, 120px)', background: 'var(--c-sand)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 48px)' }}>
        <SR>
          <div style={{
            background: 'var(--c-fog)',
            border: '1px solid var(--c-border-s)',
            borderRadius: 'var(--r-xl)',
            padding: 'clamp(48px, 7vw, 88px) clamp(32px, 6vw, 80px)',
            textAlign: 'center'
          }}>
            <IcoStar size={18} style={{ color: 'var(--c-faint)', display: 'block', margin: '0 auto 28px' }} />
            <h2 style={{
              fontSize: 'clamp(28px, 4.5vw, 58px)',
              fontWeight: 300, lineHeight: 1.12,
              letterSpacing: '-0.025em', marginBottom: 22
            }}>
              Якщо ти відчула:<br />«<em>Це про мене</em>» — напиши мені зараз
            </h2>
            <p style={{
              color: 'var(--c-subtle)', fontSize: 16, lineHeight: 1.75,
              maxWidth: 440, margin: '0 auto 40px'
            }}>
              Перша 15-хвилинна діагностична зустріч — крок до внутрішньої рівноваги.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-dark" onClick={onCTA} style={{ fontSize: 15, padding: '15px 34px' }}>
                Записатися на консультацію
              </button>
              <a href="tel:0971015363" className="btn btn-ghost">
                <IcoPhone size={16} /> 097 101 53 63
              </a>
            </div>
          </div>
        </SR>
      </div>
    </section>);

}

/* ── Block 12 — Footer ───────────────────────────────────── */
function Footer({ onCTA, onPrivacy }) {
  const linkSt = {
    display: 'block', fontSize: 14, color: 'var(--c-subtle)',
    padding: '5px 0', transition: 'color var(--t1)'
  };
  return (
    <footer style={{
      borderTop: '1px solid var(--c-border-s)',
      paddingBlock: 'clamp(40px, 5vw, 64px)'
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 48px)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 'clamp(28px, 5vw, 56px)',
          marginBottom: 48
          }}>
          {/* Brand */}
          <div>
            <div className="footer-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14, cursor: 'pointer' }}>
              <LogoMark size={26} />
              <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Improvelity</span>
            </div>
            <p className="footer-brand-desc" style={{ fontSize: 14, color: 'var(--c-subtle)', lineHeight: 1.65, maxWidth: 190 }}>
              Простір для повернення до себе. Коучинг з Тетяною Гороховською.
            </p>
          </div>

          {/* Nav — footer: key actions only */}
          <div>
            <p className="footer-section-title" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--c-faint)', marginBottom: 16 }}>Навігація</p>
            {[
            { label: 'Записатися на коучинг', id: 'products' },
            { label: 'Відвідати подію', id: 'partners' },
            { label: 'FAQ', id: 'faq' },
            { label: 'Контакт', id: 'contact' }].
            map((item) =>
            <button key={item.label}
            onClick={() => scrollToSection(item.id)}
            className="footer-link"
            style={{ ...linkSt, background: 'none', border: 'none', fontFamily: 'inherit', cursor: 'pointer', textAlign: 'left', padding: '5px 0' }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--c-ink)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--c-subtle)'}>
                {item.label}
              </button>
            )}
          </div>

          {/* Contact */}
          <div>
            <p className="footer-section-title" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--c-faint)', marginBottom: 16 }}>Контакти</p>
            <a href="tel:0971015363" className="footer-link footer-phone" style={{ ...linkSt, display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
              <IcoPhone size={18} /> 097 101 53 63
            </a>
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              {[
              { ico: <IcoInstagram size={20} />, href: 'https://instagram.com/improvelity_life_coach', label: 'Instagram' },
              { ico: <IcoFacebook size={20} />, href: 'https://www.facebook.com/tetana.gorohovs.ka.608368/', label: 'Facebook' },
              { ico: <IcoLinkedin size={20} />, href: 'https://www.linkedin.com/in/%D1%82%D0%B5%D1%82%D1%8F%D0%BD%D0%B0-%D0%B3%D0%BE%D1%80%D0%BE%D1%85%D0%BE%D0%B2%D1%81%D1%8C%D0%BA%D0%B0-148b25271', label: 'LinkedIn' }].
              map((s) =>
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label} style={{
                width: 34, height: 34, borderRadius: 'var(--r-sm)',
                border: '1px solid var(--c-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--c-faint)', transition: 'color var(--t1), background var(--t1)'
              }}
              onMouseEnter={(e) => {e.currentTarget.style.color = 'var(--c-ink)';e.currentTarget.style.background = 'var(--c-sand)';}}
              onMouseLeave={(e) => {e.currentTarget.style.color = 'var(--c-faint)';e.currentTarget.style.background = 'transparent';}}>
                {s.ico}</a>
              )}
            </div>
          </div>

          {/* CTA */}
          <div>
            <p className="footer-cta-copy" style={{ fontSize: 14, color: 'var(--c-subtle)', lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic', fontWeight: 300 }}>
              і якщо сьогодні не той день — це теж початок
            </p>
            <button className="btn btn-primary btn-sm" onClick={() => onCTA({ title: 'Зворотній зв\'язок', subtitle: 'Напиши своє питання або залиш контакт — відповім найближчим часом.' })}>
              Зворотній зв'язок <IcoArrowRight size={13} />
            </button>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--c-border-s)', paddingTop: 24,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12
        }}>
          <p style={{ fontSize: 14, color: 'var(--c-faint)' }}>© 2026 Improvelity. Тетяна Гороховська.</p>
          <a href="#" style={{ fontSize: 14, color: 'var(--c-faint)', transition: 'color var(--t1)' }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--c-subtle)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--c-faint)'}
          onClick={(e) => {e.preventDefault();onPrivacy();}}>
            Конфіденційність
          </a>
        </div>
      </div>
      <style>{`
        @media (max-width: 767px) {
          .footer-brand-desc {
            font-size: 14px !important;
          }

          .footer-section-title {
            font-size: 11px !important;
          }

          .footer-link {
            font-size: 14px !important;
            padding-top: 6px !important;
            padding-bottom: 6px !important;
          }

          .footer-cta-copy {
            font-size: 14px !important;
          }

          .footer-phone {
            font-size: 14px !important;
          }
        }
      `}</style>
    </footer>);

}

/* ── Privacy Policy Modal ────────────────────────────────── */
function PrivacyModal({ open, onClose }) {
  const sections = [
  {
    title: 'Які дані ми збираємо',
    text: 'Під час заповнення форми на сайті ми збираємо лише ті дані, які ти надаєш добровільно: ім\'я, адресу електронної пошти або номер телефону, а також короткий опис запиту (якщо ти вирішила його залишити). Ці дані є мінімально необхідними для зв\'язку з тобою.'
  },
  {
    title: 'Як ми використовуємо твої дані',
    text: 'Надані дані використовуються виключно для організації консультації або відповіді на твоє повідомлення. Ми не використовуємо їх для маркетингових розсилок без твоєї згоди, не передаємо третім особам і не продаємо.'
  },
  {
    title: 'Зберігання і захист',
    text: 'Твої контактні дані зберігаються в захищеному середовищі. Ми вживаємо розумних технічних і організаційних заходів, щоб запобігти несанкціонованому доступу до них. Ти можеш у будь-який момент попросити видалити свої дані — написавши нам напряму.'
  },
  {
    title: 'Файли cookie',
    text: 'Цей сайт використовує лише технічно необхідні файли cookie для коректної роботи. Аналітичні або рекламні cookie не застосовуються.'
  },
  {
    title: 'Твої права',
    text: 'Ти маєш право у будь-який час: отримати доступ до своїх даних, виправити їх, попросити видалити або обмежити обробку. Для цього напиши нам на контактну адресу, вказану на сайті.'
  },
  {
    title: 'Контакт',
    text: 'З питань конфіденційності: телефон 097 101 53 63 або через форму на сайті. Відповімо найближчим часом.'
  }];


  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ paddingRight: 8 }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--c-faint)', marginBottom: 12 }}>
          Improvelity · Тетяна Гороховська
        </p>
        <h3 style={{ fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 300, letterSpacing: '-0.015em', marginBottom: 24 }}>
          Політика конфіденційності
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {sections.map((s) =>
          <div key={s.title}>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--c-ink)', marginBottom: 6 }}>{s.title}</p>
              <p style={{ fontSize: 13, color: 'var(--c-subtle)', lineHeight: 1.72 }}>{s.text}</p>
            </div>
          )}
        </div>
        <p style={{ fontSize: 11, color: 'var(--c-faint)', marginTop: 28, fontStyle: 'italic' }}>
          Останнє оновлення: травень 2026
        </p>
      </div>
    </Modal>);

}

Object.assign(window, { ProcessBlock, ProductsBlock, PartnersBlock, FAQBlock, ContactBlock, Footer, PrivacyModal });
