"""work #02 — Test every output the same way.

Run analyze_marks from A, B, and C without silently fixing it.
"""

from __future__ import annotations

import importlib.util
import io
from contextlib import redirect_stdout
from pathlib import Path


CASES = [
    ("[40, 60, 80], pass_mark=50", [40, 60, 80], 50),
    ("[100], pass_mark=50", [100], 50),
    ("[49.5, 50], pass_mark=50", [49.5, 50], 50),
    ("[]", [], None),
    ('[40, "60"]', [40, "60"], None),
    ("[-1, 50, 101]", [-1, 50, 101], None),
]


def load_analyze_marks(path: Path):
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    with redirect_stdout(io.StringIO()):
        spec.loader.exec_module(module)
    return module.analyze_marks


def run_case(fn, marks, pass_mark):
    try:
        if pass_mark is None:
            return fn(marks)
        return fn(marks, pass_mark)
    except Exception as error:
        return f"{type(error).__name__}: {error}"


def main() -> None:
    root = Path(__file__).resolve().parent
    versions = [
        ("A", root / "A.py"),
        ("B", root / "B.py"),
        ("C", root / "C.py"),
    ]

    for name, path in versions:
        print(f"=== {name} ===")
        fn = load_analyze_marks(path)
        for label, marks, pass_mark in CASES:
            print(f"{label}")
            print(f"  -> {run_case(fn, marks, pass_mark)}")
        print()


if __name__ == "__main__":
    main()
