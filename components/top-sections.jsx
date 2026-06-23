const { useState, useEffect, useRef } = React;

/* ── Shared nav data — used by Header + Footer ───────────── */
const NAV_ITEMS = [
{ label: 'Записатися на коучинг', id: 'products' },
{ label: 'Відвідати подію', id: 'partners' },
{ label: 'FAQ', id: 'faq' },
{ label: 'Контакт', id: 'contact' }];


const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 90;
  window.scrollTo({ top, behavior: 'smooth' });
};

const SOCIAL_LINKS = [
{ ico: <IcoInstagram size={17} />, icoLg: <IcoInstagram size={18} />, href: 'https://instagram.com/improvelity_life_coach', label: 'Instagram' },
{ ico: <IcoFacebook size={17} />,  icoLg: <IcoFacebook size={18} />,  href: 'https://www.facebook.com/tetana.gorohovs.ka.608368/', label: 'Facebook' },
{ ico: <IcoLinkedin size={17} />,  icoLg: <IcoLinkedin size={18} />,  href: 'https://www.linkedin.com/in/%D1%82%D0%B5%D1%82%D1%8F%D0%BD%D0%B0-%D0%B3%D0%BE%D1%80%D0%BE%D1%85%D0%BE%D0%B2%D1%81%D1%8C%D0%BA%D0%B0-148b25271', label: 'LinkedIn' }];


/* ── Logo mark — seed / inner compass ───────────────────── */
function LogoMark({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.4 C7.4 7.2 5.7 11.8 7.3 15.8 C8.3 18.4 10.4 20.1 12 20.7 C13.6 20.1 15.7 18.4 16.7 15.8 C18.3 11.8 16.6 7.2 12 3.4Z" />
      <path d="M12 7.4 C10.7 9.5 10.6 12.5 12 16.7 C13.4 12.5 13.3 9.5 12 7.4Z" />
      <circle cx="12" cy="12.1" r="1.15" fill="currentColor" stroke="none" />
    </svg>);

}

/* ── Header ──────────────────────────────────────────────── */
function Header({ onCTA }) {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [closing,    setClosing]    = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    fn();
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const closeDrawer = (cb) => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      setMobileOpen(false);
      if (cb) cb();
    }, 220);
  };

  const handleNav = (item) => {
    closeDrawer(() => scrollToSection(item.id));
  };

  const navLinkStyle = {
    fontSize: 13, fontWeight: 400, color: 'var(--c-subtle)',
    padding: '4px 0', transition: 'color var(--t1)',
    cursor: 'pointer', background: 'none', border: 'none',
    fontFamily: 'inherit', whiteSpace: 'nowrap',
    letterSpacing: '0.025em'
  };

  /* Glass capsule bg — warm frosted editorial */
  const glassBg = scrolled ?
  'oklch(0.990 0.005 80 / 0.78)' :
  'oklch(0.990 0.005 80 / 0.58)';
  const glassBoxShadow = scrolled ?
  'inset 0 1px 0 oklch(1 0 0 / 0.55), 0 2px 12px oklch(0.255 0.008 60 / 0.07)' :
  'inset 0 1px 0 oklch(1 0 0 / 0.45)';

  return (
    <>
      <header style={{
        position: 'fixed', top: 16, left: '50%', transform: 'translateX(-50%)',
        zIndex: 100, width: 'calc(100% - 32px)', maxWidth: 1280
      }}>
        {/* Capsule */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 20,
          padding: '9px 16px',
          background: glassBg,
          backdropFilter: 'blur(22px) saturate(160%)',
          WebkitBackdropFilter: 'blur(22px) saturate(160%)',
          border: `1px solid oklch(0.92 0.008 78 / ${scrolled ? 0.50 : 0.28})`,
          borderRadius: 'var(--r-pill)',
          boxShadow: glassBoxShadow,
          transition: 'background var(--t3), border-color var(--t3), box-shadow var(--t3)'
        }}>

          {/* Logo */}
          <div onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0, cursor: 'pointer' }}>
            <LogoMark size={24} />
            <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1 }}>
              Improvelity
            </span>
          </div>

          {/* Nav desktop */}
          <nav className="hd-nav"
          style={{ display: 'flex', gap: 22, flex: 1, justifyContent: 'center' }}>
            {NAV_ITEMS.map((item) =>
            <button key={item.label} style={navLinkStyle}
            onClick={() => scrollToSection(item.id)}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--c-ink)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--c-subtle)'}>
                {item.label}
              </button>
            )}
          </nav>

          {/* Right: separator + phone + socials + CTA */}
          <div className="hd-cta" style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            {/* Separator */}
            <div style={{ width: 1, height: 16, background: 'var(--c-border)', opacity: 0.7, flexShrink: 0 }} />

            {/* Phone with icon */}
            <a href="tel:0971015363" className="hd-phone" style={{
              display: 'flex', alignItems: 'center', gap: 5,
              fontSize: 13, color: 'var(--c-subtle)', fontWeight: 400,
              whiteSpace: 'nowrap', transition: 'color var(--t1)',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--c-ink)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--c-subtle)'}>
              <IcoPhone size={15} />
              097 101 53 63
            </a>

            {/* Separator before socials */}
            <div style={{ width: 1, height: 14, background: 'var(--c-border)', opacity: 0.5, flexShrink: 0 }} />

            {/* Social icons */}
            {SOCIAL_LINKS.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                style={{
                  width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--c-faint)', borderRadius: 'var(--r-sm)', flexShrink: 0,
                  transition: 'color var(--t1)',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--c-ink)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--c-faint)'}>
                {s.ico}
              </a>
            ))}

            {/* CTA */}
            <button className="btn btn-dark btn-sm" onClick={() => onCTA({ title: 'Зворотній зв\'язок', subtitle: 'Напиши своє питання або залиш контакт — відповім найближчим часом.' })}
            style={{ marginLeft: 4 }}>
              Зворотній зв'язок
            </button>
          </div>

          <button className="hd-mob" onClick={() => setMobileOpen(true)} aria-label="Відкрити меню" aria-expanded={mobileOpen} style={{
            marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--c-ink)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: 36, height: 36, borderRadius: 'var(--r-sm)',
          }}>
            <IcoMenu size={18} />
          </button>
        </div>

        {/* Mobile Drawer — left side */}
        {(mobileOpen || closing) && ReactDOM.createPortal(
          <div style={{ position: 'fixed', inset: 0, zIndex: 200 }}>
            {/* Backdrop */}
            <div onClick={() => closeDrawer()} style={{
              position: 'absolute', inset: 0,
              background: `
                radial-gradient(ellipse at 18% 12%, oklch(0.915 0.022 295 / 0.18), transparent 38%),
                radial-gradient(ellipse at 86% 78%, oklch(0.918 0.018 140 / 0.16), transparent 42%),
                oklch(0.255 0.008 60 / 0.26)
              `,
              backdropFilter: 'blur(5px)',
              WebkitBackdropFilter: 'blur(5px)',
              animation: closing ? 'bg-out 200ms var(--ease-out) forwards' : 'bg-in 300ms var(--ease-out)',
            }} />

            {/* Drawer panel */}
            <div className="drawer-glass" style={{
              position: 'absolute', top: 0, left: 0, bottom: 0,
              width: 'min(300px, 85vw)',
              background: `
                linear-gradient(145deg, oklch(0.995 0.006 80 / 0.84), oklch(0.958 0.014 78 / 0.72)),
                radial-gradient(ellipse at 18% 0%, oklch(1 0 0 / 0.65), transparent 42%),
                radial-gradient(ellipse at 94% 28%, oklch(0.915 0.022 295 / 0.20), transparent 46%),
                radial-gradient(ellipse at 18% 88%, oklch(0.918 0.018 140 / 0.18), transparent 48%)
              `,
              backdropFilter: 'blur(24px) saturate(130%)',
              WebkitBackdropFilter: 'blur(24px) saturate(130%)',
              borderRight: '1px solid oklch(1 0 0 / 0.58)',
              boxShadow: `
                inset 0 1px 0 oklch(1 0 0 / 0.72),
                inset -1px 0 0 oklch(0.915 0.022 295 / 0.16),
                18px 0 48px oklch(0.255 0.008 60 / 0.14)
              `,
              display: 'flex', flexDirection: 'column',
              animation: closing ? 'drawer-out 220ms var(--ease-out) forwards' : 'drawer-in 350ms var(--ease-out)',
              overflowY: 'auto',
            }}>
              {/* Drawer header */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '20px 24px',
                borderBottom: '1px solid oklch(1 0 0 / 0.42)',
                boxShadow: '0 1px 0 oklch(0.92 0.008 78 / 0.28)',
                flexShrink: 0,
              }}>
                <div className="drawer-brand" onClick={() => closeDrawer(() => window.scrollTo({ top: 0, behavior: 'smooth' }))} style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer' }}>
                  <LogoMark size={26} />
                  <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Improvelity
                  </span>
                </div>
                <button onClick={() => closeDrawer()} style={{
                  width: 32, height: 32, borderRadius: '50%',
                  border: '1px solid oklch(1 0 0 / 0.54)',
                  background: 'oklch(0.982 0.008 80 / 0.34)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--c-subtle)',
                  boxShadow: 'inset 0 1px 0 oklch(1 0 0 / 0.55)',
                }}>
                  <IcoX size={14} />
                </button>
              </div>

              {/* Nav links */}
              <nav style={{ padding: '8px 0', flex: 1 }}>
                {NAV_ITEMS.map((item, i) => (
                  <button key={item.label} onClick={() => handleNav(item)} style={{
                    display: 'block', width: '100%',
                    padding: '16px 24px',
                    fontSize: 15, color: 'var(--c-ink)', fontWeight: 400,
                    background: 'none', border: 'none', fontFamily: 'inherit',
                    textAlign: 'left', cursor: 'pointer',
                    borderBottom: i < NAV_ITEMS.length - 1 ? '1px solid oklch(1 0 0 / 0.32)' : 'none',
                    boxShadow: i < NAV_ITEMS.length - 1 ? '0 1px 0 oklch(0.92 0.008 78 / 0.20)' : 'none',
                    transition: 'background var(--t1), color var(--t1)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'oklch(1 0 0 / 0.30)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Contact + socials */}
              <div style={{
                padding: '20px 24px',
                borderTop: '1px solid oklch(1 0 0 / 0.36)',
                boxShadow: '0 -1px 0 oklch(0.92 0.008 78 / 0.22)',
                display: 'flex', flexDirection: 'column', gap: 16,
                flexShrink: 0,
              }}>
                <a href="tel:0971015363" style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  fontSize: 15, color: 'var(--c-subtle)', fontWeight: 400,
                }}>
                  <IcoPhone size={16} />
                  097 101 53 63
                </a>
                <div style={{ display: 'flex', gap: 10 }}>
                  {SOCIAL_LINKS.map(s => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                      style={{
                        width: 36, height: 36,
                        border: '1px solid oklch(1 0 0 / 0.48)',
                        borderRadius: 'var(--r-sm)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'oklch(0.982 0.008 80 / 0.26)',
                        boxShadow: 'inset 0 1px 0 oklch(1 0 0 / 0.45)',
                        color: 'var(--c-faint)',
                      }}>
                      {s.icoLg}
                    </a>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div style={{ padding: '0 24px 28px', flexShrink: 0 }}>
                <button className="btn btn-dark" onClick={() => closeDrawer(() => onCTA({
                  title: 'Зворотній зв\'язок',
                  subtitle: 'Напиши своє питання або залиш контакт — відповім найближчим часом.'
                }))}
                  style={{ width: '100%' }}>
                  Зворотній зв'язок
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
      </header>

      <style>{`
        @media (min-width: 864px)  { .hd-mob  { display: none !important; } }
        @media (max-width: 863px)  { .hd-nav  { display: none !important; } .hd-cta { display: none !important; } }
        @media (max-width: 1000px) { .hd-phone { display: none !important; } }
        @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
          .drawer-glass {
            background: oklch(0.982 0.008 80 / 0.96) !important;
          }
        }
        @keyframes drawer-in  { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        @keyframes drawer-out { from { transform: translateX(0); } to { transform: translateX(-100%); } }
        @keyframes bg-out     { from { opacity: 1; } to { opacity: 0; } }
      `}</style>
    </>);

}

/* ── Typewriter headline ────────────────────────────────── */
function TypewriterHeadline() {
  const TEXT = 'з довіри до себе';
  const [shown, setShown] = useState(0);
  const phaseRef  = useRef('typing');
  const shownRef  = useRef(0);
  const cursorRef = useRef(null);

  /* measure real glyph ascent via Canvas — pixel-perfect, no line-height noise */
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    const measure = () => {
      const h1El = cursor.closest('h1');
      if (!h1El) return;
      const cs  = window.getComputedStyle(h1El);
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.font   = `italic 300 ${cs.fontSize} ${cs.fontFamily}`;
      const asc  = ctx.measureText('б').actualBoundingBoxAscent;
      if (asc > 0) cursor.style.height = asc + 'px';
    };
    document.fonts.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(TEXT.length); return;
    }
    let timer;
    function step() {
      const phase = phaseRef.current;
      const sh    = shownRef.current;
      if (phase === 'typing') {
        const n = sh + 1;
        shownRef.current = n; setShown(n);
        if (n >= TEXT.length) { phaseRef.current = 'full';    timer = setTimeout(step, 2200); }
        else                  {                               timer = setTimeout(step,   60); }
      } else if (phase === 'full') {
        phaseRef.current = 'deleting'; timer = setTimeout(step, 40);
      } else if (phase === 'deleting') {
        const n = sh - 1;
        shownRef.current = n; setShown(n);
        if (n <= 0) { phaseRef.current = 'empty'; timer = setTimeout(step, 700); }
        else        {                              timer = setTimeout(step,  35); }
      } else if (phase === 'empty') {
        phaseRef.current = 'typing'; timer = setTimeout(step, 60);
      }
    }
    timer = setTimeout(step, 350);
    return () => clearTimeout(timer);
  }, []);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const visible = TEXT.slice(0, shown);
  const ghost   = TEXT.slice(shown);

  return (
    <>
      Великі зміни починаються
      <br />
      <em style={{ fontStyle: 'italic', fontWeight: 300 }}>
        {visible}
        {!reduced && <span ref={cursorRef} className="tw-cursor" />}
        <span style={{ opacity: 0 }}>{ghost}</span>
      </em>
    </>
  );
}

/* ── Hero ────────────────────────────────────────────────── */
const AVATARS = [
{ init: 'АМ', bg: 'oklch(0.76 0.055 300)' },
{ init: 'КВ', bg: 'oklch(0.75 0.055 150)' },
{ init: 'ОЛ', bg: 'oklch(0.78 0.045 65)' },
{ init: 'ІТ', bg: 'oklch(0.74 0.055 240)' }];


function Hero({ onCTA }) {
  return (
    <section className="hero-section" style={{
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center',
      padding: 'clamp(84px, 8vw, 108px) clamp(20px, 6vw, 80px) clamp(64px, 6vw, 88px)',
      position: 'relative', overflow: 'hidden'
    }}>
      <video
        className="hero-bg-video"
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="uploads/generated/hero-video/hero-ambient-poster.jpg"
        tabIndex={-1}>
        <source src="uploads/generated/hero-video/hero-ambient.mp4" type="video/mp4" />
      </video>

      {/* Ambient gradient */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 72% 56% at 50% 32%, oklch(0.930 0.018 295 / 0.30) 0%, transparent 68%),
          radial-gradient(ellipse 55% 44% at 28% 72%, oklch(0.952 0.012 78  / 0.35) 0%, transparent 60%),
          radial-gradient(ellipse 40% 30% at 78% 60%, oklch(0.940 0.012 140 / 0.18) 0%, transparent 55%)
        `
      }} />

      {/* Light leak — warm amber, top-right */}
      <div style={{
        position: 'absolute', pointerEvents: 'none', zIndex: 0,
        width: '82%', height: '70%', top: '-20%', right: '-24%',
        background: 'radial-gradient(ellipse at 45% 45%, oklch(0.86 0.12 72 / 0.52) 0%, oklch(0.92 0.07 78 / 0.38) 36%, transparent 70%)',
        borderRadius: '50%',
        opacity: 0.22,
        filter: 'blur(10px) saturate(125%)',
        animation: 'll-drift-a 10s ease-in-out infinite',
      }} />

      {/* Light leak — lavender, bottom-left */}
      <div style={{
        position: 'absolute', pointerEvents: 'none', zIndex: 0,
        width: '68%', height: '58%', bottom: '-14%', left: '-18%',
        background: 'radial-gradient(ellipse at 55% 55%, oklch(0.84 0.08 295 / 0.46) 0%, oklch(0.90 0.05 280 / 0.34) 40%, transparent 70%)',
        borderRadius: '50%',
        opacity: 0.20,
        filter: 'blur(12px) saturate(125%)',
        animation: 'll-drift-b 8s ease-in-out infinite',
        animationDelay: '-9s',
      }} />

      {/* Light leak — peach, mid-left */}
      <div style={{
        position: 'absolute', pointerEvents: 'none', zIndex: 0,
        width: '54%', height: '48%', top: '17%', left: '-12%',
        background: 'radial-gradient(ellipse at 50% 50%, oklch(0.89 0.09 55 / 0.40) 0%, oklch(0.93 0.05 62 / 0.30) 38%, transparent 68%)',
        borderRadius: '50%',
        opacity: 0.16,
        filter: 'blur(10px) saturate(120%)',
        animation: 'll-drift-c 13s ease-in-out infinite',
        animationDelay: '-17s',
      }} />

      {/* Botanical SVG texture — barely visible */}
      <svg viewBox="0 0 1440 900" xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none', opacity: 0.09
      }}
      preserveAspectRatio="xMidYMid slice">
        <path d="M1320 -40 C1380 80 1460 220 1380 360 C1300 500 1160 480 1100 380 C1040 280 1080 100 1180 20 C1240 -30 1280 -120 1320 -40Z"
        fill="oklch(0.918 0.018 140)" stroke="none" />
        <path d="M-60 700 C20 640 140 620 200 700 C260 780 220 900 120 920 C20 940 -80 860 -60 780Z"
        fill="oklch(0.915 0.022 295)" stroke="none" />
        <path d="M80 60 C120 20 200 30 220 90 C240 150 190 210 130 200 C70 190 40 120 80 60Z"
        fill="oklch(0.952 0.014 78)" stroke="none" />
        <path d="M900 100 C980 180 1020 300 980 420 C940 540 860 580 820 660"
        fill="none" stroke="oklch(0.918 0.018 140)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M980 260 C1020 240 1060 250 1090 280"
        fill="none" stroke="oklch(0.918 0.018 140)" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M940 380 C970 350 1010 345 1040 365"
        fill="none" stroke="oklch(0.918 0.018 140)" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M620 820 C640 760 660 700 700 660 C740 620 780 610 800 560"
        fill="none" stroke="oklch(0.915 0.022 295)" strokeWidth="1" strokeLinecap="round" />
        <circle cx="340" cy="140" r="2.5" fill="oklch(0.915 0.022 295)" />
        <circle cx="360" cy="160" r="1.5" fill="oklch(0.915 0.022 295)" />
        <circle cx="320" cy="165" r="1.8" fill="oklch(0.915 0.022 295)" />
        <circle cx="1100" cy="700" r="2" fill="oklch(0.918 0.018 140)" />
        <circle cx="1120" cy="720" r="1.4" fill="oklch(0.918 0.018 140)" />
        <circle cx="1085" cy="718" r="1.6" fill="oklch(0.918 0.018 140)" />
      </svg>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 760, margin: '0 auto' }}>
        {/* Brand logo — wordmark + tagline */}
        <img
          className="hero-logo"
          src="uploads/logo-improvelity.png"
          alt="Improvelity — коучинг із Тетяною Гороховською"
          width={300}
          height={190}
          decoding="async"
          style={{
            display: 'block',
            width: 'clamp(188px, 26vw, 300px)',
            height: 'auto',
            margin: '0 auto clamp(22px, 3vw, 34px)',
          }}
        />

        {/* Eyebrow — positioning statement (caps via CSS) */}
        <p style={{
          marginBottom: 'clamp(20px, 2.6vw, 28px)',
          fontSize: 'clamp(10.5px, 1.1vw, 12px)',
          fontWeight: 500, lineHeight: 1.65,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: 'var(--c-subtle)',
          maxWidth: 420, marginInline: 'auto',
        }}>
          Простір якісного руху з ясністю, опорою зсередини та вибором
        </p>

        {/* EN supertitle — brand tagline from banner */}
        <p style={{
          fontSize: 'clamp(14px, 1.8vw, 19px)',
          fontWeight: 300, fontStyle: 'italic',
          letterSpacing: '0.005em', lineHeight: 1.3,
          color: 'var(--c-ink)',
          marginBottom: 'clamp(12px, 1.6vw, 18px)',
        }}>
          Identity &amp; Inner System Development
        </p>

        {/* Headline */}
        <h1 style={{
          fontSize: 'clamp(44px, 6.5vw, 80px)',
          fontWeight: 300, lineHeight: 1.06,
          letterSpacing: '-0.028em',
          textWrap: 'balance',
          marginBottom: 'clamp(20px, 3vw, 32px)',
          color: 'var(--c-ink)'
        }}>
          <TypewriterHeadline />
        </h1>

        {/* Subtitle */}
        <p style={{
          fontSize: 'clamp(15px, 1.6vw, 18px)',
          fontWeight: 400, lineHeight: 1.75,
          color: 'var(--c-subtle)',
          maxWidth: 520, margin: '0 auto',
          marginBottom: 'clamp(32px, 4vw, 48px)'
        }}>
          Відновлення внутрішньої точки рішень у новій реальності —
          в усіх важливих аспектах життя.
        </p>

        {/* CTA */}
        <button className="btn btn-dark" onClick={onCTA}
        style={{ fontSize: 15, padding: '15px 34px', minHeight: 52 }}>
          Записатися на консультацію
        </button>

      </div>

      <style>{`
        /* Телефони: повноекранний hero */
        .hero-section {
          min-height: 100svh !important;
          min-height: 100dvh !important;
        }

        /* Планшети й більше: обмежуємо висоту, щоб контент не плавав
           у великій порожнечі на високих екранах (напр. 768×1024). */
        @media (min-width: 768px) {
          .hero-section {
            min-height: min(100svh, 780px) !important;
            min-height: min(100dvh, 780px) !important;
          }
        }

        .hero-bg-video {
          position: absolute;
          inset: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
          opacity: 0.3;
          mix-blend-mode: multiply;
          filter: blur(4px) saturate(112%) contrast(104%);
          transform: scale(1.035);
        }

        @media (max-width: 767px) {
          .hero-bg-video {
            filter: blur(4px) saturate(108%) contrast(102%);
          }
        }

        @media (prefers-reduced-motion: reduce), (prefers-reduced-data: reduce) {
          .hero-bg-video {
            display: none;
          }
        }

        @keyframes ll-drift-a {
          0%   { transform: translate(0, 0)       scale(1);    opacity: 0.22; }
          30%  { transform: translate(-6%, 8%)    scale(1.10); opacity: 0.28; }
          65%  { transform: translate(7%, 3%)     scale(0.93); opacity: 0.17; }
          100% { transform: translate(0, 0)       scale(1);    opacity: 0.22; }
        }
        @keyframes ll-drift-b {
          0%   { transform: translate(0, 0)       scale(1);    opacity: 0.20; }
          38%  { transform: translate(8%, -7%)    scale(1.12); opacity: 0.26; }
          72%  { transform: translate(-5%, 4%)    scale(0.91); opacity: 0.14; }
          100% { transform: translate(0, 0)       scale(1);    opacity: 0.20; }
        }
        .tw-cursor {
          display: inline-block;
          width: 1.5px;
          height: 0.7em; /* fallback; overwritten by JS measurement */
          background: currentColor;
          margin-left: 10px;
          vertical-align: -0.08em;
          animation: tw-blink 0.75s step-end infinite;
        }
        @keyframes tw-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .tw-cursor { display: none; } }

        @keyframes ll-drift-c {
          0%   { transform: translate(0, 0)       scale(1);    opacity: 0.16; }
          44%  { transform: translate(6%, -8%)    scale(1.08); opacity: 0.22; }
          78%  { transform: translate(-4%, 5%)    scale(0.95); opacity: 0.11; }
          100% { transform: translate(0, 0)       scale(1);    opacity: 0.16; }
        }
      `}</style>
    </section>);

}

Object.assign(window, { LogoMark, Header, Hero, NAV_ITEMS, scrollToSection, SOCIAL_LINKS });
