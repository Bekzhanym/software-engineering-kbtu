import json
import os


def load_expenses():
    if not os.path.exists("data/expenses.json"):
        return []
    with open("data/expenses.json", "r", encoding="utf-8") as f:
        return json.load(f)


def save_expenses(expenses):
    os.makedirs("data", exist_ok=True)
    with open("data/expenses.json", "w", encoding="utf-8") as f:
        json.dump(expenses, f, indent=2, ensure_ascii=False)
