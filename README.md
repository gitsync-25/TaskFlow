# TaskFlow – Smart Task Management System

TaskFlow is a MERN stack (MongoDB, Express, React, Node.js) task management web application.

> **Current Stage:** Project setup only (backend MVC skeleton + frontend React & Vite skeleton). MongoDB configuration and application features will be added in upcoming steps.

## Project Structure

```text
TaskFlow/
├── .gitignore
├── README.md
├── backend/                  # Node.js + Express backend (MVC pattern)
│   ├── config/               # App and database configuration (to be added)
│   ├── controllers/          # Request handling logic
│   ├── middleware/           # Custom Express middleware (auth, errors, etc.)
│   ├── models/               # Data schemas / models
│   ├── routes/               # API route definitions
│   ├── .env                  # Local environment variables (gitignored)
│   ├── .env.example          # Example environment variables template
│   ├── package.json
│   └── server.js             # Express server entry point
└── frontend/                 # React + Vite frontend
    ├── public/               # Static public assets
    ├── src/
    │   ├── api/              # Backend API request helpers
    │   ├── assets/           # Images and media assets
    │   ├── components/       # Reusable UI components
    │   ├── pages/            # Page-level views
    │   ├── App.jsx           # Root React component
    │   └── main.jsx          # React entry point
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Getting Started

### 1. Run the Backend
```bash
cd backend
npm run dev
```
The Express server starts on `http://localhost:5000` (configured via `PORT` in `backend/.env`).

### 2. Run the Frontend
In a separate terminal:
```bash
cd frontend
npm run dev
```
Vite will print the local development URL (typically `http://localhost:5173`).
