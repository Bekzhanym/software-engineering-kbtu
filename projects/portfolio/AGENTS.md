# AGENTS.md — rules for AI agents in this repository

## Project
Static trilingual (kk / ru / en) personal website built with React + TypeScript + Vite.
Hosting: InfinityFree — static files only, no PHP and no backend (`mail()` is disabled).
Live site: https://24b031914.freedev.app

## Facts about the owner
- Every statement about the owner must come from the owner (resume or chat answers).
  Never invent experience, figures, achievements or plans.
- Do not translate official names of schools or universities yourself — ask the owner.

## Privacy (strict)
- Never publish or commit: phone number (including WhatsApp), home address,
  grades/GPA, date of birth, patronymic, documents.
- Tests check **patterns** (regular expressions, with the `u` flag), never the real values.
- Do not commit `*.pdf`, the original photo or AI session exports (see `.gitignore`).
- Photos only after stripping EXIF and resizing to ~1000 px.

## Code
- No text inside components: all strings live in `src/i18n/{ru,kk,en}.ts`.
  The `Dict` type is derived from `ru.ts`; `kk` and `en` must match it.
- Technology names and links that do not depend on language live in `src/data.ts`.
- External links: `https` only, `target="_blank" rel="noopener noreferrer"`.
- User input in `mailto:` goes through `encodeURIComponent`; the encoded length is limited by `MAX_MAILTO_LENGTH`.
- `vite.config.ts`: `assetsInlineLimit: 0` — the CSP allows fonts only from `'self'`, data: URLs would be blocked.
- The CSP lives in `csp.ts`; `public/.htaccess` must contain the same string (test T16).
- Fonts must include the cyrillic-ext subset (Kazakh letters ә ғ қ ң ө ұ ү һ і).

## Checks before committing
```bash
npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e
```

## Commits
Small, Conventional Commits: `feat:`, `fix:`, `test:`, `docs:`, `chore:`, `refactor:`, `perf:`.
