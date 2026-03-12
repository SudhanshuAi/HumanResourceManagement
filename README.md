# HRMS Lite

Lightweight Human Resource Management System with Employee and Attendance management.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, CSS Modules, Lucide React
- **Backend**: FastAPI, SQLAlchemy, SQLite, Pydantic
- **Deployment**: Vercel (Frontend), Render (Backend)

## How to run locally

### Backend
1. Navigate to `backend` directory.
2. Create vertical environment: `python -m venv venv`
3. Activate venv: `source venv/bin/activate` or `venv\Scripts\activate`
4. Install dependencies: `pip install -r requirements.txt`
5. Run server: `uvicorn main:app --reload`

### Frontend
1. Navigate to `frontend` directory.
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`

## Assumptions
- Single admin user (no authentication required).
- SQLite is used for development; can be migrated to PostgreSQL for production.
