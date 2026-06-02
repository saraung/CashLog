# CashLog

CashLog is a modern full-stack expense tracker built with FastAPI, Next.js, Tailwind CSS, and SQLite.

The application provides a premium fintech-style dashboard for tracking expenses, analyzing monthly spending, and managing personal finances with a clean and responsive UI.

---

## Features

* Add, edit, and delete expenses
* Filter expenses by category, title, and date range
* Monthly expense summary
* Category-wise spending analytics
* Responsive dashboard UI
* Modern glassmorphism design
* Interactive charts and analytics
* Form validation and error handling
* Fast local setup

---

## Tech Stack

### Backend

* FastAPI
* SQLAlchemy
* SQLite
* Pydantic

### Frontend

* Next.js (App Router)
* React
* Tailwind CSS
* Axios
* Recharts
* TypeScript

---

## Project Structure

```txt id="kqm4yb"
CashLog/
├── backend/
├── frontend/
└── README.md
```

---

## Backend Structure

```txt id="9v9yk0"
backend/
│
├── app/
│   ├── main.py
│   ├── core/
│   ├── models/
│   ├── routers/
│   ├── schemas/
│   ├── services/
│   ├── utils/
│   └── db/
│
├── requirements.txt
└── .env
```

---

## Frontend Structure

```txt id="l2c6i0"
frontend/src/
├── app/
├── components/
├── services/
├── hooks/
├── lib/
└── types/
```

---

## Data Model

```ts id="g9zqg6"
interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  note?: string;
  date: string;
  created_at: string;
}
```

---

## Categories

```txt id="mwrdb9"
Food
Transport
Housing
Entertainment
Healthcare
Shopping
Education
Others
```

---

## API Endpoints

| Method | Endpoint                    | Description      |
| ------ | --------------------------- | ---------------- |
| GET    | `/expenses`                 | Get all expenses |
| POST   | `/expenses`                 | Create expense   |
| PUT    | `/expenses/{id}`            | Update expense   |
| DELETE | `/expenses/{id}`            | Delete expense   |
| GET    | `/expenses/summary/monthly` | Monthly summary  |

---

## Installation

### Clone Repository

```bash id="10otq7"
git clone <repository-url>
cd CashLog
```

---

# Backend Setup

## Navigate to backend

```bash id="gcdjlwm"
cd backend
```

## Create virtual environment

```bash id="exmjlwm"
uv venv
```

## Activate virtual environment

### Windows

```bash id="1q9jlwm"
.venv\Scripts\activate
```

### Linux / macOS

```bash id="2jlwmw"
source .venv/bin/activate
```

## Install dependencies

```bash id="jlwmk8"
uv sync
```

## Run backend server

```bash id="jlwmm3"
uv run uvicorn app.main:app --reload
```

Backend runs at:

```txt id="v5hkn5"
http://127.0.0.1:8000
```

Swagger documentation:

```txt id="jlwm7c"
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

## Navigate to frontend

```bash id="0i95es"
cd frontend
```

## Install dependencies

```bash id="jlwm70"
npm install
```

## Run frontend

```bash id="jlwm2y"
npm run dev
```

Frontend runs at:

```txt id="jlwm1d"
http://localhost:3000
```

---

## Frontend Design System

The frontend follows a modern fintech-inspired design language.

### Design Characteristics

* Dark glassmorphism dashboard
* Emerald/cyan gradient accents
* Soft shadows and backdrop blur
* Smooth animations and transitions
* Responsive mobile-first layout

### Inspiration

* Stripe
* Linear
* Vercel
* Modern SaaS dashboards

---

## Key Frontend Components

### Layout

* Sidebar
* Navbar

### Dashboard

* Stats cards
* Recent expenses
* Analytics overview

### Charts

* Monthly bar chart
* Category pie chart

### Expenses

* Expense table
* Add/Edit modal
* Filters

### UI

* Toast notifications
* Skeleton loaders
* Empty states
* Category badges

---

## Verification Checklist

* Backend server runs successfully
* Frontend connects to backend
* CRUD operations work correctly
* Monthly summary loads correctly
* Filters work properly
* Responsive UI works on mobile
* Charts render correctly

---

## Tradeoffs & Decisions

* SQLite used for simplicity and fast local setup
* Categories are hardcoded because dynamic category management was not part of requirements
* Authentication intentionally omitted based on assignment scope
* Architecture optimized for clarity and maintainability within limited implementation time

---

## Future Improvements

* Authentication and user accounts
* Recurring expenses
* Budget tracking
* Export reports
* Multi-user support
* Cloud deployment

---

## License

MIT
