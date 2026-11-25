# Smart Campus — Room Availability Checker (PW12)

Practice Work #12: the same requirements (`docs/CONTRACT.md`) implemented twice — **code-based** (plain HTML + JS) and **low-code** (Appsmith). All data is fictional.

- Code-based live demo: `https://bekzhanym.github.io/software-engineering-kbtu/practice12/`
- Low-code (Appsmith) app: `[PASTE PUBLIC APPSMITH LINK]`

## Structure

```
index.html              UI (responsive: one column under 720px)
src/bookings.js         3 frozen fictional bookings
src/validation.js       AC1, AC2, AC6 (pure)
src/availability.js     checkAvailability(input, bookings, now) — pure rules
src/ui.js               DOM only, textContent (no innerHTML)
tests/run-tests.js      Node runner, fixed clock 2026-11-25 12:00: T1–T8 + 19 unit tests
docs/CONTRACT.md        shared requirements + test table
docs/SECURITY_CHECKLIST.md
docs/RESULTS_TEMPLATE.md
lowcode/Checker.js      Appsmith JS Object (paste into Appsmith)
lowcode/*.json          Appsmith export (add after exporting)
evidence/               screenshots and logs
```

## Run

```bash
node tests/run-tests.js      # no npm install needed
```
Open `index.html` directly in a browser (works from `file://`).

## Limitations

- No persistence, one room, fixed bookings: this is a rule checker, not a booking system.
- "Now" in the browser is the device clock; T6/T1 results depend on it (automated tests use a fixed clock).
- Times are interpreted in the browser's local time zone.
- The headless-browser screenshots in `evidence/` were taken by the AI assistant; the student re-ran the manual tests (see report).

## Appsmith setup (low-code)

Widgets: `StartPicker` (DatePicker, format `YYYY-MM-DD HH:mm`, minute precision), `DurationInput` (Input, single-line text, no Required/Min/Max), `BlockedSwitch` (Switch, default off), `CheckBtn` (onClick `{{Checker.check()}}`), `ResultText`, `BookingsTable` (data `{{Checker.bookings}}`).
JS Object: copy `lowcode/Checker.js`. ResultText formula — see guide §5.3.
