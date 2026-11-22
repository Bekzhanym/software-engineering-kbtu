from expenses import service


def test_add_expense(monkeypatch):
    monkeypatch.setattr(service.storage, "save_expenses", lambda e: None)
    expenses = []
    e = service.add_expense(expenses, "100", "food", "2026-01-10", "lunch")
    assert e["id"] == 1
    assert e["amount"] == 100.0
    assert len(expenses) == 1


def test_total_by_category():
    expenses = [
        {"id": 1, "amount": 10.0, "category": "food", "date": "2026-01-01", "description": ""},
        {"id": 2, "amount": 5.0, "category": "food", "date": "2026-01-02", "description": ""},
        {"id": 3, "amount": 20.0, "category": "transport", "date": "2026-01-03", "description": ""},
    ]
    totals = service.total_by_category(expenses)
    assert totals["food"] == 15.0
    assert totals["transport"] == 20.0


def test_total():
    expenses = [
        {"id": 1, "amount": 10.0, "category": "food", "date": "2026-01-01", "description": ""},
        {"id": 2, "amount": 30.0, "category": "fun", "date": "2026-01-02", "description": ""},
    ]
    assert service.total(expenses) == 40.0
