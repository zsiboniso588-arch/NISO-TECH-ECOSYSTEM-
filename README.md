<div align="center">

# NISO Hub

### A small project-space prototype, built in public.

A Next.js interface and a FastAPI service exploring a home for project and file information.

[What is here](#what-is-here) · [Run locally](#run-locally) · [API examples](#api-response-examples) · [Current scope](#current-scope)

</div>

---

## At a glance

NISO Hub is an early-stage prototype. The repository contains a small React/Next.js interface, a minimal FastAPI API, and a standalone PostgreSQL schema. The pieces are present, but they are **not yet connected into a complete product**.

## What is here

- **Frontend:** Next.js pages for a welcome screen, dashboard, login form, and profile placeholder. The dashboard displays three sample totals.
- **API:** FastAPI exposes `GET /` and `GET /dashboard`. Both return fixed example data; they do not read from a database.
- **Database draft:** `database/schema.sql` defines `users`, `projects`, and `files` tables. No application database connection or migrations are implemented.
- **Tests:** Two backend tests check the responses from the two API routes.

## Run locally

### Requirements

- Python 3 and `pip` (backend tests were run with Python 3.14)
- Node.js 20.9 or newer and npm
- PostgreSQL is optional for the current demo; the app does not connect to it

### 1. Start the API

From the repository root:

```bash
cd backend
python -m venv .venv
```

Activate the environment, then install the checked-in dependencies and start FastAPI:

```bash
# macOS / Linux
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

```powershell
# Windows PowerShell (after creating the venv)
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

The API runs at `http://127.0.0.1:8000`. Try `http://127.0.0.1:8000/` or `http://127.0.0.1:8000/dashboard`.

### 2. Start the frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`. The frontend currently renders its own sample content; it is not wired to the API.

### 3. Run backend tests

With the backend virtual environment active:

```bash
cd backend
pytest -q
```

## API response examples

`GET /`

```json
{"name": "NISO Hub", "status": "running"}
```

`GET /dashboard`

```json
{"projects": 12, "files": 348, "apps": 7}
```

These values are hard-coded demo responses, not live counts.

## Current scope

**Implemented:** the two read-only API routes, basic page components, the SQL table definitions, and route-response tests.

**Prototype or not connected yet:** login has no submit/authentication behavior; profile is a placeholder; dashboard counts are sample values; `users.py`, `projects.py`, `files.py`, and `database.py` are empty placeholders; the SQL schema is not used by the API. Projects, Files, Connected apps, and Settings are marked as preview items and do not have working pages or services in this repository. The standalone `auth.py` is only a bcrypt experiment and is not connected to login or the API; do not treat it as production authentication.

There are no project/file CRUD endpoints, external app integrations, or configured database connection in the current code.

## Repository layout

```text
backend/       FastAPI app, dependency list, and API tests
frontend/      Next.js pages, components, and styles
database/      PostgreSQL schema draft
```

---

*An honest starting point: small enough to understand, ready to grow one working piece at a time.*
