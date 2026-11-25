# Results (fill in the low-code column and the time table yourself)

Code-based column = observed in headless Chrome on 2026-11-25 (see `evidence/`) and confirmed by `node tests/run-tests.js` (27/27, shared 8/8).
**Re-run the manual checks yourself in your browser and correct anything that differs.**

## Task #05 — shared tests

| Test | Input | Expected | Code-based observed | Low-code observed |
|---|---|---|---|---|
| T1 | 2026-12-09 12:00, 60, off | Available / AVAILABLE | Available — AVAILABLE ✔ | |
| T2 | 2026-12-09 11:00, 60, off | Unavailable / OVERLAP (BK-1) | Unavailable — OVERLAP BK-1 ✔ | |
| T3 | 2026-12-09 12:00, 60, **on** | Unavailable / ROOM_BLOCKED | Unavailable — ROOM_BLOCKED ✔ | |
| T4 | 2026-12-09 12:00, 0, off | Error / INVALID_DURATION | Error — INVALID_DURATION ✔ | |
| T5 | 2026-12-09 12:00, 121, off | Error / INVALID_DURATION | Error — INVALID_DURATION ✔ | |
| T6 | 2026-11-20 10:00, 60, off | Error / START_NOT_FUTURE | Error — START_NOT_FUTURE ✔ | |
| T7 | 2026-12-09 11:30, 30, off | Available / AVAILABLE | Available — AVAILABLE ✔ | |
| T8 | after T1–T7 | 3 bookings unchanged | Unchanged ✔ | |
| XSS | duration `<img src=x onerror=…>` | Error, no script runs | Error, 0 dialogs ✔ | |
| **Total** | | | **8/8** | **_/8** |

## Task #06 — effort (minutes, measured by YOU with a stopwatch)

| Phase | Code-based (min) | Low-code (min) |
|---|---|---|
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |
| Shared tests passed | 8/8 | /8 |
| Defects found / unresolved | 1 / 0 (ID column wrapping on narrow screens, fixed in CSS) | |

> Note for honesty: the code-based version was generated and tested by the AI in one session, so its implementation time is not comparable to hand-built low-code time. Say this in the report.

## Review / export / versioning

| | Code-based | Low-code |
|---|---|---|
| Review changes | Git diff / pull request, line-by-line | Visual editor; JS Object text can be diffed only after Git Connect or JSON export |
| Export | Plain files, run anywhere (file:// or any static host) | Export application → `.json`, imports only into Appsmith |
| Versioning | Git history | Connect Git (check whether available on your free plan) or manual JSON exports in `lowcode/` |
