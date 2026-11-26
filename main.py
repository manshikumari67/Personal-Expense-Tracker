
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from typing import Optional
from datetime import datetime

from models.expense import Expense
from models.expense_tracker import ExpenseTracker


app = FastAPI(title="Personal Expense Tracker API")
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_methods=["*"],
    allow_headers=["*"],
)

tracker = ExpenseTracker()
tracker.load_data()


def normalize_date(value: str) -> str:
    for date_format in ("%d-%m-%Y", "%Y-%m-%d"):
        try:
            return datetime.strptime(value, date_format).strftime("%d-%m-%Y")
        except ValueError:
            continue
    raise ValueError("Date must use DD-MM-YYYY or YYYY-MM-DD format")


# Request Model
class ExpenseRequest(BaseModel):
    title: str = Field(min_length=1)
    amount: float = Field(gt=0, allow_inf_nan=False)
    category: str = Field(min_length=1)
    date: str
    description: str = ""

    @field_validator("title", "category")
    @classmethod
    def require_nonblank_text(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Field cannot be blank")
        return value

    @field_validator("date")
    @classmethod
    def validate_date(cls, value: str) -> str:
        return normalize_date(value)


class ExpenseUpdateRequest(BaseModel):
    title: Optional[str] = None
    amount: Optional[float] = Field(default=None, gt=0, allow_inf_nan=False)
    category: Optional[str] = None
    date: Optional[str] = None
    description: Optional[str] = None

    @field_validator("title", "category")
    @classmethod
    def require_nonblank_text(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return value
        value = value.strip()
        if not value:
            raise ValueError("Field cannot be blank")
        return value

    @field_validator("date")
    @classmethod
    def validate_date(cls, value: Optional[str]) -> Optional[str]:
        return normalize_date(value) if value is not None else None


# Home Route
@app.get("/")
def home():
    return {"message": "Welcome to Personal Expense Tracker API"}


# Add Expense
@app.post("/expenses")
def add_expense(expense_data: ExpenseRequest):

    new_id = max(
        (expense.get_id() for expense in tracker.expenses),
        default=0
    ) + 1

    expense = Expense(
        new_id,
        expense_data.title,
        expense_data.amount,
        expense_data.category,
        expense_data.date,
        expense_data.description
    )

    tracker.add_expense(expense)
    tracker.save_data()

    return {
        "message": "Expense added successfully",
        "expense": expense.get_expense_details()
    }


# View All Expenses
@app.get("/expenses")
def get_all_expenses():

    return [
        expense.get_expense_details()
        for expense in tracker.get_expenses()
    ]


# Search Expense by ID
@app.get("/expenses/{expense_id}")
def get_expense(expense_id: int):

    expense = tracker.find_expense(expense_id)

    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")

    return expense.get_expense_details()


# Update Expense
@app.put("/expenses/{expense_id}")
def update_expense(expense_id: int, data: ExpenseUpdateRequest):

    expense = tracker.find_expense(expense_id)

    if not expense:
        raise HTTPException(status_code=404, detail="Expense not found")

    tracker.update_expense(
        expense_id,
        new_title=data.title,
        new_amount=data.amount,
        new_category=data.category,
        new_description=data.description
    )
    if data.date is not None:
        expense.set_date(data.date)

    tracker.save_data()

    return {
        "message": "Expense updated successfully",
        "expense": expense.get_expense_details()
    }


# Delete Expense
@app.delete("/expenses/{expense_id}")
def delete_expense(expense_id: int):

    deleted = tracker.delete_expense(expense_id)

    if not deleted:
        raise HTTPException(status_code=404, detail="Expense not found")

    tracker.save_data()

    return {"message": "Expense deleted successfully"}


# Filter by Category
@app.get("/expenses/filter/category/{category}")
def filter_by_category(category: str):

    expenses = tracker.get_expenses_by_category(category)

    return [
        expense.get_expense_details()
        for expense in expenses
    ]


# Filter by Date
@app.get("/expenses/filter/date/{date}")
def filter_by_date(date: str):

    expenses = tracker.get_expenses_by_date(date)

    return [
        expense.get_expense_details()
        for expense in expenses
    ]


# Sort by Amount
@app.get("/expenses/sort/amount")
def sort_by_amount(ascending: bool = True):

    expenses = tracker.sort_expenses_by_amount(ascending)

    return [
        expense.get_expense_details()
        for expense in expenses
    ]


# Sort by Date
@app.get("/expenses/sort/date")
def sort_by_date(ascending: bool = True):

    expenses = tracker.sort_expenses_by_date(ascending)

    return [
        expense.get_expense_details()
        for expense in expenses
    ]


# Expense Analysis
@app.get("/analysis")
def expense_analysis():

    return {
        "total_expenses": tracker.get_total_expenses(),
        "average_expense": tracker.get_average_expense(),
        "highest_expense": (
            tracker.get_highest_expense().get_expense_details()
            if tracker.get_highest_expense() else None
        ),
        "lowest_expense": (
            tracker.get_lowest_expense().get_expense_details()
            if tracker.get_lowest_expense() else None
        ),
        "category_wise_total": tracker.get_category_wise_total(),
        "daily_expense_total": tracker.get_daily_expense_total()
    }
