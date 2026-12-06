# Bekzhan Mauken — personal website

A trilingual (Kazakh / Russian / English) personal website of a KBTU student, built for the
TSIS #01 assignment. Static site with no backend, hosted on free InfinityFree hosting:
**https://24b031914.freedev.app**

## Stack

- React 19 + TypeScript + Vite
- i18n without libraries: three dictionaries `src/i18n/{kk,ru,en}.ts` sharing one type
- Manrope font (OFL) with the cyrillic-ext subset for Kazakh letters
- Tests: Vitest + Testing Library (unit), Playwright (e2e in Chrome, desktop and phone)

## Commands

```bash
npm install
npm run dev          # development, http://localhost:5173
npm run build        # type check + build into dist/
npm run preview      # serve the build, http://localhost:4173
npm run lint         # oxlint
npm run typecheck    # app and test types
npm test             # unit tests
npm run test:e2e     # e2e tests against the local build (needs Google Chrome installed)
BASE_URL=https://24b031914.freedev.app npm run test:e2e   # the same tests against the live site
```

## Structure

| Path | Purpose |
| --- | --- |
| `src/App.tsx` | All page sections |
| `src/components/` | Header with menu and language switcher, contact form, icon |
| `src/i18n/` | Dictionaries and language selection logic |
| `src/data.ts` | Language-independent data: stack, skills, e-mail, GitHub |
| `src/lib/mailto.ts` | Builds the `mailto:` link |
| `csp.ts` | Content-Security-Policy shared by `vite preview` and `.htaccess` |
| `public/.htaccess` | UTF-8, 404, HTTPS redirect, security headers, cache, compression |
| `public/404.html` | Trilingual 404 page |
| `tests/unit`, `tests/e2e` | Automated tests |
| `docs/` | Report, design, UML |

## Language selection

`?lang=` in the URL → saved choice (`localStorage`, only when the visitor clicks the switcher) →
browser language → Kazakh. Switching updates `<html lang>`, `<title>`, `meta description`, `og:*` and `?lang=` in the URL.

## Deploying to InfinityFree

1. `npm run build`
2. Zip the **contents** of `dist/` (including the hidden `.htaccess`):
   `cd dist && zip -r ../site.zip . && cd ..`
3. Control Panel → File Manager → `htdocs/` → delete the `index2.html` placeholder and any old build files.
4. Use **Upload & Unzip** with `site.zip`: `index.html`, `.htaccess`, `404.html`, `assets/` must sit directly in `htdocs`.
5. No SSL certificate is needed: `*.freedev.app` subdomains are covered by a shared certificate.
6. Verify: `BASE_URL=https://24b031914.freedev.app npm run test:e2e`.

## Privacy

The site and the repository contain no phone number, address, grades, date of birth or patronymic.
The original resume (PDF) and the photo with EXIF data are excluded via `.gitignore`; the site uses a
processed copy of the photo without metadata.

## Licences

- Manrope — SIL Open Font License 1.1 (via `@fontsource-variable/manrope`)
- React, Vite, Vitest, Testing Library, oxlint — MIT; Playwright, TypeScript — Apache-2.0
- GitHub icon — the GitHub mark, used only to link to the profile
- Photo and texts — © Bekzhan Mauken
