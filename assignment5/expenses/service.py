from expenses import storage


def add_expense(expenses, amount, category, date, description):
    expense = {
        "id": len(expenses) + 1,
        "amount": float(amount),
        "category": category,
        "date": date,
        "description": description,
    }
    expenses.append(expense)
    storage.save_expenses(expenses)
    return expense


def list_expenses(expenses, category=None, month=None):
    result = expenses
    if category:
        result = [e for e in result if e["category"] == category]
    if month:
        result = [e for e in result if e["date"][:7] == month]
    return result


def delete_expense(expenses, expense_id):
    for e in expenses:
        if e["id"] == expense_id:
            expenses.remove(e)
            break
    storage.save_expenses(expenses)


def total_by_category(expenses):
    totals = {}
    for e in expenses:
        if e["category"] in totals:
            totals[e["category"]] += e["amount"]
        else:
            totals[e["category"]] = e["amount"]
    return totals


def total(expenses):
    s = 0
    for e in expenses:
        s += e["amount"]
    return s
