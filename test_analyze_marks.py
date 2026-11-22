"""Tests for analyze_marks: happy path, edge cases, and validation errors."""

import unittest

from analyze_marks import analyze_marks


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
