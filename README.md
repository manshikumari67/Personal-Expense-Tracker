# Spendly — Personal Expense Tracker

Spendly is a full-stack expense tracker with a **React** frontend and a **Python FastAPI** backend. It supports expense management, filtering and sorting, and dashboard analytics, with expense records persisted in a local JSON file.

## ✨ Project Overview

The React application calls the FastAPI REST API using Axios. The API delegates expense operations and analysis to the existing Python `Expense` and `ExpenseTracker` classes. `ExpenseTracker` loads and saves records in `data/expenses.json`.

This project is intended for local use and learning. It does not include user accounts or authentication; all records use the same local JSON file.

## 🚀 Key Features

### Expense management

- Add expenses with a server-generated ID.
- View all expenses or search by ID.
- Update expense fields, including the date.
- Delete expenses.

### Filtering and sorting

- Filter by category or date.
- Sort by amount or date in ascending or descending order.

### Dashboard and analytics

- View total, average, highest, and lowest expense values.
- Review the five most recent expenses.
- Explore category totals and daily totals in charts.
- See a category breakdown in the Analytics page.

The Settings view is currently a UI placeholder; its displayed preferences are not saved or applied.

## 🧰 Technologies Used

| Area | Technologies |
|---|---|
| Frontend | React 18, Vite, Axios |
| UI and charts | Tailwind CSS, Recharts, Lucide React, React Hot Toast |
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| Persistence | JSON (`data/expenses.json`) |
| Root development command | npm, `concurrently` |

## 🗂️ Project Folder Structure

```text
Personal_Expense_Tracker/
├── data/
│   └── expenses.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Charts.jsx
│   │   │   ├── ExpenseForm.jsx
│   │   │   ├── ExpenseTable.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── StatCard.jsx
│   │   ├── pages/
│   │   │   ├── Analytics.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Expenses.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── main.jsx
│   │   └── utils.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── models/
│   ├── expense.py
│   └── expense_tracker.py
├── main.py
├── .gitignore
├── package.json
├── package-lock.json
├── requirements.txt
└── README.md
```

Dependency directories such as `node_modules` and `.venv` are created locally during setup and are not part of the source structure.

## 🏗️ Backend and Frontend Architecture

### Frontend

- `frontend/src/App.jsx` manages the selected view, loads expenses and analysis, and coordinates create, update, and delete operations.
- `frontend/src/pages/` contains the Dashboard, Expenses, and Analytics views.
- `frontend/src/components/` contains the existing forms, tables, navigation, statistic cards, and charts.
- `frontend/src/services/api.js` centralizes Axios requests, uses `VITE_API_URL` when configured, and otherwise calls `http://127.0.0.1:8000`.
- Vite serves the frontend during development. The root npm script starts the frontend and backend together.

### Backend and data flow

- `main.py` defines the FastAPI routes, validates request bodies with Pydantic, and enables CORS for local `localhost` and `127.0.0.1` origins.
- `models/expense.py` represents an expense and provides its field accessors and setters.
- `models/expense_tracker.py` provides expense operations, filtering, sorting, analysis, and JSON load/save behavior.
- `data/expenses.json` is the local data store. Start the backend from the project root so its relative `data/expenses.json` path resolves correctly.

## ⚙️ Installation and Environment Setup

### Prerequisites

- Python and pip
- Node.js and npm

### 1. Get the project and enter its root directory

```bash
git clone <repository-url>
cd Personal_Expense_Tracker
```

Replace `<repository-url>` with the URL of your repository.

### 2. Create and activate a Python virtual environment

```bash
python -m venv .venv
```

**Windows PowerShell**

```powershell
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux**

```bash
source .venv/bin/activate
```

### 3. Install backend dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Install npm dependencies

Run these commands from the project root. The root package installs `concurrently`; the frontend has its own package manifest and dependencies.

```bash
npm install
npm install --prefix frontend
```

### Environment configuration

The frontend defaults to the API at `http://127.0.0.1:8000`; no environment file is required for the default local setup. To use a different API URL, create `frontend/.env` with:

```dotenv
VITE_API_URL=http://127.0.0.1:8000
```

Restart Vite after changing this value. The backend's current CORS configuration allows HTTP or HTTPS origins using `localhost` or `127.0.0.1`.

## ▶️ Run the Application

From the project root, run:

```bash
npm run dev
```

The existing root script starts Uvicorn and the Vite development server concurrently. Open:

- **Spendly frontend:** <http://localhost:5173>
- **FastAPI backend:** <http://127.0.0.1:8000>

The JSON data file is relative to the project root, so run this command from that directory.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Return the API welcome message. |
| `POST` | `/expenses` | Create an expense and assign its ID. |
| `GET` | `/expenses` | Return all expenses. |
| `GET` | `/expenses/{expense_id}` | Return one expense; returns `404` if it does not exist. |
| `PUT` | `/expenses/{expense_id}` | Update the supplied fields of an expense; returns `404` if it does not exist. |
| `DELETE` | `/expenses/{expense_id}` | Delete an expense; returns `404` if it does not exist. |
| `GET` | `/expenses/filter/category/{category}` | Return expenses matching the category. |
| `GET` | `/expenses/filter/date/{date}` | Return expenses matching the date (`DD-MM-YYYY`). |
| `GET` | `/expenses/sort/amount` | Sort by amount; query parameter `ascending` accepts `true` or `false` and defaults to `true`. |
| `GET` | `/expenses/sort/date` | Sort by date; query parameter `ascending` accepts `true` or `false` and defaults to `true`. |
| `GET` | `/analysis` | Return total, average, highest, lowest, category totals, and daily totals. |

### Request and response format

An expense object has these fields:

| Field | Type | Details |
|---|---|---|
| `id` | integer | Assigned by the backend on creation. |
| `title` | string | Required and cannot be blank. |
| `amount` | number | Required and must be greater than zero. |
| `category` | string | Required and cannot be blank. |
| `date` | string | Accepts `DD-MM-YYYY` or `YYYY-MM-DD`; the API stores and returns `DD-MM-YYYY`. |
| `description` | string | Optional on creation; defaults to an empty string. |

`PUT /expenses/{expense_id}` accepts any subset of `title`, `amount`, `category`, `date`, and `description`. Successful requests return `200`; an unknown expense ID returns `404`, and invalid request data returns `422`. Create and update responses contain a message and an `expense` object. List, filter, and sort endpoints return arrays of expense objects. Delete returns a success message.

`GET /analysis` returns an object with `total_expenses`, `average_expense`, `highest_expense`, `lowest_expense`, `category_wise_total`, and `daily_expense_total`. The highest and lowest fields contain an expense object or `null`; the category and daily fields are totals keyed by category and date.

## 📚 API Documentation

With the backend running, open **Swagger UI** at <http://127.0.0.1:8000/docs>. It lists the implemented routes and lets you submit requests interactively.

## 🖼️ Screenshots

No screenshots are included yet. Add genuine captures of the running application in this section before publishing the portfolio README.

| View | Screenshot |
|---|---|
| Dashboard | _Add a real Dashboard screenshot here._ |
| Expenses | _Add a real Expenses screenshot here._ |
| Analytics | _Add a real Analytics screenshot here._ |

## 🧪 Example API Request

Create an expense with `curl`:

```bash
curl -X POST "http://127.0.0.1:8000/expenses" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Transit pass",
    "amount": 45.50,
    "category": "Transport",
    "date": "2026-11-26",
    "description": "Monthly pass"
  }'
```

The response has this structure; the backend assigns the `id`:

```json
{
  "message": "Expense added successfully",
  "expense": {
    "id": 3,
    "title": "Transit pass",
    "amount": 45.5,
    "category": "Transport",
    "date": "26-11-2026",
    "description": "Monthly pass"
  }
}
```

The generated ID depends on the records currently stored in `data/expenses.json`.

## 🎓 Learning Objectives

- Practice Python classes, objects, encapsulation, and methods.
- Model and validate API request data with Pydantic.
- Build and consume REST endpoints with FastAPI and Axios.
- Manage React application state and forms.
- Persist application data in JSON.
- Present expense summaries using charts and reusable UI components.

## 🔭 Future Improvements

- Add automated backend and frontend tests.
- Replace or complement local JSON storage with a database.
- Add user accounts and per-user expense data.
- Make Settings functional and persist user preferences.
- Add deployment instructions and production environment configuration.

## 👤 Author

Add your own details before publishing:

- **Name:** `[Manshi Kumari]`
