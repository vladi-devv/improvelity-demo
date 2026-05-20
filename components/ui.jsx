const { useState, useEffect, useRef, useCallback } = React;

/* ── Scroll reveal hook ──────────────────────────────────── */
function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ── ScrollReveal wrapper ────────────────────────────────── */
function SR({ children, className = '', delay = 0, type = 'reveal', tag = 'div', style: extraStyle }) {
  const ref = useScrollReveal(0.1);
  const Tag = tag;
  const s = delay ? { transitionDelay: `${delay}ms`, ...(extraStyle || {}) } : (extraStyle || undefined);
  return (
    <Tag ref={ref} className={`${type}${className ? ' ' + className : ''}`} style={s}>
      {children}
    </Tag>
  );
}

/* ── Section label pill ──────────────────────────────────── */
function SectionLabel({ children }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '5px 14px',
      border: '1px solid var(--c-border)',
      borderRadius: 'var(--r-pill)',
      fontSize: '11px', fontWeight: 500,
      letterSpacing: '0.08em', textTransform: 'uppercase',
      color: 'var(--c-subtle)',
    }}>
      {children}
    </div>
  );
}

/* ── Photo placeholder ───────────────────────────────────── */
function PhotoPH({ label = 'фото', width = '100%', height = 320, style: extra }) {
  return (
    <div className="photo-ph" style={{ width, height, ...extra }}>
      <span>{label}</span>
    </div>
  );
}

/* ── Modal ───────────────────────────────────────────────── */
function Modal({ open, onClose, children }) {
  const [closing, setClosing] = useState(false);

  const close = useCallback(() => {
    setClosing(true);
    setTimeout(() => { setClosing(false); onClose(); }, 210);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, close]);

  if (!open && !closing) return null;

  return ReactDOM.createPortal(
    <div className={`modal-bg${closing ? ' out' : ''}`} onClick={close}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button
          aria-label="Закрити"
          onClick={close}
          style={{
            position: 'absolute', top: 16, right: 16,
            width: 44, height: 44, borderRadius: '50%',
            border: '1px solid var(--c-border)',
            background: 'transparent', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--c-subtle)',
            transition: 'background var(--t1)',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--c-sand)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <IcoX size={16} />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}

/* ── Contact form ────────────────────────────────────────── */
function ContactForm({
  title   = 'Записатися на консультацію',
  subtitle = 'Перша 15-хвилинна діагностична зустріч — крок до внутрішньої рівноваги.',
}) {
  const [name,        setName]        = useState('');
  const [contactType, setContactType] = useState('phone'); // 'phone' | 'email'
  const [contact,     setContact]     = useState('');
  const [msg,         setMsg]         = useState('');
  const [errs,        setErrs]        = useState({});
  const [status,      setStatus]      = useState('idle');

  const formatPhone = (raw) => {
    const digits = raw.replace(/\D/g, '');
    let d = digits;
    if (d.startsWith('380')) d = d.slice(2);
    else if (d.startsWith('38') && d.length > 2) d = d.slice(2);
    if (d.length > 0 && !d.startsWith('0')) d = '0' + d;
    d = d.slice(0, 10);
    if (d.length === 0) return '';
    if (d.length <= 3) return `+38 (${d}`;
    if (d.length <= 6) return `+38 (${d.slice(0,3)}) ${d.slice(3)}`;
    if (d.length <= 8) return `+38 (${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`;
    return `+38 (${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6,8)}-${d.slice(8)}`;
  };

  const switchType = (type) => {
    setContactType(type);
    setContact('');
    setErrs(p => ({ ...p, contact: '' }));
  };

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Напиши своє ім'я, щоб я знала, як до тебе звертатися";
    if (!contact.trim()) {
      e.contact = contactType === 'phone' ? 'Вкажи номер телефону' : 'Вкажи email-адресу';
    } else if (contactType === 'phone') {
      const d = contact.replace(/\D/g, '');
      const local = d.startsWith('380') ? d.slice(2) : d.startsWith('38') ? d.slice(2) : d;
      if (local.length !== 10) e.contact = 'Перевір номер — має бути формат +38 (0XX) XXX-XX-XX';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) {
      e.contact = 'Перевір адресу — схоже, щось не так';
    }
    return e;
  };

  const submit = (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length) { setErrs(v); return; }
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1600);
  };

  if (status === 'success') {
    return (
      <div style={{ textAlign: 'center', padding: '24px 0 8px' }}>
        <p style={{ fontSize: 24, fontWeight: 300, letterSpacing: '-0.01em', marginBottom: 14, color: 'var(--c-ink)' }}>
          Дякую.
        </p>
        <p style={{ color: 'var(--c-subtle)', lineHeight: 1.75, maxWidth: 300, margin: '0 auto', fontSize: 15 }}>
          Я отримала твоє повідомлення і напишу тобі найближчим часом.
        </p>
        <p style={{ color: 'var(--c-faint)', marginTop: 20, fontSize: 14 }}>З теплом, Тетяна</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <h3 style={{ fontSize: 'clamp(20px, 2.5vw, 26px)', fontWeight: 300, letterSpacing: '-0.015em', marginBottom: 8 }}>
        {title}
      </h3>
      <p style={{ color: 'var(--c-subtle)', fontSize: 14, lineHeight: 1.65, marginBottom: 32 }}>
        {subtitle}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 28 }}>
        <div>
          <label className="f-label">Як тебе звати?</label>
          <input className={`f-input${errs.name ? ' err' : ''}`} type="text"
            name="name" autoComplete="name"
            placeholder="Твоє ім'я" value={name}
            onChange={e => { setName(e.target.value); setErrs(p => ({ ...p, name: '' })); }} />
          {errs.name && <div className="f-err">{errs.name}</div>}
        </div>
        <div>
          <label className="f-label">Як зі мною зв'язатися?</label>
          <div style={{
            display: 'flex', background: 'var(--c-sand)',
            borderRadius: 'var(--r-md)', padding: 3, marginBottom: 8
          }}>
            {['phone', 'email'].map((id) => (
              <button key={id} type="button" onClick={() => switchType(id)} style={{
                flex: 1, padding: '8px 12px', fontSize: 13, fontWeight: 500,
                background: contactType === id ? 'var(--c-ivory)' : 'transparent',
                borderRadius: 'calc(var(--r-md) - 2px)',
                border: 'none', cursor: 'pointer',
                color: contactType === id ? 'var(--c-ink)' : 'var(--c-faint)',
                boxShadow: contactType === id ? 'var(--sh-xs)' : 'none',
                transition: 'background var(--t2), color var(--t2), box-shadow var(--t2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
              }}>
                {id === 'phone' ? <IcoPhone size={17}/> : <IcoMail size={17}/>}
                {id === 'phone' ? 'Телефон' : 'Email'}
              </button>
            ))}
          </div>
          {contactType === 'phone' ? (
            <input className={`f-input${errs.contact ? ' err' : ''}`}
              type="tel" inputMode="tel" name="tel" autoComplete="tel"
              placeholder="+38 (0XX) XXX-XX-XX" value={contact}
              onChange={e => { setContact(formatPhone(e.target.value)); setErrs(p => ({ ...p, contact: '' })); }} />
          ) : (
            <input className={`f-input${errs.contact ? ' err' : ''}`}
              type="email" inputMode="email" name="email" autoComplete="email"
              placeholder="name@example.com" value={contact}
              onChange={e => { setContact(e.target.value); setErrs(p => ({ ...p, contact: '' })); }} />
          )}
          {errs.contact && <div className="f-err">{errs.contact}</div>}
        </div>
        <div>
          <label className="f-label">Що привело тебе сюди?</label>
          <textarea className="f-input"
            name="message" autoComplete="off"
            placeholder="Можеш написати коротко або залишити порожнім"
            value={msg} onChange={e => setMsg(e.target.value)} rows={3} />
        </div>
      </div>

      <button type="submit" className="btn btn-dark" disabled={status === 'loading'}
        style={{ width: '100%' }}>
        {status === 'loading' ? 'Відправляю...' : 'Надіслати повідомлення'}
      </button>
    </form>
  );
}

/* ── Scroll-to-top button ────────────────────────────────── */
function ScrollToTopBtn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', fn, { passive: true });
    fn();
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <button
      aria-label="Прокрутити вгору"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        position: 'fixed', bottom: 28, right: 28, zIndex: 50,
        width: 44, height: 44, borderRadius: '50%',
        background: 'var(--c-ivory)',
        border: '1px solid var(--c-border)',
        boxShadow: 'var(--sh-sm)',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--c-subtle)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity var(--t3) var(--ease-out), transform var(--t3) var(--ease-out), background var(--t1), color var(--t1), box-shadow var(--t1)',
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--c-sand)'; e.currentTarget.style.color = 'var(--c-ink)'; e.currentTarget.style.boxShadow = 'var(--sh-md)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'var(--c-ivory)'; e.currentTarget.style.color = 'var(--c-subtle)'; e.currentTarget.style.boxShadow = 'var(--sh-sm)'; }}
    >
      <span style={{ display: 'flex', transform: 'rotate(180deg)' }}>
        <IcoChevronDown size={18} />
      </span>
    </button>
  );
}

Object.assign(window, { useScrollReveal, SR, SectionLabel, PhotoPH, Modal, ContactForm, ScrollToTopBtn });
