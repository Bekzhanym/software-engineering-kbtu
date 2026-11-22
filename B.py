"""Analyze a list of student marks. No external libraries."""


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


if __name__ == "__main__":
    marks = [88, 72, 95, 54, 81, 43, 90, 67, 78, 59]
    result = analyze_marks(marks, pass_mark=50)

    print("Marks:", marks)
    print(f"Average:   {result['average']:.2f}")
    print(f"Highest:   {result['highest']}")
    print(f"Lowest:    {result['lowest']}")
    print(f"Pass rate: {result['pass_rate']}%")

