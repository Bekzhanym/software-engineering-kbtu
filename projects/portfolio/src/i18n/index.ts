import { createContext, useContext } from 'react';
import { en } from './en';
import { kk } from './kk';
import { ru, type Dict } from './ru';

export const LANGS = ['kk', 'ru', 'en'] as const;
export type Lang = (typeof LANGS)[number];

export const DICTS: Record<Lang, Dict> = { kk, ru, en };
export const LANG_LABELS: Record<Lang, string> = { kk: 'ҚАЗ', ru: 'РУС', en: 'ENG' };

const STORAGE_KEY = 'lang';

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}

/** ?lang= → saved choice → browser language → Kazakh. */
export function detectLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLang(fromUrl)) return fromUrl;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* storage can be blocked */
  }
  for (const browser of navigator.languages ?? [navigator.language]) {
    const short = browser?.slice(0, 2).toLowerCase();
    if (isLang(short)) return short;
  }
  return 'kk';
}

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute('content', content);
}

/** Sync <html lang>, title, meta tags and the ?lang= in the URL with the shown language. */
export function applyLang(lang: Lang) {
  const t = DICTS[lang];
  document.documentElement.lang = lang;
  document.title = t.meta.title;
  setMeta('meta[name="description"]', t.meta.description);
  setMeta('meta[property="og:title"]', t.meta.title);
  setMeta('meta[property="og:description"]', t.meta.description);
  setMeta('meta[property="og:locale"]', { kk: 'kk_KZ', ru: 'ru_RU', en: 'en_US' }[lang]);

  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.replaceState(null, '', url);
}

/**
 * Remember a language the visitor picked with the switcher. Only an explicit choice is saved:
 * a guessed browser language or a shared ?lang= link must not override it (review #5).
 */
export function saveLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* storage can be blocked */
  }
}

export const I18nContext = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({
  lang: 'kk',
  t: kk,
  setLang: () => {},
});

export const useI18n = () => useContext(I18nContext);
