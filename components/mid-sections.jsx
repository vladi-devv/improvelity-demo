const { useState } = React;
const REVEAL_HEIGHT_TRANSITION = 'grid-template-rows 380ms cubic-bezier(0.25, 0.46, 0.45, 0.94)';
const revealOpacityTransition = (open) => `opacity 280ms cubic-bezier(0.25, 0.46, 0.45, 0.94) ${open ? '80ms' : '0ms'}`;

/* ── Block 3 — Intro / Questions ────────────────────────── */
const QUESTIONS = [
{ q: 'Зупинись на хвилину. Що зараз важливо?',
  a: 'Спокійно усвідомлюю, що зараз можу обрати.' },
{ q: 'Навіщо це тобі особисто?',
  a: 'Тут не потрібно ставати кращим.' },
{ q: 'На що в собі можеш опертися сьогодні?',
  a: 'Достатньо бути собою, побачити себе цілісно і рухатися далі з ясністю та опорою.' }];

/* Horizontal numbered row — question left, answer below */
function QuestionRow({ q, a, num }) {
  const [active, setActive] = useState(false);
  return (
    <div
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive((p) => !p)}
      className="question-row"
      style={{
        display: 'grid',
        gridTemplateColumns: '56px 1px 1fr',
        gap: '0 28px',
        alignItems: 'start',
        padding: '28px 0',
        borderBottom: '1px solid var(--c-border-s)',
        cursor: 'pointer'
      }}>

      {/* Large italic number */}
      <span style={{
        fontSize: 36, fontWeight: 300, fontStyle: 'italic',
        lineHeight: 1, letterSpacing: '-0.03em',
        color: active ? 'oklch(0.715 0.045 295)' : 'var(--c-border)',
        transition: 'color var(--t3)',
        paddingTop: 3
      }}>{num}</span>

      {/* Vertical divider */}
      <div style={{
        width: 1, alignSelf: 'stretch',
        background: active ? 'oklch(0.915 0.022 295 / 0.5)' : 'var(--c-border-s)',
        transition: 'background var(--t3)',
        minHeight: 40
      }} />

      {/* Question + answer below */}
      <div>
        <p style={{
          fontSize: 'clamp(16px, 1.6vw, 18px)', fontWeight: active ? 500 : 400,
          lineHeight: 1.5, color: active ? 'var(--c-ink)' : 'var(--c-subtle)',
          transition: 'color var(--t2)'
        }}>{q}</p>

        <div style={{
          display: 'grid',
          gridTemplateRows: active ? '1fr' : '0fr',
          transition: REVEAL_HEIGHT_TRANSITION
        }}>
          <div style={{ overflow: 'hidden' }}>
            <p style={{
              fontSize: 15, lineHeight: 1.72, color: 'var(--c-subtle)',
              fontStyle: 'italic', paddingTop: 10,
              opacity: active ? 1 : 0,
              transition: revealOpacityTransition(active)
            }}>{a}</p>
          </div>
        </div>
      </div>
    </div>);

}

function IntroBlock() {
  return (
    <section id="intro" style={{ paddingBlock: 'clamp(72px, 9vw, 128px)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 48px)' }}>
        <SR><SectionLabel>Знайомство</SectionLabel></SR>

        {/* Header — full width */}
        <SR delay={80}>
          <h2 style={{
            fontSize: 'clamp(28px, 3.5vw, 46px)',
            fontWeight: 400, lineHeight: 1.18,
            letterSpacing: '-0.018em',
            margin: '22px 0 18px', maxWidth: 580,
          }}>
            Зупинись. Відчуй себе.<br />Знайди свій шлях.
          </h2>
        </SR>
        <SR delay={110}>
          <p style={{ color: 'var(--c-subtle)', lineHeight: 1.75, fontSize: 16, maxWidth: 500, marginBottom: 10 }}>
            Коучинг починається з маленького кроку всередину. Ці питання — не задача.
            Вони просто запрошують тебе зупинитися.
          </p>
        </SR>
        <SR delay={130}>
          <p style={{ color: 'var(--c-faint)', fontSize: 13, marginBottom: 36, letterSpacing: '0.02em' }}>
            Наведи або тапни на рядок, щоб відчути <span style={{ whiteSpace: 'nowrap' }}>відповідь →</span>
          </p>
        </SR>

        {/* Questions left + quote bottom-right */}
        <div className="intro-split" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'clamp(28px, 4vw, 52px)',
          alignItems: 'stretch',
        }}>
          {/* Left — question rows */}
          <div style={{ borderTop: '1px solid var(--c-border-s)' }}>
            {QUESTIONS.map((item, i) => (
              <SR key={i} delay={i * 80}>
                <QuestionRow {...item} num={`0${i + 1}`} />
              </SR>
            ))}
          </div>

          {/* Right — quote fills full height, card at bottom */}
          <SR type="reveal-fade" delay={240} style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
            <div style={{
              background: 'var(--c-sand)',
              border: '1px solid var(--c-border-s)',
              borderRadius: 'var(--r-lg)',
              padding: 'clamp(22px, 2.5vw, 32px)',
            }}>
              <IcoStar size={14} style={{ color: 'var(--c-faint)', display: 'block', marginBottom: 16 }} />
              <blockquote style={{
                fontSize: 'clamp(15px, 1.4vw, 18px)',
                fontWeight: 300, fontStyle: 'italic',
                lineHeight: 1.72, color: 'var(--c-ink)',
                marginBottom: 16, letterSpacing: '-0.01em',
              }}>
                «Тут не потрібно ставати кращим. Достатньо бути собою,
                побачити себе цілісно і рухатися далі з ясністю та опорою.»
              </blockquote>
              <p style={{
                fontSize: 11, color: 'var(--c-faint)', fontWeight: 500,
                letterSpacing: '0.05em', textTransform: 'uppercase',
              }}>
                — Тетяна Гороховська
              </p>
            </div>
          </SR>
        </div>
      </div>
    </section>);

}

/* ── Block 4 — 7 Results ─────────────────────────────────── */
const RESULTS = [
{ ico: <IcoSparkle size={22} />, title: 'Ясність у складних ситуаціях', reveal: 'Навіть хвилина усвідомлення показує, що робити далі' },
{ ico: <IcoAnchor size={22} />, title: 'Відновлена внутрішня опора', reveal: 'Рішення приймаються спокійно, без паніки' },
{ ico: <IcoZap size={22} />, title: 'Енергія та натхнення', reveal: 'Легкість і бажання діяти' },
{ ico: <IcoEye size={22} />, title: 'Нові можливості', reveal: 'Там, де раніше був «стоп», відкриваються шляхи' },
{ ico: <IcoCheckCircle size={22} />, title: 'Рішення без сумнівів', reveal: 'Вибір із власної сили, а не страху' },
{ ico: <IcoLeaf size={22} />, title: 'Спокій і гармонія', reveal: 'Менше шуму, більше присутності' },
{ ico: <IcoHeart size={22} />, title: 'Відчуття свого життя', reveal: 'Ясність і впевненість у власному виборі' }];


function ResultCard({ ico, title, reveal, delay, index, span = 1 }) {
  const [hov, setHov] = useState(false);
  const num = String(index + 1).padStart(2, '0');
  const wide = span >= 2;
  const promoted = span >= 3;
  const open = hov || wide;
  return (
    <SR delay={delay} style={span > 1 ? { gridColumn: `span ${span}` } : undefined}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        onClick={() => setHov((p) => !p)}
        style={{
          padding: promoted ? '32px 32px' : wide ? '28px 26px' : '24px 22px',
          border: `1px solid ${hov ? 'oklch(0.915 0.022 295 / 0.50)' : 'var(--c-border-s)'}`,
          borderRadius: 'var(--r-md)',
          background: hov ? 'oklch(0.915 0.022 295 / 0.058)' : 'var(--c-ivory)',
          boxShadow: hov ? 'var(--sh-md)' : 'var(--sh-xs)',
          transform: hov ? 'translateY(-4px)' : 'none',
          transition: 'transform var(--t2) var(--ease-out), box-shadow var(--t2), background var(--t3), border-color var(--t3)',
          cursor: 'pointer',
          display: 'flex', flexDirection: 'column', gap: promoted ? 18 : 14,
          position: 'relative', overflow: 'hidden',
        }}>
        {/* Numbered watermark */}
        <span style={{
          position: 'absolute', top: 12, right: 16,
          fontSize: promoted ? 80 : wide ? 64 : 52, fontWeight: 700,
          lineHeight: 1, letterSpacing: '-0.04em',
          color: hov ? 'oklch(0.715 0.045 295 / 0.28)' : 'oklch(0.92 0.008 78 / 0.6)',
          transition: 'color var(--t3)',
          userSelect: 'none', pointerEvents: 'none',
          fontVariantNumeric: 'tabular-nums'
        }}>{num}</span>

        <div style={{
          color: hov ? 'oklch(0.62 0.065 295)' : 'var(--c-faint)',
          transition: 'color var(--t3), transform var(--t3) var(--ease-out)',
          transform: hov ? 'scale(1.1)' : 'none',
          width: 'fit-content'
        }}>
          {React.cloneElement(ico, { size: promoted ? 28 : wide ? 24 : 22 })}
        </div>
        <p style={{
          fontSize: promoted ? 17 : wide ? 16 : 15,
          fontWeight: 500, lineHeight: 1.38, color: 'var(--c-ink)',
          maxWidth: promoted ? 400 : undefined,
        }}>{title}</p>
        {/* Smooth height reveal — always open for wide/promoted cards */}
        <div style={{
          display: 'grid',
          gridTemplateRows: open ? '1fr' : '0fr',
          transition: REVEAL_HEIGHT_TRANSITION
        }}>
          <div style={{ overflow: 'hidden' }}>
            <p style={{
              fontSize: 14, lineHeight: 1.62, color: 'var(--c-subtle)',
              opacity: open ? 1 : 0,
              paddingTop: 2,
              transition: revealOpacityTransition(open)
            }}>{reveal}</p>
          </div>
        </div>
      </div>
    </SR>);

}

/* ── Featured result card (7th) — full-width horizontal ─── */
function FeaturedResultCard({ ico, title, reveal }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={() => setHov((p) => !p)}
      className="featured-result-card"
      style={{
        padding: 'clamp(22px, 3vw, 32px) clamp(24px, 3vw, 36px)',
        border: `1px solid ${hov ? 'oklch(0.915 0.022 295 / 0.55)' : 'oklch(0.915 0.022 295 / 0.30)'}`,
        borderRadius: 'var(--r-md)',
        background: hov ? 'oklch(0.915 0.022 295 / 0.09)' : 'oklch(0.915 0.022 295 / 0.05)',
        boxShadow: hov ? 'var(--sh-md)' : 'var(--sh-xs)',
        transform: hov ? 'translateY(-2px)' : 'none',
        transition: 'transform var(--t2) var(--ease-out), box-shadow var(--t2) var(--ease-out), background var(--t2) var(--ease-out), border-color var(--t2) var(--ease-out)',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        gap: 24, alignItems: 'center',
        cursor: 'pointer'
      }}>
      {/* Icon */}
      <div style={{
        color: 'oklch(0.62 0.065 295)',
        transition: 'transform var(--t3) var(--ease-out)',
        transform: hov ? 'scale(1.12)' : 'none'
      }}>
        {React.cloneElement(ico, { size: 28 })}
      </div>

      {/* Text */}
      <div>
        <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--c-ink)', marginBottom: 5, letterSpacing: '-0.005em' }}>{title}</p>
        <p style={{ fontSize: 14, color: 'var(--c-subtle)', lineHeight: 1.65 }}>{reveal}</p>
      </div>

      {/* Accent tag */}
      <div style={{
        padding: '5px 14px',
        border: '1px solid oklch(0.915 0.022 295 / 0.4)',
        borderRadius: 'var(--r-pill)',
        fontSize: 11, fontWeight: 500,
        letterSpacing: '0.05em', textTransform: 'uppercase',
        color: 'oklch(0.52 0.055 295)',
        opacity: hov ? 1 : 0.5,
        transition: 'opacity var(--t2)',
        whiteSpace: 'nowrap'
      }}>
        Ключовий стан
      </div>
    </div>);

}

function ResultsBlock({ onCTA }) {
  return (
    <section id="results" style={{ paddingBlock: 'clamp(72px, 9vw, 128px)', background: 'var(--c-sand)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 48px)' }}>
        <SR><SectionLabel>7 результатів клієнток</SectionLabel></SR>

        <SR delay={80}>
          <h2 style={{
            fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 400,
            lineHeight: 1.2, letterSpacing: '-0.018em',
            margin: '22px 0 10px', maxWidth: 540
          }}>
            Відчуй себе і поверни <em>внутрішню опору</em>
          </h2>
        </SR>

        <SR delay={120}>
          <p style={{
            color: 'var(--c-faint)', fontSize: 13, marginBottom: 40,
            letterSpacing: '0.02em'
          }}>
            Наведи або тапни на картку, щоб відчути <span style={{ whiteSpace: 'nowrap' }}>стан →</span>
          </p>
        </SR>

        {/* Asymmetric 4-col diagonal: [3+1] [1+2+1] [1+3] */}
        <div className="grid-results-main" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 14,
          alignItems: 'start',
        }}>
          {/* Row 1: big-left span-3, narrow span-1 */}
          <ResultCard {...RESULTS[0]} index={0} delay={0}   span={3} />
          <ResultCard {...RESULTS[1]} index={1} delay={80}  span={1} />
          {/* Row 2: narrow, medium span-2, narrow */}
          <ResultCard {...RESULTS[2]} index={2} delay={140} span={1} />
          <ResultCard {...RESULTS[3]} index={3} delay={180} span={2} />
          <ResultCard {...RESULTS[4]} index={4} delay={220} span={1} />
          {/* Row 3: narrow, featured span-3 */}
          <ResultCard {...RESULTS[5]} index={5} delay={260} span={1} />
          <SR delay={300} style={{ gridColumn: 'span 3' }}>
            <FeaturedResultCard {...RESULTS[6]} />
          </SR>
        </div>

        <SR delay={200}>
          <div style={{ marginTop: 52, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn btn-dark" onClick={onCTA}>
              Записатися на консультацію
            </button>
            <a href="tel:0971015363" className="btn btn-ghost">
              <IcoPhone size={14} /> Подзвонити
            </a>
          </div>
        </SR>
      </div>
    </section>);

}

/* ── Block 5 — Before / After ────────────────────────────── */
const BEFORE = [
{ ico: <IcoCloudRain size={20} />, t: 'Хаос і сумніви', d: 'Відчуваю, що загубилась' },
{ ico: <IcoHelpCircle size={20} />, t: 'Розгубленість', d: 'Не розумію, куди рухатись' },
{ ico: <IcoWaves size={20} />, t: 'Втома', d: 'Тримаюся, але сил все менше' }];

const AFTER = [
{ ico: <IcoSun size={20} />, t: 'Ясність у собі', d: 'Знаю, що робити далі' },
{ ico: <IcoAnchor size={20} />, t: 'Відновлена опора', d: 'Рішення приходять спокійно, без паніки' },
{ ico: <IcoEye size={20} />, t: 'Нові можливості', d: 'Помічаю шляхи, де раніше був «стоп»' },
{ ico: <IcoHeart size={20} />, t: 'Відчуття свого життя', d: 'Це моє життя, мої рішення, моя сила' }];


function StateCard({ ico, t, d, variant, delay }) {
  const [hov, setHov] = useState(false);
  const isAfter = variant === 'after';
  return (
    <SR delay={delay}>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        onClick={() => setHov((p) => !p)}
        style={{
          padding: '22px 20px',
          border: `1px solid ${hov ?
          isAfter ? 'oklch(0.72 0.07 140 / 0.5)' : 'oklch(0.72 0.04 250 / 0.5)' :
          'var(--c-border-s)'}`,
          borderRadius: 'var(--r-md)',
          background: hov ?
          isAfter ? 'oklch(0.918 0.018 140 / 0.14)' : 'oklch(0.918 0.005 250 / 0.18)' :
          isAfter ? 'oklch(0.948 0.010 140 / 0.28)' : 'oklch(0.935 0.004 250 / 0.25)',
          transform: hov ? 'translateY(-3px)' : 'none',
          boxShadow: hov ? 'var(--sh-sm)' : 'none',
          transition: 'transform var(--t2) var(--ease-out), box-shadow var(--t2) var(--ease-out), background var(--t2) var(--ease-out), border-color var(--t2) var(--ease-out)',
          cursor: 'pointer'
        }}>
        <div style={{
          color: hov ?
          isAfter ? 'oklch(0.52 0.09 140)' : 'oklch(0.55 0.06 250)' :
          'var(--c-faint)',
          marginBottom: 12,
          transition: 'color var(--t2)'
        }}>{ico}</div>
        <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--c-ink)', marginBottom: 7 }}>{t}</p>
        <div style={{
          display: 'grid',
          gridTemplateRows: hov ? '1fr' : '0fr',
          transition: REVEAL_HEIGHT_TRANSITION
        }}>
          <div style={{ overflow: 'hidden' }}>
            <p style={{
              fontSize: 14, color: 'var(--c-subtle)', lineHeight: 1.58,
              paddingTop: 2,
              opacity: hov ? 1 : 0,
              transition: revealOpacityTransition(hov)
            }}>{d}</p>
          </div>
        </div>
      </div>
    </SR>);

}

function BeforeAfterBlock() {
  const beforeAfterCarouselRef = React.useRef(null);
  const beforeAfterEmblaRef = React.useRef(null);
  const [activeBeforeAfterSlide, setActiveBeforeAfterSlide] = useState(0);
  const [canBeforeAfterPrev, setCanBeforeAfterPrev] = useState(false);
  const [canBeforeAfterNext, setCanBeforeAfterNext] = useState(false);

  const updateBeforeAfterState = (embla) => {
    if (!embla) {
      setActiveBeforeAfterSlide(0);
      setCanBeforeAfterPrev(false);
      setCanBeforeAfterNext(false);
      return;
    }

    setActiveBeforeAfterSlide(embla.selectedScrollSnap());
    setCanBeforeAfterPrev(embla.canScrollPrev());
    setCanBeforeAfterNext(embla.canScrollNext());
  };

  const scrollBeforeAfterPrev = () => {
    beforeAfterEmblaRef.current?.scrollPrev();
  };

  const scrollBeforeAfterNext = () => {
    beforeAfterEmblaRef.current?.scrollNext();
  };

  React.useEffect(() => {
    const node = beforeAfterCarouselRef.current;
    const emblaFactory = window.emblaCarousel || window.EmblaCarousel;
    const media = window.matchMedia('(max-width: 767px)');
    let embla = null;

    const setup = () => {
      if (embla) {
        embla.destroy();
        embla = null;
        beforeAfterEmblaRef.current = null;
      }

      if (node && media.matches && emblaFactory) {
        embla = emblaFactory(node, {
          axis: 'x',
          align: 'start',
          dragFree: true,
          duration: 35,
          containScroll: 'trimSnaps'
        });
        beforeAfterEmblaRef.current = embla;
        embla.on('select', () => updateBeforeAfterState(embla));
        embla.on('reInit', () => updateBeforeAfterState(embla));
        updateBeforeAfterState(embla);
      } else {
        updateBeforeAfterState(null);
      }
    };

    setup();
    media.addEventListener('change', setup);

    return () => {
      media.removeEventListener('change', setup);
      if (embla) {
        embla.destroy();
        beforeAfterEmblaRef.current = null;
      }
    };
  }, []);

  return (
    <section id="before-after" style={{ paddingBlock: 'clamp(72px, 9vw, 128px)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', paddingInline: 'clamp(20px, 3vw, 48px)' }}>
        <SR><SectionLabel>Стан до і після</SectionLabel></SR>

        <SR delay={80}>
          <h2 style={{
            fontSize: 'clamp(26px, 3vw, 42px)', fontWeight: 400,
            lineHeight: 1.2, letterSpacing: '-0.018em',
            margin: '22px 0 18px', maxWidth: 480
          }}>
            Де ти зараз — і де<br />можеш бути <em>після</em>
          </h2>
        </SR>

        <SR delay={110}>
          <p style={{ color: 'var(--c-faint)', fontSize: 13, marginBottom: 30, letterSpacing: '0.02em' }}>
            Наведи або тапни на картку, щоб відчути <span style={{ whiteSpace: 'nowrap' }}>стан →</span>
          </p>
        </SR>

        <div className="before-after-carousel-tools">
          <div className="before-after-flow">
            <span>До</span>
            <span className="before-after-flow-line" />
            <span>Після</span>
          </div>

          <div className="before-after-carousel-dots" aria-hidden="true">
            {[0, 1].map((i) => (
              <span
                key={i}
                className={`before-after-carousel-dot${i === activeBeforeAfterSlide ? ' active' : ''}`}
              />
            ))}
          </div>

          <div className="before-after-carousel-actions">
            <button
              className="before-after-carousel-btn prev"
              type="button"
              aria-label="Попередній стан"
              disabled={!canBeforeAfterPrev}
              onClick={scrollBeforeAfterPrev}>
              <IcoArrowRight size={15} />
            </button>
            <button
              className="before-after-carousel-btn"
              type="button"
              aria-label="Наступний стан"
              disabled={!canBeforeAfterNext}
              onClick={scrollBeforeAfterNext}>
              <IcoArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="before-after-carousel-wrap" ref={beforeAfterCarouselRef}>
          <div className="before-after-carousel-track">
            <div className="before-after-carousel-slide">
              <div className="split-ba-before" style={{
                background: 'oklch(0.938 0.005 250 / 0.35)',
                borderRadius: 'var(--r-lg)',
                padding: 'clamp(20px, 3vw, 36px)',
                border: '1px solid oklch(0.92 0.005 250 / 0.4)'
              }}>
                <p style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: '0.09em',
                  textTransform: 'uppercase', color: 'oklch(0.62 0.030 250)',
                  marginBottom: 16,
                }}>Стан до</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {BEFORE.map((c, i) => <StateCard key={i} {...c} variant="before" delay={i * 60} />)}
                </div>
              </div>
            </div>

            <div className="before-after-carousel-slide">
              <div className="split-ba-after" style={{
                background: 'oklch(0.944 0.012 140 / 0.28)',
                borderRadius: 'var(--r-lg)',
                padding: 'clamp(20px, 3vw, 36px)',
                border: '1px solid oklch(0.72 0.07 140 / 0.25)'
              }}>
                <p style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: '0.09em',
                  textTransform: 'uppercase', color: 'oklch(0.52 0.09 140)',
                  marginBottom: 16,
                }}>Стан після</p>
                <div className="grid-after" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                  {AFTER.map((c, i) => <StateCard key={i} {...c} variant="after" delay={i * 60} />)}
                </div>
              </div>
            </div>
          </div>
          <div className={`before-after-carousel-fade left${canBeforeAfterPrev ? ' visible' : ''}`} />
          <div className={`before-after-carousel-fade right${canBeforeAfterNext ? ' visible' : ''}`} />
        </div>

        {/* Split mirror layout */}
        <SR delay={100}>
          <div className="split-ba" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 40px 1fr',
            gap: 0, alignItems: 'stretch',
          }}>

            {/* BEFORE — left panel */}
            <div className="split-ba-before" style={{
              background: 'oklch(0.938 0.005 250 / 0.35)',
              borderRadius: 'var(--r-lg) 0 0 var(--r-lg)',
              padding: 'clamp(20px, 3vw, 36px)',
              border: '1px solid oklch(0.92 0.005 250 / 0.4)',
              borderRight: 'none',
            }}>
              <p style={{
                fontSize: 11, fontWeight: 700, letterSpacing: '0.09em',
                textTransform: 'uppercase', color: 'oklch(0.62 0.030 250)',
                marginBottom: 16,
              }}>Стан до</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {BEFORE.map((c, i) => <StateCard key={i} {...c} variant="before" delay={i * 60} />)}
              </div>
            </div>

            {/* Center divider with arrow */}
            <div className="split-ba-divider" style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              alignSelf: 'stretch', position: 'relative',
              background: 'var(--c-ivory)',
              zIndex: 1,
            }}>
              <div style={{ width: 1, flex: 1, background: 'linear-gradient(to bottom, oklch(0.92 0.005 250 / 0.4), oklch(0.72 0.07 140 / 0.4))' }} />
              <div style={{
                width: 30, height: 30, borderRadius: '50%',
                background: 'var(--c-ivory)',
                border: '1px solid var(--c-border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, fontSize: 14, color: 'var(--c-faint)',
              }}>→</div>
              <div style={{ width: 1, flex: 1, background: 'linear-gradient(to bottom, oklch(0.72 0.07 140 / 0.4), oklch(0.92 0.010 140 / 0.4))' }} />
            </div>

            {/* AFTER — right panel */}
            <div className="split-ba-after" style={{
              background: 'oklch(0.944 0.012 140 / 0.28)',
              borderRadius: '0 var(--r-lg) var(--r-lg) 0',
              padding: 'clamp(20px, 3vw, 36px)',
              border: '1px solid oklch(0.72 0.07 140 / 0.25)',
              borderLeft: 'none',
            }}>
              <p style={{
                fontSize: 11, fontWeight: 700, letterSpacing: '0.09em',
                textTransform: 'uppercase', color: 'oklch(0.52 0.09 140)',
                marginBottom: 16,
              }}>Стан після</p>
              <div className="grid-after" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                {AFTER.map((c, i) => <StateCard key={i} {...c} variant="after" delay={i * 60} />)}
              </div>
            </div>

          </div>
        </SR>
      </div>
      <style>{`
        .before-after-carousel-tools,
        .before-after-carousel-wrap {
          display: none;
        }

        @media (max-width: 767px) {
          #before-after .split-ba {
            display: none !important;
          }

          .before-after-carousel-tools {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin: -12px 0 14px;
          }

          .before-after-flow {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            color: var(--c-faint);
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            white-space: nowrap;
          }

          .before-after-flow-line {
            position: relative;
            width: 34px;
            height: 1px;
            background: linear-gradient(to right, oklch(0.62 0.030 250 / 0.36), oklch(0.52 0.09 140 / 0.48));
          }

          .before-after-flow-line::after {
            content: "";
            position: absolute;
            top: -3px;
            right: -1px;
            width: 7px;
            height: 7px;
            border-top: 1px solid oklch(0.52 0.09 140 / 0.58);
            border-right: 1px solid oklch(0.52 0.09 140 / 0.58);
            transform: rotate(45deg);
          }

          .before-after-carousel-dots {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            flex: 1;
          }

          .before-after-carousel-dot {
            width: 5px;
            height: 5px;
            border-radius: 999px;
            background: oklch(0.70 0.005 60 / 0.32);
            transition: width var(--t2) var(--ease-out), background var(--t2) var(--ease-out);
          }

          .before-after-carousel-dot.active {
            width: 18px;
            background: var(--c-fog);
          }

          .before-after-carousel-actions {
            display: flex;
            align-items: center;
            gap: 6px;
            flex-shrink: 0;
          }

          .before-after-carousel-btn {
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

          .before-after-carousel-btn.prev svg {
            transform: rotate(180deg);
          }

          .before-after-carousel-btn:active:not(:disabled) {
            transform: scale(0.94);
          }

          .before-after-carousel-btn:disabled {
            opacity: 0.36;
            cursor: default;
          }

          .before-after-carousel-wrap {
            display: block;
            position: relative;
            overflow: hidden;
          }

          .before-after-carousel-track {
            display: flex;
            gap: 12px;
            overflow: visible;
            touch-action: pan-y pinch-zoom;
          }

          .before-after-carousel-slide {
            flex: 0 0 86%;
            min-width: 0;
          }

          .before-after-carousel-slide > .split-ba-before,
          .before-after-carousel-slide > .split-ba-after {
            height: 100%;
            border-radius: var(--r-lg) !important;
            border: 1px solid var(--c-border-s) !important;
          }

          .before-after-carousel-slide > .split-ba-before {
            border-color: oklch(0.92 0.005 250 / 0.4) !important;
          }

          .before-after-carousel-slide > .split-ba-after {
            border-color: oklch(0.72 0.07 140 / 0.25) !important;
          }

          .before-after-carousel-fade {
            position: absolute;
            top: 0;
            bottom: 0;
            width: 26px;
            opacity: 0;
            pointer-events: none;
            transition: opacity var(--t2) var(--ease-out);
          }

          .before-after-carousel-fade.visible {
            opacity: 1;
          }

          .before-after-carousel-fade.left {
            left: 0;
            background: linear-gradient(to right, var(--c-ivory), transparent);
          }

          .before-after-carousel-fade.right {
            right: 0;
            background: linear-gradient(to right, transparent, var(--c-ivory));
          }
        }
      `}</style>
    </section>);

}

Object.assign(window, { IntroBlock, ResultsBlock, BeforeAfterBlock });
