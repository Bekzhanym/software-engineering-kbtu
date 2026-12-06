import { describe, expect, it } from 'vitest';
import { applyLang, detectLang, DICTS, LANGS, saveLang } from '../../src/i18n';

/** Flattens a dictionary into "path → leaf" pairs (array indexes included). */
function leaves(obj: unknown, prefix = ''): [string, unknown][] {
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) => leaves(v, prefix ? `${prefix}.${k}` : k));
  }
  return [[prefix, obj]];
}

function setBrowserLanguages(langs: string[]) {
  Object.defineProperty(window.navigator, 'languages', { configurable: true, get: () => langs });
}

describe('dictionaries', () => {
  it('T01: kk, ru and en have exactly the same keys and list lengths', () => {
    const ruKeys = leaves(DICTS.ru).map(([k]) => k);
    expect(leaves(DICTS.kk).map(([k]) => k)).toEqual(ruKeys);
    expect(leaves(DICTS.en).map(([k]) => k)).toEqual(ruKeys);
  });

  it('T02: no language has empty or whitespace-only strings', () => {
    for (const lang of LANGS) {
      const empty = leaves(DICTS[lang]).filter(([, v]) => typeof v === 'string' && !v.trim());
      expect(empty, `${lang}: ${empty.map(([k]) => k).join(', ')}`).toEqual([]);
    }
  });

  it('T03: Kazakh prose is not a copy of the Russian text', () => {
    const ru = new Map(leaves(DICTS.ru));
    // Prose = sentences with several words. Names, brands and levels like "C1" may coincide.
    const copied = leaves(DICTS.kk).filter(
      ([k, v]) =>
        typeof v === 'string' &&
        !/\.(company|name)$/.test(k) &&
        v.split(' ').length >= 4 &&
        ru.get(k) === v,
    );
    expect(copied.map(([k]) => k)).toEqual([]);
  });
});

describe('language detection', () => {
  it('T04: priority is ?lang= → saved choice → browser language → kk', () => {
    setBrowserLanguages(['en-US']);
    window.localStorage.setItem('lang', 'ru');
    window.history.replaceState(null, '', '/?lang=kk');
    expect(detectLang()).toBe('kk'); // URL wins

    window.history.replaceState(null, '', '/?lang=xx');
    expect(detectLang()).toBe('ru'); // invalid URL value ignored, storage next

    window.localStorage.clear();
    expect(detectLang()).toBe('en'); // browser language next

    setBrowserLanguages(['de-DE', 'fr']);
    expect(detectLang()).toBe('kk'); // default
  });

  it('T05: applyLang updates <html lang>, title, meta tags and URL', () => {
    document.head.innerHTML = `
      <meta name="description" content="" />
      <meta property="og:title" content="" />
      <meta property="og:description" content="" />
      <meta property="og:locale" content="" />`;
    applyLang('en');

    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toBe(DICTS.en.meta.title);
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute('content', DICTS.en.meta.description);
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute('content', DICTS.en.meta.title);
    expect(document.querySelector('meta[property="og:locale"]')).toHaveAttribute('content', 'en_US');
    expect(new URLSearchParams(window.location.search).get('lang')).toBe('en');
  });

  it('T19: only an explicit choice is saved — a ?lang= link does not override it (regression for review #5)', () => {
    saveLang('ru');
    applyLang('en'); // e.g. someone opened a shared /?lang=en link
    expect(window.localStorage.getItem('lang')).toBe('ru');

    window.localStorage.clear();
    applyLang('kk'); // language guessed from the browser
    expect(window.localStorage.getItem('lang')).toBeNull();
  });
});
