"""Example: analyze a list of student marks."""

from analyze_marks import analyze_marks

marks = [88, 72, 95, 54, 81, 43, 90, 67, 78, 59]

result = analyze_marks(marks, pass_mark=50)

print("Marks:", marks)
print(f"Average:   {result['average']:.2f}")
print(f"Highest:   {result['highest']}")
print(f"Lowest:    {result['lowest']}")
print(f"Pass rate: {result['pass_rate']}%")
