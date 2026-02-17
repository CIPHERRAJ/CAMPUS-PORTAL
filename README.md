# Campus Recruitment Management System (CRMS)

A full-stack web application for managing campus placements.

## Prerequisites
- Node.js installed

## Setup & Run

### 1. Backend
The backend runs on port 5000 and manages the API and JSON database.

```bash
cd backend
npm install
npm run dev
```

### 2. Frontend
The frontend runs on Vite (default port 5173).

```bash
cd frontend
npm install
npm run dev
```

## Features
- **Role-based Login:** Student, Company, Admin.
- **Job Posting:** Companies can create jobs with eligibility criteria.
- **Smart Filtering:** Students only see jobs they are eligible for (based on CGPA/Branch).
- **Applications:** Students can apply to jobs; Companies can track applicants.
- **Data Storage:** Uses local JSON files in `crms-app/data` (no database setup required).

## Test Credentials
Register a new user to start!
- **Company:** Register as 'Company' to post jobs.
- **Student:** Register as 'Student' (provide CGPA/Branch) to view/apply.
