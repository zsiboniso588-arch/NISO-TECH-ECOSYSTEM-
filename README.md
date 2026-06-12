# NISO HUB

A centralized platform for managing projects, files, and connected applications.

## Project Structure

```
niso-hub/
├── frontend/
│   ├── pages/
│   │   ├── index.js
│   │   ├── dashboard.js
│   │   ├── login.js
│   │   └── profile.js
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Sidebar.js
│   │   ├── DashboardCard.js
│   │   └── Footer.js
│   └── styles/
│       ├── globals.css
│       └── theme.css
├── backend/
│   ├── main.py
│   ├── auth.py
│   ├── users.py
│   ├── projects.py
│   ├── files.py
│   └── database.py
├── database/
│   └── schema.sql
└── README.md
```

## Architecture

- **Frontend**: Next.js (React)
- **Backend**: FastAPI (Python)
- **Database**: PostgreSQL

## Getting Started

### Backend Setup

1. Navigate to the `backend` directory.
2. Install dependencies (e.g., `fastapi`, `uvicorn`, `bcrypt`).
3. Run the application: `uvicorn main:app --reload`.

### Frontend Setup

1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`.
3. Run the development server: `npm run dev`.

### Database Setup

1. Use the provided `database/schema.sql` to initialize your PostgreSQL database.
