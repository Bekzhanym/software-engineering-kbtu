"""Prompt C — analyze_marks

Assumptions
-----------
- pass_rate is a percentage in [0, 100], rounded to 2 decimal places
  (66.67, not 2/3 or 0.6667).
- A mark equal to pass_mark counts as a pass (>=).
- average, highest, and lowest keep full float precision
  (only pass_rate is rounded).
- Valid marks are int or float in [0, 100]. Booleans and strings
  (including "80") raise ValueError.
- pass_mark must also be a real number in [0, 100].
- Stdlib only (unittest for tests). No third-party libraries.

Example: analyze_marks([40, 60, 80], 50)
→ average 60, highest 80, lowest 40, pass_rate 66.67
"""

import unittest


def analyze_marks(marks, pass_mark=50):
    """Return average, highest, lowest, and pass_rate for a list of marks.

    pass_rate is a percentage in [0, 100], rounded to 2 decimal places.
    """
    if not marks:
        raise ValueError("marks list cannot be empty")

    numeric_types = (int, float)
    validated = []
    for mark in marks:
        # bool is a subclass of int, so reject it explicitly
        if isinstance(mark, bool) or not isinstance(mark, numeric_types):
            raise ValueError(f"non-numeric value: {mark!r}")
        if mark < 0 or mark > 100:
            raise ValueError(f"mark out of range (0-100): {mark}")
        validated.append(mark)

    if isinstance(pass_mark, bool) or not isinstance(pass_mark, numeric_types):
        raise ValueError(f"pass_mark must be numeric: {pass_mark!r}")
    if pass_mark < 0 or pass_mark > 100:
        raise ValueError(f"pass_mark out of range (0-100): {pass_mark}")

    n = len(validated)
    passed = sum(1 for mark in validated if mark >= pass_mark)

    return {
        "average": sum(validated) / n,
        "highest": max(validated),
        "lowest": min(validated),
        "pass_rate": round(100 * passed / n, 2),
    }


class TestAnalyzeMarks(unittest.TestCase):
    def test_example(self):
        result = analyze_marks([40, 60, 80], 50)
        self.assertEqual(result["average"], 60)
        self.assertEqual(result["highest"], 80)
        self.assertEqual(result["lowest"], 40)
        self.assertEqual(result["pass_rate"], 66.67)

    def test_one_mark(self):
        result = analyze_marks([75])
        self.assertEqual(
            result,
            {"average": 75.0, "highest": 75, "lowest": 75, "pass_rate": 100.0},
        )

    def test_decimals(self):
        result = analyze_marks([40.5, 59.25, 80.75], 50)
        self.assertAlmostEqual(result["average"], 60.1666666667, places=6)
        self.assertEqual(result["highest"], 80.75)
        self.assertEqual(result["lowest"], 40.5)
        self.assertEqual(result["pass_rate"], 66.67)

    def test_custom_pass_mark(self):
        result = analyze_marks([40, 60, 80], 70)
        self.assertEqual(result["average"], 60)
        self.assertEqual(result["highest"], 80)
        self.assertEqual(result["lowest"], 40)
        self.assertEqual(result["pass_rate"], 33.33)

    def test_empty_list(self):
        with self.assertRaises(ValueError):
            analyze_marks([])

    def test_text_value(self):
        with self.assertRaises(ValueError):
            analyze_marks([80, "x"])

    def test_mark_below_zero(self):
        with self.assertRaises(ValueError):
            analyze_marks([-1, 50])

    def test_mark_above_100(self):
        with self.assertRaises(ValueError):
            analyze_marks([50, 101])


if __name__ == "__main__":
    unittest.main()
