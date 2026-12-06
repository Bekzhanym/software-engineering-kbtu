import { useEffect, useRef, useState } from 'react';
import { LANGS, LANG_LABELS, useI18n } from '../i18n';

const SECTIONS = ['about', 'experience', 'projects', 'skills', 'education', 'interests', 'contact'] as const;

export function Header() {
  const { lang, t, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Close the phone menu with Esc (focus goes back to the button — review #6),
  // or when the visitor clicks / tabs outside the header.
  useEffect(() => {
    if (!open) return;
    const isOutside = (node: EventTarget | null) => !headerRef.current?.contains(node as Node | null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => isOutside(e.target) && setOpen(false);
    const onFocus = (e: FocusEvent) => isOutside(e.target) && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('focusin', onFocus);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="header">
      <div className="container header__inner">
        <a href="#top" className="logo" aria-label={`БМ — ${t.hero.name}`}>
          БМ<span className="logo__dot">.</span>
        </a>

        <nav id="site-nav" className={`nav${open ? ' nav--open' : ''}`} aria-label={t.nav.menu}>
          <ul className="nav__list">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)}>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <div className="lang" role="group" aria-label={t.nav.language}>
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                lang={l}
                className="lang__btn"
                aria-pressed={l === lang}
                onClick={() => setLang(l)}
              >
                {LANG_LABELS[l]}
              </button>
            ))}
          </div>
          <button
            ref={burgerRef}
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
