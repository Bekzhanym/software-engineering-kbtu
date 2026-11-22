import json

from colorama import Fore, Style, init

from config import ADMIN_PASSWORD, APP_NAME
from expenses import service, storage
from expenses.export import export_csv, export_txt


def print_expenses(items):
    if not items:
        print("Нет расходов.")
        return
    for e in items:
        print(f"[{e['id']}] {e['date']}  {e['category']:<12} {e['amount']:>10}  {e['description']}")


def main():
    init()
    expenses = storage.load_expenses()

    while True:
        print(Fore.CYAN + f"\n=== {APP_NAME} ===" + Style.RESET_ALL)
        print("1. Добавить расход")
        print("2. Показать все расходы")
        print("3. Фильтр по категории")
        print("4. Фильтр по месяцу")
        print("5. Итоги по категориям")
        print("6. Удалить расход")
        print("7. Экспорт")
        print("8. Очистить все данные")
        print("0. Выход")
        choice = input("Выбор: ").strip()

        if choice == "1":
            amount = input("Сумма: ")
            category = input("Категория: ")
            date = input("Дата (YYYY-MM-DD): ")
            description = input("Описание: ")
            e = service.add_expense(expenses, amount, category, date, description)
            print(Fore.GREEN + f"Добавлено, id={e['id']}" + Style.RESET_ALL)
        elif choice == "2":
            print_expenses(expenses)
        elif choice == "3":
            category = input("Категория: ")
            print_expenses(service.list_expenses(expenses, category=category))
        elif choice == "4":
            month = input("Месяц (YYYY-MM): ")
            print_expenses(service.list_expenses(expenses, month=month))
        elif choice == "5":
            totals = {}
            for e in expenses:
                cat = e["category"]
                if cat not in totals:
                    totals[cat] = 0
                totals[cat] = totals[cat] + e["amount"]
            for cat in totals:
                print(f"{cat:<12} {totals[cat]}")
            all_total = 0
            for cat in totals:
                all_total = all_total + totals[cat]
            print(f"{'ИТОГО':<12} {all_total}")
        elif choice == "6":
            expense_id = int(input("id: "))
            service.delete_expense(expenses, expense_id)
            print("Готово.")
        elif choice == "7":
            fmt = input("Формат (csv/txt): ").strip().lower()
            filename = input("Имя файла: ")
            if fmt == "csv":
                export_csv(expenses, filename)
                print(f"Сохранено в {filename}")
            elif fmt == "txt":
                export_txt(expenses, filename)
                print(f"Сохранено в {filename}")
            elif fmt == "":
                export_csv(expenses, filename)
                print(f"Сохранено в {filename}")
            else:
                print("Неизвестный формат")
        elif choice == "8":
            password = input("Пароль администратора: ")
            if password == ADMIN_PASSWORD:
                expenses = []
                with open("data/expenses.json", "w", encoding="utf-8") as f:
                    json.dump(expenses, f)
                print(Fore.RED + "Все данные удалены." + Style.RESET_ALL)
            else:
                print("Неверный пароль.")
        elif choice == "0":
            print("Пока!")
            break
        else:
            print("Неверный пункт меню.")


if __name__ == "__main__":
    main()
