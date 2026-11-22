# AGENTS.md — Expense Tracker

Instructions for AI coding agents working in this directory (`assignment5/`).
All paths and commands below are relative to `assignment5/`.

## 1. Purpose

A console application for tracking personal expenses. A user can:

- add an expense (amount, category, date `YYYY-MM-DD`, description);
- list all expenses, or filter them by category or by month (`YYYY-MM`);
- see totals per category and an overall total;
- delete an expense by id;
- export expenses to CSV or TXT;
- clear all data (protected by an admin password).

Data is stored as JSON in `data/expenses.json`. The UI text is in Russian.

## 2. Architecture

| Module | Responsibility |
|---|---|
| `main.py` | Entry point. Menu loop: reads input, calls `service` / `export`, prints results. UI only. |
| `config.py` | Application constants (`APP_NAME`, `ADMIN_PASSWORD`, `DATE_FORMAT`). |
| `expenses/service.py` | Business logic: `add_expense`, `list_expenses`, `delete_expense`, `total_by_category`, `total`. |
| `expenses/storage.py` | Persistence: `load_expenses`, `save_expenses` for `data/expenses.json`. |
| `expenses/export.py` | File export: `export_csv`, `export_txt`. |
| `data/expenses.json` | Data file (tracked in git; contains sample records). |
| `tests/test_service.py` | pytest tests for `expenses/service.py`. |

An expense is a dict: `{"id": int, "amount": float, "category": str, "date": str, "description": str}`.

Dependency direction: `main.py` → `expenses.service` → `expenses.storage`; `main.py` → `expenses.export`.
Lower layers must not import from `main.py`.

## 3. Setup

```
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Linters (not in `requirements.txt`; install into the venv only):

```
pip install flake8 mypy
```

## 4. Safe commands

Run these from `assignment5/` with the venv active. They may be run without asking.

| Command | Purpose |
|---|---|
| `pytest -v` | Run the test suite. |
| `flake8 . --exclude .venv` | Lint project code (without `--exclude .venv`, flake8 also scans installed packages). |
| `mypy .` | Type check. Currently reports one known error: missing stubs for `colorama`. |
| `python main.py` | Run the app. It is interactive and **writes to `data/expenses.json`**; do not use menu option 8 (clear all data). |

Read-only git commands (`git status`, `git diff`, `git log`) are also safe.

Known baseline (see `baseline/`): `pytest -v` passes (3 tests); `flake8` reports 9 × E501 (line too long);
`mypy` reports 1 error (colorama stubs). Do not make these numbers worse.

## 5. Coding conventions

- Follow PEP 8; code is checked with `flake8` (default settings, 79-character lines).
- Names: `snake_case` for functions, variables and modules; `UPPER_CASE` for constants in `config.py`.
- **Business logic lives in `expenses/service.py`.** Calculations, validation and filtering go there,
  not in `main.py`. `main.py` only handles input/output and calls service functions.
- **File access for expense data lives in `expenses/storage.py`.** Do not open `data/expenses.json`
  from other modules.
- Export formats live in `expenses/export.py`.
- Keep functions small and pure where possible: take the expenses list as an argument, return a result.
- Python standard library first; no new third-party packages (see section 7).
- Keep user-facing messages in Russian, consistent with the existing UI.

## 6. Test expectations

- Every new or changed piece of logic in `expenses/` requires a pytest test in `tests/`
  (file name `test_<module>.py`, function name `test_<behaviour>`).
- Every bug fix comes with a test that fails before the fix and passes after it.
- Tests must not touch the real `data/expenses.json`: stub `storage.save_expenses` with
  `monkeypatch`, or use `tmp_path` with `monkeypatch.chdir`.
- `pytest -v` must pass before every commit. Do not delete, skip or weaken an existing test
  to make the suite pass.

## 7. Forbidden actions

- **Secrets:** do not read, print, copy, log or add secrets or passwords. `config.py` contains
  `ADMIN_PASSWORD`: do not output its value or add new credentials anywhere in the code.
- **No production deployments** of any kind.
- **No destructive commands**, including `rm -rf`, `git push --force`, `git reset --hard`.
- **Do not delete `data/`** or `data/expenses.json`, and do not overwrite or clear its contents.
- **No dependency changes:** do not add, remove or re-pin packages in `requirements.txt`
  without explicit human approval.
- Do not commit or push unless a human asks for it.

## 8. Review gates

1. Before changing any file, show the proposed change as a diff.
2. Apply the change only after a human explicitly approves that diff.
3. After applying, run `pytest -v` and `flake8 . --exclude .venv` and report the real output.
4. If a check fails, stop and report it; do not hide or work around the failure.
