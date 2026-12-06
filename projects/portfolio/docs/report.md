# TSIS #01 — Personal Website

**Student:** Bekzhan Mauken · Student ID 24B031914 · KBTU, BSc Information Systems
**Website:** https://24b031914.freedev.app (InfinityFree)
**Repository:** `https://github.com/Bekzhanym/<repo>`
**Stack:** React 19 + TypeScript + Vite, Vitest, Playwright · **AI agent:** Claude Code (Claude Opus 5.5)

---

## T1. Requirements and plan

### Audience
| Group | What they look for | Language |
| --- | --- | --- |
| Course instructor | Compliance with the brief, quality, report | ru / en |
| Employers, recruiters | Experience, projects, tech stack, contact | ru / en |
| Partners and clients (EdTech, UR school) | Who I am, what I do, how to reach me | kk / ru |
| Classmates, former school | Studies, achievements, interests | kk |

### Functional requirements
| ID | Requirement |
| --- | --- |
| FR-01 | All content is available in three languages: Kazakh, Russian, English; the language switcher is always visible in the header. |
| FR-02 | Language is chosen as follows: `?lang=` in the URL → saved choice → browser language → Kazakh by default. An explicit choice is remembered between visits. |
| FR-03 | Switching the language updates `<html lang>`, `<title>`, `meta description`, `og:*` and `?lang=` in the URL (a link to a given language can be shared). |
| FR-04 | Sections: about, experience, projects, skills, education (KBTU, previous school, achievements, languages), interests and extracurricular activities, contact. |
| FR-05 | Anchor navigation; on phones a "burger" menu that closes when an item is chosen, on Esc, and on a click outside. |
| FR-06 | Owner's photo with alternative text in every language. |
| FR-07 | Contact form opens the visitor's mail app (`mailto:`), validates fields and shows accessible errors. |
| FR-08 | Public contacts: e-mail and a GitHub link. |
| FR-09 | Custom 404 page in three languages with links to the home page. |
| FR-10 | "Skip to content" link and a "Back to top" link. |

### Non-functional requirements
| ID | Requirement | Verified by |
| --- | --- | --- |
| NFR-01 | Responsive: 360–1440 px without horizontal scrolling | E03 |
| NFR-02 | Accessibility WCAG 2.1 AA: semantics, `label`, `alt`, visible focus, contrast ≥ 4.5:1 | T07, T11, T12, T20–T22, manual check |
| NFR-03 | Security: HTTPS, CSP without `unsafe-inline`, `noopener` on external links, input encoding | T06, T12, T16, T17, E07, E10 |
| NFR-04 | Privacy: no phone, address, grades, date of birth or patronymic; photo without EXIF | T14, T15 |
| NFR-05 | UTF-8; Kazakh letters (ә ғ қ ң ө ұ ү һ і) are drawn with the site font | T03, E04, E10 |
| NFR-06 | Performance: static site, JS ≈ 80 KB gzip, photo < 200 KB, long cache for hashed files | T18, `npm run build` |
| NFR-07 | Maintainability: TypeScript, one shared dictionary type, automated tests, README and AGENTS.md | T01, `npm run typecheck` |
| NFR-08 | Free InfinityFree hosting with no backend; nothing is purchased | Deployment |

### Constraints
- InfinityFree hosting serves static files only and `PHP mail()` is disabled → the form works through `mailto:`.
- Nothing is purchased: no domain, no paid hosting; free subdomain `24b031914.freedev.app`.
- The host first serves an anti-bot page (JS + cookie), so `curl` cannot verify the site — only a real browser can.
- Texts contain only facts provided by the owner (resume and chat answers).

### Agile plan (iterations)
| Iteration | Goal | Outcome |
| --- | --- | --- |
| 1. Skeleton | Vite + React + TS project | Empty project builds |
| 2. Content | Resume → kk/ru/en texts, photo processing | Dictionaries, `photo.webp` without EXIF |
| 3. Layout | Sections, header, menu, royal-blue styling | Working page |
| 4. Contact and hosting | `mailto:` form, GitHub, `.htaccess`, 404 | Ready to deploy |
| 5. Completion | Previous school, achievements, interests | All sections of the brief |
| 6. Tests | 24 unit tests + 10 e2e scenarios | Green runs |
| 7. Review and fixes | Separate reviewer agent, decision on each finding | `fix:` commits + regression tests |
| 8. Deploy and verify | Upload to InfinityFree, e2e against the live site | Link in `04_Demo.txt` |

### Risks
| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Font lacks Kazakh letters | Medium | High | Manrope with cyrillic-ext, test E04 |
| Personal data leaks into git | Medium | High | `.gitignore` for PDF/photo, pattern-based tests T14/T15 |
| Poor Kazakh translation | Medium | Medium | Natural Kazakh instead of literal translation, test T03, proofreading by the owner |
| New subdomain is not reachable right away | High | Low | Deploy early |
| CSP blocks the font (data: URL) | Happened | High | `assetsInlineLimit: 0` (see T6, D-01) |
| AI invents facts | Medium | High | Rule in `AGENTS.md`, every fact checked against the resume |

---

## T2. Content and privacy

### Content inventory
| Section | Content | Source | kk | ru | en |
| --- | --- | --- | --- | --- | --- |
| Hero | Name, role, short intro, city, photo | Resume, owner's photo | ✓ | ✓ | ✓ |
| About | 2 paragraphs, 3 figures (3,000+ users, 11 projects, 2023) | Resume | ✓ | ✓ | ✓ |
| Experience | 5 positions with dates and bullet points | Resume | ✓ | ✓ | ✓ |
| Projects | 11 projects: tag, description, stack | Resume | ✓ | ✓ | ✓ |
| Skills | 9 groups | Resume | ✓ | ✓ | ✓ |
| Education | KBTU (Information Systems, 2023 – present), Makanshy Secondary School (Abai Region), languages | Resume, chat answer | ✓ | ✓ | ✓ |
| Achievements | Abai Region champion in computer science | Chat answer | ✓ | ✓ | ✓ |
| Interests and activities | Boxing; UR school — co-founder and Commercial Director | Chat answer | ✓ | ✓ | ✓ |
| Contact | E-mail, GitHub, form | Resume, chat answer | ✓ | ✓ | ✓ |
| 404 | Text and links to the home page | — | ✓ | ✓ | ✓ |

**Not published because the owner provided no data:** completed courses, future plans
(owner: "none yet"). The agent did not invent these sections.

### Personal data classification
| Data | Class | Decision |
| --- | --- | --- |
| First and last name, photo | Public (with consent) | Published |
| Studies (university, major, school), experience, projects, skills, interests | Public | Published |
| E-mail | Contact data chosen by the owner | Published as a `mailto:` link |
| GitHub | Public profile | Published |
| City (Almaty) | Coarse location | Only the city is published |
| Phone / WhatsApp number | Personal | **Not published**: the owner offered WhatsApp; after discussing the brief, only GitHub was kept |
| Patronymic (in the resume file name) | Personal | **Not published**; the site uses the name exactly as on the resume |
| Student ID | Identifier | Used only in the subdomain required by the brief; not shown on the page |
| Date of birth, home address, grades, documents | Forbidden by the brief | Never collected or published |
| Photo EXIF (date, device) | Hidden metadata | Stripped during processing |

### Privacy and ethics risk assessment
- **Git is public.** Anything committed becomes public after a push. The resume (contains the phone number) and the original photo are excluded by `.gitignore`; tests T14/T15 look for **patterns** of phones, dates and patronymics, never for the real values.
- **Spam.** The e-mail on the page can be harvested by bots — accepted, because the owner chose it as the public channel; the phone number is not published.
- **Photo.** Taken at Harvard Business School: the HBS sign is part of the background, the logo is not used as the site's own branding. The alt text describes the place honestly.
- **Honest texts.** No invented figures: "3,000+ users" and "−15 MB memory" come from the resume, "11 projects" is a count of the resume's project list.
- **Third parties.** No analytics, cookies, external fonts or CDNs: visitors send no data to third parties (other than the host itself).

### Contact method
A `mailto:` link plus a form that composes the message and opens the visitor's mail app.
No server is needed (`mail()` is disabled on InfinityFree) and nothing is sent without the visitor's action.
Input is encoded with `encodeURIComponent`; the link length is limited (≈ 1,500 characters) because mail
apps truncate long `mailto:` links. After sending, the address is shown in case no mail app is configured.
A GitHub button is provided as well.

---

## T3. Design

### Sitemap
A single-page site plus a 404 page. Source: `docs/design/sitemap.mmd`.

```mermaid
flowchart TD
  root["/ (?lang=kk|ru|en)"] --> hero["#top"] & about["#about"] & exp["#experience"] & proj["#projects"]
  root --> skills["#skills"] & edu["#education"] & int["#interests"] & contact["#contact"]
  e404["/404.html (kk/ru/en)"]
```

### Wireframes
`docs/design/wireframe-desktop.svg` (1440 px) and `docs/design/wireframe-mobile.svg` (360 px, menu closed / open).

### UML
Mermaid sources: `docs/design/sequence-language.mmd`, `components.mmd`, `deployment.mmd`.
Rendered diagrams: `02_Design_UML.pdf`.

**Sequence — switching the language**

```mermaid
sequenceDiagram
  actor U as Visitor
  participant A as App
  participant I as i18n
  participant S as localStorage
  U->>A: opens /?lang=ru
  A->>I: detectLang()
  I-->>A: URL → storage → browser → kk
  A->>I: applyLang(lang)
  I->>I: html lang, title, meta, og, ?lang=
  U->>A: clicks ENG
  A->>I: saveLang("en")
  I->>S: setItem("lang", "en") — explicit choice only
  A->>I: applyLang("en")
```

**Components** — `main.tsx → App → Header / ContactForm / GitHubIcon`; all read `I18nContext`;
dictionaries `kk/ru/en.ts` share the `Dict` type; `data.ts` holds language-independent data; `lib/mailto.ts`.

**Deployment** — `npm run build → dist/ → zip →` InfinityFree File Manager `→ htdocs/` (Apache + `.htaccess`) `→` visitor over HTTPS (shared `*.freedev.app` certificate).

### Design decisions and trade-offs
| # | Decision | Alternative | Why | Cost |
| --- | --- | --- | --- | --- |
| DD-1 | React + TS + Vite, single page | Plain HTML/CSS/JS, one page per language | Typed dictionaries: the compiler catches a missing translation; language switches without a reload | Without JS the page is empty; crawlers see only the default language |
| DD-2 | i18n without libraries (3 dictionaries + context) | react-i18next | ~70 lines of code, no dependencies, the `Dict` type checks all three languages | No pluralisation or date formatting — not needed here |
| DD-3 | Contact form via `mailto:` | Formspree / PHP | Host has no `mail()`; a third-party service would receive visitors' data | Visitor needs a configured mail app, so the address is also shown as text |
| DD-4 | Manrope font, self-hosted (npm @fontsource) | Google Fonts CDN | Has cyrillic-ext (Kazakh letters), works with CSP `font-src 'self'`, no requests to Google | ~85 KB of fonts in the build |
| DD-5 | Minimalism: white background, one royal-blue accent `#4169E1` | Dark theme, gradients | Owner's request; `#4169E1` on white has 4.85:1 contrast — passes AA for text | Less "wow effect" |
| DD-6 | No scroll-reveal animations | IntersectionObserver animations | Known bugs (blocks stay hidden after a language switch or a fast scroll) | A more static page |

### Licences
| Resource | Licence |
| --- | --- |
| Manrope (font) | SIL Open Font License 1.1 |
| React, React DOM | MIT |
| Vite, @vitejs/plugin-react, Vitest | MIT |
| Testing Library, jsdom | MIT |
| Playwright | Apache-2.0 |
| oxlint | MIT |
| TypeScript | Apache-2.0 |
| GitHub icon | GitHub mark — used only as a link to the profile (per GitHub Logos guidelines) |
| Photo, texts | © Bekzhan Mauken |

---

## T4. Repository and work with the AI agent

### Initial prompt and first result
Times are Almaty time (UTC+5), 6 December 2026. Prompts were written in Russian; English translations are given.

| Time | Prompt (translated; originals in `03_AI_Evidence.pdf`) | Result |
| --- | --- | --- |
| 11:16 | "create a project in react type script vite" | The agent ran `npm create vite@latest . --template react-ts`, installed dependencies and checked `npm run build` — the build passed. It noticed `TSIS01_guide_for_agent.md` in the folder and did not act on it without being asked. |
| 11:33 | "@TSIS01_guide_for_agent.md @[resume].pdf use this resume and this photo, make the design minimalist with royal blue, @20260903_145904.jpg use this photo" | First working site: resume texts in 3 languages, photo rotated/cropped/EXIF stripped, font, form, `.htaccess`, 404. Screenshots at 1440 and 360 px, Kazakh-letter check. |

### Review of generated files and dependencies
- **Removed from the Vite template:** `App.css`, `assets/react.svg`, `assets/vite.svg`, `assets/hero.png`, `public/icons.svg`, the purple `favicon.svg` (replaced with our own).
- **Dependencies:** runtime — only `react`, `react-dom`, `@fontsource-variable/manrope`. Everything else is a devDependency (build, linter, tests). `npm install` reported `found 0 vulnerabilities`.
- **Problem found:** Vite inlined the small font file with Kazakh letters (2.5 KB) into the CSS as a `data:` URL, while the CSP allows fonts only from `'self'` — on the host, the letters would have fallen back to a system font. Fixed with `assetsInlineLimit: 0` (see D-01).
- **Linter:** oxlint warned about calling `new Date()` during render and about exporting a constant from a component file — both fixed.
- **Personal sources:** the resume (PDF with a phone number) and the original photo were added to `.gitignore` before the first commit.

### Cleanup and structure
README.md (run, deploy, licences), AGENTS.md (rules for agents: facts, privacy, i18n, checks),
`docs/` (report, design), `tests/` (unit and e2e). History follows Conventional Commits, see `git log`.

---

## T5. Language and encoding

| Check | How it is done | Verified by |
| --- | --- | --- |
| Language declaration | `<html lang="kk">` in `index.html`; on switch `document.documentElement.lang` = `kk`/`ru`/`en` | T05, T13, E01, E02 |
| Language of parts | Language buttons have `lang="kk|ru|en"`; on the 404 page each section has its own `lang` | Code, 404.html |
| UTF-8 | `<meta charset="UTF-8">` first in `<head>`; `.htaccess`: `AddDefaultCharset UTF-8`, `AddCharset UTF-8 .html .css .js .svg` | E10 (live site) |
| Kazakh letters | Manrope with the cyrillic-ext subset (U+0460–052F) served from the same domain | E04: `document.fonts.check(..., 'ӘәҒғҚқҢңӨөҰұҮүҺһІі')` and the matching FontFace is loaded |
| Natural Kazakh | Texts written in Kazakh, not a literal calque; test: a Kazakh sentence ≠ the Russian one | T03 |
| Check on the deployed site | `BASE_URL=https://24b031914.freedev.app npm run test:e2e` | Results in T6 after deployment |

---

## T6. Testing

### How to run
`npm test` — 24 unit tests (Vitest + Testing Library, jsdom).
`npm run test:e2e` — 10 e2e scenarios (Playwright, installed Google Chrome) in two profiles: **desktop** (1280×720) and **mobile** (Pixel 7, 412 px; E03 also checks 360 px).
`BASE_URL=https://24b031914.freedev.app npm run test:e2e` — the same scenarios against the live site, including E09 and E10.

### Traceability: requirements → tests
| Requirement | Tests |
| --- | --- |
| FR-01 Three languages | T01, T02, T03, T11, E01, E02 |
| FR-02 Language order, remembering the choice | T04, T19, E01 |
| FR-03 lang / title / meta / URL | T05, T13, E01, E02 |
| FR-04 All sections | T11 (×3 languages) |
| FR-05 Navigation and menu | T11, T21, E05, E06 |
| FR-06 Photo with alt | T12, E08 |
| FR-07 mailto form | T06, T07, T08, T09, T10, T20 |
| FR-08 E-mail and GitHub | T08, T12 |
| FR-09 404 page | E09 (live site) |
| FR-10 Skip link, "Back to top" | T11 (every anchor points to an existing element) |
| NFR-01 Responsive | E03 (360, 768, 1024, 1440 px × 3 languages), E05 |
| NFR-02 Accessibility | T07, T11, T12, T20, T21, T22 |
| NFR-03 Security | T06, T12, T16, T17, E07, E10 |
| NFR-04 Privacy | T14, T15 |
| NFR-05 UTF-8, Kazakh letters | T03, E04, E10 |
| NFR-06 Performance | T18, `npm run build` (JS 80 KB gzip, photo 49/178 KB) |
| NFR-07 Maintainability | T01, `npm run typecheck`, `npm run lint` |
| NFR-08 Static hosting | T16, T17, E09, E10 |

### Unit tests (local, 6 December 2026)
| ID | What it checks | Result |
| --- | --- | --- |
| T01 | kk/ru/en have identical keys and list lengths | ✅ |
| T02 | No empty strings in any language | ✅ |
| T03 | Kazakh text is not copied from Russian | ✅ (false positive at first, see D-02) |
| T04 | Priority: `?lang=` → saved → browser → kk | ✅ |
| T05 | `applyLang` updates `lang`, title, description, og, URL | ✅ |
| T06 | Input is encoded; `&cc=`/`&bcc=` cannot be injected | ✅ |
| T07 | Empty form: `role="alert"` errors, `aria-invalid`, focus on the first field | ✅ |
| T08 | Valid form opens an encoded `mailto:` and shows the fallback address | ✅ |
| T09 | A message that is too long once encoded is rejected | ✅ |
| T10 | An error disappears when the field is fixed | ✅ |
| T11 | ×3 languages: all sections, one `h1`, all anchors exist, header/main/footer | ✅ |
| T12 | External links are https + `noopener noreferrer`; images have alt, width, height | ✅ |
| T13 | Switcher changes the text, `<html lang>`, `aria-pressed` | ✅ |
| T14 | No phone, date, patronymic, grades or WhatsApp patterns in dictionaries, HTML, data and docs | ✅ |
| T15 | Privacy patterns really catch leaks (regression for review #1) | ✅ |
| T16 | CSP in `.htaccess` = CSP of the local preview, no `unsafe-inline` | ✅ |
| T17 | Security headers use `always` (also on 404/redirect), UTF-8, ErrorDocument | ✅ |
| T18 | `immutable` cache only for hashed file names | ✅ |
| T19 | Only an explicit language choice is saved (regression for review #5) | ✅ |
| T20 | Required fields are announced up front (regression for review #7) | ✅ |
| T21 | Esc closes the menu and returns focus; a click outside closes it (regression for review #6) | ✅ |
| T22 | The logo's accessible name contains its visible text (regression for review #8) | ✅ |

Total: **24 passed / 0 failed** (T11 runs for three languages).

### E2E tests (local, `vite preview` with the same CSP as the host)
| ID | What it checks | desktop | mobile |
| --- | --- | --- | --- |
| E01 | Language switch → lang, title, `?lang=`; choice survives a reload | ✅ | ✅ |
| E02 | A `?lang=ru` link opens the Russian version and meta | ✅ | ✅ |
| E03 | No horizontal scroll: 360, 768, 1024, 1440 px × kk/ru/en | ✅ | ✅ |
| E04 | Kazakh letters are drawn with Manrope (cyrillic-ext loaded) | ✅ | ✅ |
| E05 | Phone menu opens, leads to a section and closes | — (phone only) | ✅ |
| E06 | Every navigation link scrolls to its section | ✅ | ✅ |
| E07 | No console errors and no CSP violations | ✅ | ✅ |
| E08 | Photo loads, has alt, width, height | ✅ | ✅ |
| E09 | Unknown address → 404 and the custom trilingual page | live site | live site |
| E10 | http → https, `Content-Type: …charset=utf-8` | live site | live site |

Local total: **21 passed, 5 skipped** (E05 on desktop; E09 and E10 only on the live site,
because `vite preview` returns `index.html` for any path and does not use HTTPS).

**Run against the live site:** _to be filled in after deployment_ — `BASE_URL=https://24b031914.freedev.app npm run test:e2e`.

### Defects and fixes
| ID | Defect | How it was found | Fix | Commit |
| --- | --- | --- | --- | --- |
| D-01 | The font file with Kazakh letters (2.5 KB) was inlined into CSS as a `data:` URL; CSP `font-src 'self'` would have blocked it on the host | The agent noticed in the `vite build` output that the cyrillic-ext file was missing from the assets | `build.assetsInlineLimit: 0` | 15d55ff |
| D-02 | T03 falsely flagged the company list "Akhzol EDU, JuzEnglish, Qalan.kz" | First test run | Names (`.company`, `.name`) excluded from the check | 653645d |
| D-03 | Photo crop cut the sign to "HARVARD BUSINESS SCHOO…" | Reviewing the result | 4:5 crop frame recalculated | 5d43820 |
| D-04 | oxlint warnings: `new Date()` during render, constant exported from a component file | `npm run lint` | Module-level `YEAR` constant; `SECTIONS` no longer exported | 5d43820 |
| D-05 | The patronymic pattern in T14 did not catch Kazakh or Russian patronymics (`\b` without the `u` flag does not see word boundaries after Cyrillic letters) | Review #1 | `u` flag, `(?!\p{L})`, test T15 | dc1c9c3 |
| D-06 | Security headers were not sent with 404/301 responses; no HSTS | Review #2 | `Header always set`, HSTS | 68f7202 |
| D-07 | E07 did not check the CSP locally | Review #4 | CSP moved to `csp.ts` and served by `vite preview`; verified: reintroducing D-01 makes E07 fail | 68f7202 |
| D-08 | A guessed language or a shared `?lang=` link overwrote the visitor's choice | Review #5 | `saveLang` only on click, test T19 | 6046022 |
| D-09 | After Esc, focus was lost on a hidden menu link | Review #6 | Focus returns to the menu button; menu closes on click/focus outside the header; T21 | 7d789a9 |
| D-10 | Without a mail app the form gave no feedback; required fields were not announced | Review #7 | `aria-required`, "required" mark, `role="status"` with the address, T20 | 22a9498 |
| D-11 | The resume file name (containing a patronymic) got into the report through a quoted prompt | Final `git log -p` check before any push | File name replaced with "[resume]", commit amended before push; T14 now also scans `README.md`, `AGENTS.md`, `docs/report.md` | see `git log` |

Each regression test (T15, T19, T20, T21, T22) was checked against the old code: with `src/` rolled back,
5 tests fail; with the fixes, all 24 pass.

---

## T7. Working with AI

Tool: **Claude Code** (model Claude Opus 5.5) in VS Code. Exact prompts and responses are in `03_AI_Evidence.pdf`.

### AI exchanges
| # | Time | Stage | Prompt (short) | What the AI did | Assessment |
| --- | --- | --- | --- | --- | --- |
| 1 | 11:16 | Implementation (skeleton) | "create a project in react type script vite" | Created the project, installed dependencies, checked the build; did not follow the guide file found in the folder without being asked | Fast, nothing superfluous |
| 2 | 11:33 | Planning + implementation | Resume + photo, "minimalist design, royal blue" | Resume texts in kk/ru/en, photo processing (rotate, crop, strip EXIF), site, form, hosting files; found D-01 and D-03 itself; did not publish the phone number or patronymic | Good result; the photo crop had to be redone |
| 3 | 12:33 | Implementation | GitHub link + WhatsApp number | Added GitHub; for WhatsApp it warned that the brief forbids publishing a phone number and offered options | I decided to keep only GitHub |
| 4 | 12:35 | Planning (gap analysis) | "is everything per the assignment?" | Listed honestly what was still missing: brief sections, git, tests, report, deployment | Useful: showed the real amount of work left |
| 5 | 12:37 | Implementation + tests + debugging | School, interests, achievement, "write the report, tests, everything" | Added the sections, git with commits, 16 unit and 10 e2e tests; debugged the T03 false positive (D-02) | Texts match my answers, nothing invented |
| 6 | 12:41 | Review | Reviewer prompt template (below) | A separate agent only read the code and returned 12 findings | Found a real bug in the privacy test |
| 7 | 12:44 | Debugging | Does E07 really catch CSP violations? | The agent reintroduced D-01 in a temporary build → E07 failed → fix restored | Proof that the test works |
| 8 | 12:44 | Refactoring | One CSP for the host and the preview | CSP moved to `csp.ts`; `.htaccess` is checked against it by T16 | Removed duplication that could drift |

### Review by a separate agent
The review was done by a **separate sub-agent** without write access (read-only and running tests). Prompt (sent in Russian; translated):

```
You are a reviewer. You only read code and change nothing …
Context: personal website for TSIS, requirements: FR-01…FR-10, NFR-01…NFR-08.
Repository map: <file → responsibility>.
Constraints: static InfinityFree hosting, no backend, kk/ru/en.
Check: requirement compliance, bugs, security (links, CSP, input),
accessibility (WCAG), privacy, maintainability, performance.
Format: numbered list; file:line, severity, why it is a problem, suggested fix.
```

### Decisions on the findings
| # | Finding (severity) | Decision | Rationale | Commit |
| --- | --- | --- | --- | --- |
| 1 | The patronymic regex in T14 catches nothing (high) | ✅ **Accepted** | Verified in node: the regex with `\b` and no `u` flag returned `false` for a patronymic at the end of a string. Fixed + test T15 with real-world examples | dc1c9c3 |
| 2 | Headers without `always`, no HSTS (medium) | ✅ **Accepted** | Without `always`, Apache does not add headers to 404/301 responses | 68f7202 |
| 3 | `immutable` on files without a hash (medium) | 🔧 **Fixed differently** | The reviewer suggested `<If "%{REQUEST_URI} =~ …">`. We used `<FilesMatch>` on the Vite hash pattern in the file name instead: `<If>` needs Apache 2.4's expression parser, while `FilesMatch` works on any Apache and compatible servers. Same result, verified by T18 | 68f7202 |
| 4 | E07 does not check the CSP locally (medium) | ✅ **Accepted** | Shared `csp.ts` constant used by the preview; proven by reintroducing D-01 | 68f7202 |
| 5 | A guessed language and `?lang=` overwrite the choice (medium) | ✅ **Accepted** | Only a click on the switcher is saved, T19 | 6046022 |
| 6 | Focus lost after Esc, menu does not close on outside click (medium) | ✅ **Accepted** | WCAG 2.4.3; T21 | 7d789a9 |
| 7 | Required fields not announced, no feedback after mailto (medium) | ✅ **Accepted** | WCAG 3.3.2; some visitors have no mail app; T20 | 22a9498 |
| 8 | Logo name does not contain its visible text (low) | ✅ **Accepted** | WCAG 2.5.3; `aria-label="БМ — Bekzhan Mauken"` (name in the current language), T22 | 7d789a9 |
| 9 | 404 page does not use Manrope (low) | ❌ **Rejected** | The 404 page is intentionally dependency-free: system fonts (San Francisco, Segoe UI, Roboto) contain Kazakh letters and render them correctly. Copying woff2 files to `public/` would duplicate them as unhashed files that must be updated by hand | — |
| 10 | og:* only changed by JS, no hreflang/og:image (low) | ❌ **Rejected** | The site is one page with `?lang=`; social previews in Kazakh are expected since Kazakh is the primary language. An absolute `og:image`/`og:url` was not known before the subdomain existed | — |
| 11 | No compression, 960 px photo served to phones (low) | ✅ **Accepted** | `mod_deflate` and a 480 px photo (49 KB) via `srcset` | 68f7202, 92a8b0a |
| 12 | The rural school name nearly reveals the home village (low) | ❌ **Rejected** | The brief explicitly requires the previous school; the owner provided the name; a school is a public institution, not a home address | — |

Total: **8 accepted, 1 fixed differently, 3 rejected** (required: ≥ 3 / 1 / 1).

### Conclusions on working with AI
> _Draft — rewrite in your own words: the instructor expects your own conclusions._

- The AI quickly produced the skeleton, layout and tests, but I had to supply the **facts** about myself:
  the agent refused to invent plans and courses, which is correct.
- The agent noticed two non-obvious problems on its own (the font as a `data:` URL and the cropped sign in the photo).
- The review by a separate agent was valuable: it found a bug **in a test** that gave a false sense of
  safety — I would not have noticed it myself.
- Not every review finding should be accepted: three were rejected with reasons.
- I made the decision about WhatsApp myself after the agent pointed out the brief's requirements.
