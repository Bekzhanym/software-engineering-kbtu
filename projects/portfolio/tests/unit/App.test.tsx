import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';
import { DICTS, LANGS, LANG_LABELS } from '../../src/i18n';

const root = resolve(__dirname, '../..');

// Patterns only — never the owner's real values (they would end up in git).
// The `u` flag matters: without it \b treats Cyrillic letters as non-word characters.
const FORBIDDEN: [string, RegExp][] = [
  ['phone number', /\+?\d[\d\s()-]{9,}\d/],
  ['date of birth', /\b\d{2}[./]\d{2}[./]\d{4}\b/],
  ['ISO date', /\b\d{4}-\d{2}-\d{2}\b/],
  ['patronymic', /(ұлы|қызы|ович|овна|евич|евна)(?!\p{L})/iu],
  ['grades', /(?<!\p{L})(GPA|transcript|транскрипт)(?!\p{L})/iu],
  ['WhatsApp link', /wa\.me|whatsapp/i],
];

describe('App', () => {
  it.each(LANGS)('T11 [%s]: renders every section, one h1 and working in-page links', (lang) => {
    window.history.replaceState(null, '', `/?lang=${lang}`);
    const { container } = render(<App />);
    const t = DICTS[lang];

    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(t.hero.name);
    for (const id of ['about', 'experience', 'projects', 'skills', 'education', 'interests', 'contact']) {
      expect(container.querySelector(`section#${id}`), id).not.toBeNull();
    }
    // Every in-page link points to an element that exists.
    for (const a of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
      const id = a.getAttribute('href')!.slice(1);
      expect(document.getElementById(id), `#${id}`).not.toBeNull();
    }
    expect(container.querySelector('header')).not.toBeNull();
    expect(container.querySelector('main')).not.toBeNull();
    expect(container.querySelector('footer')).not.toBeNull();
  });

  it('T12: external links are https and safe; images have alt and size', () => {
    const { container } = render(<App />);
    const external = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')];
    expect(external.length).toBeGreaterThan(0);
    for (const a of external) {
      expect(a.href).toMatch(/^https:\/\//);
      expect(a).toHaveAttribute('target', '_blank');
      expect(a.rel.split(' ')).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
    }
    for (const img of container.querySelectorAll('img')) {
      expect(img.getAttribute('alt')?.trim()).toBeTruthy();
      expect(img).toHaveAttribute('width');
      expect(img).toHaveAttribute('height');
    }
  });

  it('T13: switching language updates text, <html lang> and the pressed button', async () => {
    window.history.replaceState(null, '', '/?lang=kk');
    render(<App />);
    const group = screen.getByRole('group', { name: DICTS.kk.nav.language });

    await userEvent.click(within(group).getByRole('button', { name: LANG_LABELS.en }));

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(DICTS.en.hero.name);
    expect(document.documentElement.lang).toBe('en');
    expect(within(group).getByRole('button', { name: LANG_LABELS.en })).toHaveAttribute('aria-pressed', 'true');
    expect(within(group).getByRole('button', { name: LANG_LABELS.kk })).toHaveAttribute('aria-pressed', 'false');
  });

  it('T14: no private data patterns anywhere on the site', () => {
    const site = {
      dictionaries: JSON.stringify(DICTS),
      'index.html': readFileSync(resolve(root, 'index.html'), 'utf8'),
      '404.html': readFileSync(resolve(root, 'public/404.html'), 'utf8'),
      'data.ts': readFileSync(resolve(root, 'src/data.ts'), 'utf8'),
    };
    for (const [file, text] of Object.entries(site)) {
      for (const [what, re] of FORBIDDEN) {
        expect(text, `${what} in ${file}`).not.toMatch(re);
      }
    }
    // Docs are public in the repo too (D-11: a quoted prompt once leaked a patronymic).
    // They may *mention* GPA or WhatsApp as rules, so only actual-data patterns apply.
    const docs = ['README.md', 'AGENTS.md', 'docs/report.md'];
    const dataPatterns = FORBIDDEN.filter(([what]) => !['grades', 'WhatsApp link'].includes(what));
    for (const file of docs) {
      const text = readFileSync(resolve(root, file), 'utf8');
      for (const [what, re] of dataPatterns) {
        expect(text, `${what} in ${file}`).not.toMatch(re);
      }
    }
  });

  it('T15: the privacy patterns really catch typical leaks (regression for review #1)', () => {
    const samples = ['Иван Иванович.', 'Асқар Нұрланұлы', 'Айгерім Серікқызы', '+7 700 000 00 00', '01.02.2003', '2003-02-01'];
    for (const sample of samples) {
      expect(FORBIDDEN.some(([, re]) => re.test(sample)), sample).toBe(true);
    }
    // …without false positives on ordinary Kazakh words.
    expect(FORBIDDEN.some(([, re]) => re.test('ұлық мерекесі'))).toBe(false);
  });

  it('T21: Esc closes the phone menu and returns focus to the menu button (regression for review #6)', async () => {
    window.history.replaceState(null, '', '/?lang=ru');
    render(<App />);
    const burger = screen.getByRole('button', { name: DICTS.ru.nav.menu });

    await userEvent.click(burger);
    expect(burger).toHaveAttribute('aria-expanded', 'true');
    screen.getByRole('link', { name: DICTS.ru.nav.projects }).focus();

    await userEvent.keyboard('{Escape}');
    expect(burger).toHaveAttribute('aria-expanded', 'false');
    expect(burger).toHaveFocus();

    await userEvent.click(burger);
    await userEvent.click(document.querySelector('main')!); // click outside the header
    expect(burger).toHaveAttribute('aria-expanded', 'false');
  });

  it('T22: logo accessible name contains its visible text (regression for review #8)', () => {
    render(<App />);
    const logo = document.querySelector('a.logo')!;
    expect(logo.getAttribute('aria-label')!.startsWith(logo.textContent!.replace(/\.$/, ''))).toBe(true);
  });
});
