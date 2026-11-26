from models.expense import Expense

from datetime import datetime

import json

class ExpenseTracker:

    def __init__(self):
        self.expenses = []

    def add_expense(self, expense):
        if not isinstance(expense, Expense):
            raise ValueError("Only instances of Expense can be added.")

        self.expenses.append(expense)

    def get_expenses(self):
        return self.expenses

    def view_expenses(self):

        if not self.expenses:
            print("No expenses recorded.")
            return

        print("Expenses:")

        for expense in self.expenses:
            expense.display_expense()
            print("-" * 20)

    def get_total_expenses(self):
        total = sum(expense.get_amount() for expense in self.expenses)
        return total

    def find_expense(self,id):
        for expense in self.expenses:
            if expense.get_id() == id:
                return expense

        return None

    def delete_expense(self, id):
        expense_to_delete = self.find_expense(id)
        if expense_to_delete:
            self.expenses.remove(expense_to_delete)
            return True
        return False

    def update_expense(self, id,new_title=None, new_amount=None, new_category=None, new_description=None):
        expense_to_update = self.find_expense(id)
        if expense_to_update:
            if new_title is not None:
                expense_to_update.set_title(new_title)
            if new_amount is not None:
                expense_to_update.set_amount(new_amount)
            if new_category is not None:
                expense_to_update.set_category(new_category)
            if new_description is not None:
                expense_to_update.set_description(new_description)
            return True
        return False

    def get_expenses_by_category(self, category):
        filtered_expenses = [expense for expense in self.expenses if expense.get_category() == category]
        return filtered_expenses

    def get_highest_expense(self):
        if not self.expenses:
            return None

        highest_expense = max(self.expenses, key=lambda expense: expense.get_amount())
        return highest_expense

    def get_lowest_expense(self):
        if not self.expenses:
            return None

        lowest_expense = min(self.expenses, key=lambda expense: expense.get_amount())
        return lowest_expense

    def get_average_expense(self):
        if not self.expenses:
            return 0

        total = self.get_total_expenses()
        average = total / len(self.expenses)
        return average

    def get_expenses_by_date(self, date):
        filtered_expenses = [expense for expense in self.expenses if expense.get_date() == date]
        return filtered_expenses

    def sort_expenses_by_amount(self, ascending=True):
        sorted_expenses = sorted(self.expenses, key=lambda expense: expense.get_amount(), reverse=not ascending)
        return sorted_expenses

    def sort_expenses_by_date(self, ascending=True):
        sorted_expenses = sorted(
            self.expenses,
            key=lambda expense: datetime.strptime(
                expense.get_date(), "%d-%m-%Y"
            ),
            reverse=not ascending
            )
        return sorted_expenses

    def get_category_wise_total(self):
        category_totals = {}
        for expense in self.expenses:
            category = expense.get_category()
            amount = expense.get_amount()
            if category in category_totals:
                category_totals[category] += amount
            else:
                category_totals[category] = amount
        return category_totals
    

    def get_daily_expense_total(self):
        daily_totals = {}
        for expense in self.expenses:
            date = expense.get_date()
            amount = expense.get_amount()
            if date in daily_totals:
                daily_totals[date] += amount
            else:
                daily_totals[date] = amount
        return daily_totals



    def load_data(self):
        try:
            with open("data/expenses.json", "r") as file:
                data = json.load(file)
                for item in data:
                    expense = Expense(
                        item["id"],
                        item["title"],
                        item["amount"],
                        item["category"],
                        item["date"],
                        item["description"]
                    )
                    self.add_expense(expense)
        except FileNotFoundError:
            print("No existing data found. Starting fresh.")
        except json.JSONDecodeError:
            print("Error decoding JSON data. Starting fresh.")

    def save_data(self):
        data = [
            {
                "id": expense.get_id(),
                "title": expense.get_title(),
                "amount": expense.get_amount(),
                "category": expense.get_category(),
                "description": expense.get_description(),
                "date": expense.get_date()
            }
            for expense in self.expenses
        ]
        with open("data/expenses.json", "w") as file:
            json.dump(data, file, indent=4)


    
    