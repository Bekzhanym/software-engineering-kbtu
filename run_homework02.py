"""Homework #02 — test A, B, and C the same way. Do not fix their code."""

from __future__ import annotations

import importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parent

CASES = [
    {
        "label": "[40, 60, 80], pass_mark=50",
        "marks": [40, 60, 80],
        "pass_mark": 50,
        "expect_error": False,
        "expected": {"average": 60, "highest": 80, "lowest": 40, "pass_rate": 66.67},
    },
    {
        "label": "[100], pass_mark=50",
        "marks": [100],
        "pass_mark": 50,
        "expect_error": False,
        "expected": {"average": 100, "highest": 100, "lowest": 100, "pass_rate": 100.0},
    },
    {
        "label": "[49.5, 50], pass_mark=50",
        "marks": [49.5, 50],
        "pass_mark": 50,
        "expect_error": False,
        "expected": {"average": 49.75, "highest": 50, "lowest": 49.5, "pass_rate": 50.0},
    },
    {
        "label": "[]",
        "marks": [],
        "pass_mark": 50,
        "expect_error": True,
        "expected": "ValueError",
    },
    {
        "label": '[40, "60"]',
        "marks": [40, "60"],
        "pass_mark": 50,
        "expect_error": True,
        "expected": "ValueError",
    },
    {
        "label": "[-1, 50, 101]",
        "marks": [-1, 50, 101],
        "pass_mark": 50,
        "expect_error": True,
        "expected": "ValueError",
    },
]


def load_analyze_marks(py_file: Path, module_name: str):
    spec = importlib.util.spec_from_file_location(module_name, py_file)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.analyze_marks


def values_match(actual: dict, expected: dict) -> bool:
    for key, want in expected.items():
        got = actual.get(key)
        if isinstance(want, float) or isinstance(got, float):
            if abs(float(got) - float(want)) > 1e-9:
                return False
        elif got != want:
            return False
    return True


def run_case(fn, case: dict) -> dict:
    try:
        actual = fn(case["marks"], pass_mark=case["pass_mark"])
        if case["expect_error"]:
            return {"status": "fail", "actual": repr(actual)}
        if isinstance(actual, dict) and values_match(actual, case["expected"]):
            return {"status": "pass", "actual": actual}
        return {"status": "fail", "actual": actual}
    except Exception as exc:
        err = f"{type(exc).__name__}: {exc}"
        if case["expect_error"] and type(exc).__name__ == case["expected"]:
            return {"status": "pass", "actual": err}
        return {"status": "fail", "actual": err}


def main() -> None:
    # A.py has no local function; it imports analyze_marks.py.
    versions = {
        "A": load_analyze_marks(ROOT / "analyze_marks.py", "hw02_A"),
        "B": load_analyze_marks(ROOT / "B.py", "hw02_B"),
        "C": load_analyze_marks(ROOT / "C.py", "hw02_C"),
    }

    print("Homework #02 — same tests on A, B, C (code not modified)")
    print()

    for case in CASES:
        print(case["label"])
        print(f"  expected: {case['expected']}")
        for name, fn in versions.items():
            result = run_case(fn, case)
            print(f"  {name}: {result['status'].upper():<4}  {result['actual']}")
        print()

    print(f"{'Case':<28} {'A':<6} {'B':<6} {'C':<6}")
    print("-" * 46)
    for case in CASES:
        marks = [run_case(fn, case)["status"].upper() for fn in versions.values()]
        print(f"{case['label']:<28} {marks[0]:<6} {marks[1]:<6} {marks[2]:<6}")


if __name__ == "__main__":
    main()
