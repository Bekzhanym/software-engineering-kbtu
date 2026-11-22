import csv


def export_csv(expenses, filename):
    with open(filename, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["id", "amount", "category", "date", "description"])
        for e in expenses:
            writer.writerow([e["id"], e["amount"], e["category"], e["date"], e["description"]])
    return filename


def export_txt(expenses, filename):
    with open(filename, "w", encoding="utf-8") as f:
        for e in expenses:
            f.write(f"{e['id']} | {e['date']} | {e['category']} | {e['amount']} | {e['description']}\n")
    return filename
