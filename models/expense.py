
class Expense:

    def __init__(self, id, title, amount, category, date, description):
        self.__id = id
        self.__title = title
        self.__amount = amount
        self.__category = category
        self.__date = date
        self.__description = description

    # Getters

    def get_id(self):
        return self.__id

    def get_title(self):
        return self.__title

    def get_amount(self):
        return self.__amount

    def get_category(self):
        return self.__category

    def get_date(self):
        return self.__date

    def get_description(self):
        return self.__description

    # Title Validation and Setter

    def validate_title(self, title):
        if not isinstance(title, str):
            raise ValueError("Title must be a string.")

        if not title.strip():
            raise ValueError("Title cannot be empty.")

    def set_title(self, title):
        self.validate_title(title)
        self.__title = title

    # Amount Validation and Setter

    def __validate_amount(self, amount):
        if isinstance(amount, bool) or not isinstance(amount, (int, float)):
            raise ValueError("Amount must be a number.")

        if amount <= 0:
            raise ValueError("Amount must be greater than zero.")

    def set_amount(self, amount):
        self.__validate_amount(amount)
        self.__amount = amount

    # Category Setter

    def set_category(self, category):
        if not isinstance(category, str):
            raise ValueError("Category must be a string.")

        self.__category = category

    # Date Setter

    def set_date(self, date):
        if not isinstance(date, str):
            raise ValueError("Date must be a string.")

        self.__date = date

    # Description Setter

    def set_description(self, description):
        if not isinstance(description, str):
            raise ValueError("Description must be a string.")

        self.__description = description

    # Get Expense Details

    def get_expense_details(self):
        return {
            "id": self.get_id(),
            "title": self.get_title(),
            "amount": self.get_amount(),
            "category": self.get_category(),
            "date": self.get_date(),
            "description": self.get_description()
        }

    # Display Expense

    def display_expense(self):
        print("Expense Details:")
        print(f"Expense ID: {self.__id}")
        print(f"Title: {self.__title}")
        print(f"Amount: {self.__amount}")
        print(f"Category: {self.__category}")
        print(f"Date: {self.__date}")
        print(f"Description: {self.__description}")

    # String Representation

    def __str__(self):
        return f"Expense(ID: {self.__id}, Title: {self.__title}, Amount: {self.__amount}, Category: {self.__category}, Date: {self.__date}, Description: {self.__description})"
