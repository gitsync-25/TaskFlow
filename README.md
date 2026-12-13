# TaskFlow – Smart Task Management System

TaskFlow is a full-stack **MERN** (MongoDB, Express, React, Node.js) task management web application featuring a clean, modern dark-themed SaaS dashboard. It allows users to create, view, filter, update, and delete tasks persisted in **MongoDB Atlas**.

---

## 1. Problem Statement

Managing tasks across scattered notes, plain lists, or spreadsheets makes it difficult to track priorities and current progress at a glance. Beginners and small teams need a lightweight, structured workspace where tasks have clear statuses (`Pending`, `In Progress`, `Completed`), priority levels (`Low`, `Medium`, `High`), automatic timestamps, and reliable cloud persistence—without unnecessary complexity.

TaskFlow solves this by pairing a structured **MVC Express + Mongoose REST API** with a responsive **React + Vite dark-mode dashboard** that updates task statistics and task lists in real time.

---

## 2. Features Currently Implemented

- **Live Task Overview Dashboard:**
  - Displays real-time summary cards for **Total Tasks**, **Pending**, **In Progress**, and **Completed** tasks calculated directly from fetched database records.
  - Displays a **Recent Tasks** section showing the 5 latest tasks with quick navigation to the full list.
- **All Tasks Directory & Filtering:**
  - Dedicated **All Tasks** view with interactive status filter pills (`All`, `Pending`, `In Progress`, `Completed`).
- **Full CRUD Task Operations (MongoDB Atlas):**
  - **Create:** Add new tasks via the **Add Task** modal (`POST /api/tasks`) with client-side empty-title guard, server-side Mongoose validation, loading state (`Saving...`), and inline error handling.
  - **Read:** Automatically fetches all tasks on initial load (`GET /api/tasks`, sorted newest first) with a loading spinner and a retryable error banner if the backend is unreachable.
  - **Update:** Edit any task's title, description, priority, and status via the **Edit Task** modal (`PUT /api/tasks/:id`) with Mongoose update validators enabled.
  - **Delete:** Delete any task (`DELETE /api/tasks/:id`) after confirming in a dedicated **Delete Task** confirmation modal.
- **Responsive Dark-Theme UI:**
  - Dark charcoal (`#18191B`) workspace, near-black (`#101113`) sticky desktop sidebar / collapsible mobile drawer, and dark grey (`#242629`) cards and modals.
  - Desktop table layout and mobile stacked card layout with color-coded status and priority badges.

---

## 3. Technologies Used

### Backend
- **Node.js** — JavaScript runtime (`v22.20.0` locally)
- **Express** (`^5.3.0`) — Web framework and REST API routing
- **Mongoose** (`^9.13.4`) — MongoDB object modeling, schema validation, and timestamps
- **MongoDB Atlas** — Managed cloud MongoDB database
- **dotenv** (`^18.0.10`) — Environment variable loading from `.env`
- **cors** (`^2.8.6`) — Cross-Origin Resource Sharing middleware
- **nodemon** (`^3.1.14`, dev) — Automatic backend server restarts during development

### Frontend
- **React** (`^19.3.1`) & **React DOM** (`^19.3.1`) — Component-based UI
- **Vite** (`^8.4.0`) & `@vitejs/plugin-react` (`^6.3.0`) — Fast dev server and bundler
- **Axios** (`^1.22.0`) — Configured HTTP client for backend API requests
- **Custom CSS + Inline SVG Icons** — Responsive dark-theme styling without extra UI/icon library dependencies
- **Oxlint** (`^1.94.0`, dev) — Fast frontend linting

---

## 4. Architecture & Folder Structure

TaskFlow uses a decoupled client-server architecture:
- **Backend** follows the **MVC (Model–View–Controller)** pattern (with Express JSON responses serving as the API layer).
- **Frontend** separates API communication (`src/api`), reusable UI components (`src/components`), and page views (`src/pages`).

```text
TaskFlow/
├── .gitignore
├── README.md
├── backend/
│   ├── config/
│   │   └── db.js                   # Mongoose connection helper using MONGO_URI
│   ├── controllers/
│   │   └── taskController.js       # Async CRUD handlers + ObjectId/validation error handling
│   ├── middleware/                 # Reserved for future Express middleware (.gitkeep)
│   ├── models/
│   │   └── Task.js                 # Mongoose Task schema (title, description, priority, status, timestamps)
│   ├── routes/
│   │   └── taskRoutes.js           # Express Router mapping /api/tasks endpoints
│   ├── .env                        # Local environment secrets (gitignored)
│   ├── .env.example                # Safe environment variable template
│   ├── package.json
│   └── server.js                   # Express app setup, CORS, JSON parser, MongoDB connect & listen
└── frontend/
    ├── public/
    │   ├── favicon.svg
    │   └── icons.svg
    ├── src/
    │   ├── api/
    │   │   ├── axios.js            # Axios instance (baseURL: http://localhost:5000/api)
    │   │   └── taskService.js      # getTasks, getTaskById, createTask, updateTask, deleteTask
    │   ├── assets/
    │   ├── components/
    │   │   ├── AddTaskModal.jsx    # Shared modal for creating and editing tasks
    │   │   ├── DeleteTaskModal.jsx # Confirmation modal before deleting a task
    │   │   ├── Icons.jsx           # Lightweight inline SVG icons
    │   │   ├── Sidebar.jsx         # Responsive navigation sidebar (desktop + mobile drawer)
    │   │   ├── StatCard.jsx        # Reusable KPI statistic card
    │   │   ├── StatusBadge.jsx     # StatusBadge and PriorityBadge components
    │   │   └── TaskList.jsx        # Desktop table + mobile card list with Edit/Delete actions
    │   ├── pages/
    │   │   ├── AllTasks.jsx        # Full task directory with status filter pills
    │   │   └── Dashboard.jsx       # Welcome header, 4 stat cards, and Recent Tasks section
    │   ├── App.css                 # Dark-theme layout, components, and responsive styles
    │   ├── App.jsx                 # Root state, initial fetch, modal & page coordination
    │   ├── index.css               # Dark-theme CSS variables and base typography
    │   └── main.jsx                # React root entry point
    ├── .oxlintrc.json
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## 5. MongoDB Atlas Configuration

1. Sign in or create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a free **M0** cluster.
3. Under **Database Access**, create a database user with a username and password (if your password includes special characters like `@`, `:`, or `/`, URL-encode them).
4. Under **Network Access**, add your current IP address (or `0.0.0.0/0` for local learning/testing).
5. Click **Connect → Drivers** on your cluster and copy the connection string.
6. Paste it into `backend/.env` as `MONGO_URI` (see [Environment Variables](#8-environment-variables)).

---

## 6. Backend Installation & Setup

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install backend dependencies (`express`, `mongoose`, `cors`, `dotenv`, `nodemon`):
   ```bash
   npm install
   ```
3. Create `backend/.env` (if not already present) and add your `PORT` and `MONGO_URI` values using the template below.

---

## 7. Frontend Installation & Setup

1. Open a terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies (`react`, `react-dom`, `axios`, `vite`, `oxlint`):
   ```bash
   npm install
   ```

---

## 8. Environment Variables

Create a `backend/.env` file with the following variables (replace placeholders with your own values):

```env
PORT=5000
MONGO_URI=mongodb+srv://<db_username>:<db_password>@<cluster-address>/<database-name>?retryWrites=true&w=majority
```

> **Security Note:** Never commit `backend/.env` or share your real MongoDB password. The root `.gitignore` already excludes `.env` files from Git.

---

## 9. API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | API health check (`{"message": "TaskFlow API is running"}`) | `200 OK` |
| `POST` | `/api/tasks` | Create a new task (`title` required; `description`, `priority`, `status` optional) | `201 Created` |
| `GET` | `/api/tasks` | Fetch all tasks sorted by newest (`createdAt` descending) | `200 OK` |
| `GET` | `/api/tasks/:id` | Fetch a single task by MongoDB ObjectId *(available in API & `taskService.js`)* | `200 OK` |
| `PUT` | `/api/tasks/:id` | Update `title`, `description`, `priority`, and/or `status` with schema validators | `200 OK` |
| `DELETE` | `/api/tasks/:id` | Delete a task by MongoDB ObjectId | `200 OK` |

Validation errors or malformed ObjectIds return HTTP `400`, missing tasks return HTTP `404`, and unexpected server errors return HTTP `500` without leaking internal error details to the client.

---

## 10. How to Run the Application Locally

Run the backend and frontend in two separate terminals from the `TaskFlow` root directory:

### Terminal 1 — Start the Backend Server
```bash
cd backend
npm run dev
```
You should see:
```text
MongoDB connected: <your-cluster-host>
Server running on port 5000
```

### Terminal 2 — Start the Frontend Dev Server
```bash
cd frontend
npm run dev
```
Open the local Vite URL shown in the terminal (typically `http://localhost:5173`) in your browser.

---

## 11. Testing Performed & Known Limitations

### Verification & Checks Performed
- **Backend Syntax Verification:** Ran `node --check` on `server.js`, `config/db.js`, `models/Task.js`, `controllers/taskController.js`, and `routes/taskRoutes.js` — all exited with code `0`.
- **Backend Server & Database Connection:** Verified `nodemon server.js` connects to MongoDB Atlas before starting the Express server on port `5000`.
- **Frontend Linting:** Ran `npm --prefix frontend run lint` (`oxlint`) — passed with **0 warnings and 0 errors** across 14 files.
- **Frontend Production Build:** Ran `npm --prefix frontend run build` (`vite build`) — succeeded cleanly (**87 modules transformed**).

### Known Limitations
- **No Automated Test Suite Yet:** `backend/package.json` still has the default placeholder `"test"` script, and no automated unit, API integration, or end-to-end browser tests have been added yet.
- **No Authentication / Multi-User Support:** Tasks belong to a single shared workspace; `backend/middleware/` is currently an empty placeholder for future auth/error middleware.
- **Hardcoded API Base URL in Frontend:** `frontend/src/api/axios.js` currently targets `http://localhost:5000/api` directly rather than reading a `VITE_API_URL` environment variable.
- **Limited Querying Features:** Keyword search, priority filters, sorting controls, and due dates are not yet implemented.
- **Single-Task View Not Wired in UI:** `GET /api/tasks/:id` (`getTaskById`) is implemented in the backend and `taskService.js`, while the UI currently loads all tasks and edits items directly from state.

---

## 12. Application Screenshots

### 1. Dashboard – Overview of tasks and status statistics.
![Dashboard – Overview of tasks and status statistics](screenshots/dashboard.png)

### 2. All Tasks – Task listing with status filters and CRUD actions.
![All Tasks – Task listing with status filters and CRUD actions](screenshots/all-tasks.png)

### 3. Add Task – Form for creating a new task.
![Add Task – Form for creating a new task](screenshots/add-task.png)

---

## 13. AI Development Experience (Code0 vs. Other AI Tools)

1. **Code0 Installation and Configuration:**
   - **Code0** was installed and configured in VS Code with an OpenRouter setup for the `TaskFlow` workspace.

2. **Quota Limitation Preventing Code0 Development:**
   - The free OpenRouter quota configured for Code0 was exhausted before it could be used for substantial development work. As a result, Code0 did not inspect files, edit code, run tests, fix bugs, or complete development activities in this project.
   - Accordingly, the requested **3–5 Code0 development activities** could not honestly be documented because they were not completed with Code0 (Section 14 remains unfulfilled placeholders).

3. **Actual Use of Google Antigravity:**
   - Most of the project implementation, debugging, frontend/backend integration (Express MVC API, Mongoose + MongoDB Atlas connection, React dashboard UI, Axios API wiring, and dark-theme CSS styling), and verification assistance was performed using **Google Antigravity**.

4. **Independent Manual Verification:**
   - All features and integrations were independently verified through:
     - **Browser-based CRUD testing:** Manually creating, viewing, filtering, editing, and deleting tasks in the React UI and confirming live dashboard count updates.
     - **MongoDB integration checks:** Verifying the backend connected to MongoDB Atlas on startup and persisted task documents.
     - **Frontend linting:** Running `npm run lint` (`oxlint`) with 0 warnings and 0 errors.
     - **Production build:** Running `npm run build` (`vite build`) to verify clean production bundling.

---

## 14. Code0 Activities & Independent Verification

> **Note:** Replace the placeholders below with the actual Code0 activities from your development log and the independent checks you personally ran to verify each outcome.

### Activity 1 — `[PLACEHOLDER — Code0 Activity Title, e.g., Project Setup & MVC Scaffolding]`
- **What was done:** `[PLACEHOLDER — Describe the Code0 prompt/task performed]`
- **Independent verification:** `[PLACEHOLDER — e.g., Inspected directory tree, checked package.json files, ran npm run dev]`
- **Outcome:** `[PLACEHOLDER — Result observed]`

### Activity 2 — `[PLACEHOLDER — Code0 Activity Title, e.g., MongoDB Atlas & Backend CRUD API]`
- **What was done:** `[PLACEHOLDER — Describe the Code0 prompt/task performed]`
- **Independent verification:** `[PLACEHOLDER — e.g., Verified terminal "MongoDB connected" log, tested endpoints or ran node --check]`
- **Outcome:** `[PLACEHOLDER — Result observed]`

### Activity 3 — `[PLACEHOLDER — Code0 Activity Title, e.g., React Dashboard & Axios API Integration]`
- **What was done:** `[PLACEHOLDER — Describe the Code0 prompt/task performed]`
- **Independent verification:** `[PLACEHOLDER — e.g., Created/edited/deleted tasks in the browser, checked MongoDB Atlas collection, ran npm run lint & npm run build]`
- **Outcome:** `[PLACEHOLDER — Result observed]`

### Activity 4 — `[PLACEHOLDER — Code0 Activity Title, e.g., Dark Theme CSS Upgrade]`
- **What was done:** `[PLACEHOLDER — Describe the Code0 prompt/task performed]`
- **Independent verification:** `[PLACEHOLDER — e.g., Verified visual contrast across desktop & mobile views, ran npm run lint & npm run build]`
- **Outcome:** `[PLACEHOLDER — Result observed]`
