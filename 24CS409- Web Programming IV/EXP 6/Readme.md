# EXPERIMENT 06

## Experiment Number
Experiment 06

## Exact Experiment Title
Connecting Frontend with Backend (Full-Stack Application)

## Aim
To integrate the React.js frontend with the Express.js + MongoDB Atlas backend into a complete full-stack Smart Class Timetable Management application supporting end-to-end authentication, database persistence, and role-based dashboards.

## Software Requirements
- **Node.js** (v18+) and **npm**
- **Express.js**, **Mongoose**, **MongoDB Atlas**, **bcryptjs**, **jsonwebtoken**, **cors**, **dotenv**
- **React.js**, **React Router DOM**, **Axios**, **Vite**
- **Visual Studio Code (VS Code)** and **Web Browser**

## Concepts Used
- Full-stack client-server integration via Vite `/api` proxy (`http://localhost:5178` → `http://localhost:5006`)
- Axios instance with JWT request interceptor & normalized error interceptor (`src/api/axiosClient.js`)
- Global React AuthContext (`src/context/AuthContext.jsx`) synced with `/api/auth/me`
- Live MongoDB Atlas CRUD persistence from the React Admin Dashboard

## Algorithm / Procedure
1. Configure Express backend inside `EXP 6/backend` (`PORT=5006`) with Auth & Timetable CRUD controllers and Mongoose models.
2. Configure React frontend inside `EXP 6/frontend` (`PORT=5178`) with Vite proxy forwarding `/api` to `http://localhost:5006`.
3. Connect `LoginPage`, `RegisterPage`, `AdminDashboard`, and `StudentDashboard` to live Express endpoints using `axiosClient`.
4. Verify that registering, logging in, adding/editing/deleting classes, and viewing Monday–Saturday schedules persist directly in MongoDB Atlas.

## Complete Program Explanation
- **`backend/server.js`**: Connects to MongoDB Atlas, configures CORS, and mounts `/api/auth` and `/api/timetables` routes.
- **`frontend/src/api/axiosClient.js`**: Attaches `Authorization: Bearer <token>` on every request and converts backend/network errors into clean user messages.
- **`frontend/src/pages/AdminDashboard.jsx` & `StudentDashboard.jsx`**: Fetch live MongoDB timetable entries via `useTimetables` hook and render Weekly (Monday–Saturday) and Table views.

## Execution Steps
1. **Terminal 1 (Backend):**
   ```powershell
   cd "24CS409- Web Programming IV/EXP 6/backend"
   npm install
   # Copy .env.example to .env and set MONGO_URI and JWT_SECRET
   npm start
   ```
2. **Terminal 2 (Frontend):**
   ```powershell
   cd "24CS409- Web Programming IV/EXP 6/frontend"
   npm install
   npm run dev
   ```
3. Open `http://localhost:5178` in your browser.

## Expected Output
- Users can register/login and immediately see persisted timetable classes from MongoDB Atlas.
- Admin additions, edits, and deletions reflect immediately across both Weekly and Table views.

## Actual Output Screenshot
- Full-Stack Login Portal: ![EXP 6 Login](./output/exp6-fullstack-login.png)
- Connected Admin Dashboard (MongoDB Atlas): ![EXP 6 Admin Dashboard](./output/exp6-fullstack-admin-dashboard.png)
- Connected Student Dashboard: ![EXP 6 Student Dashboard](./output/exp6-fullstack-student-dashboard.png)

## Result
Successfully connected the React frontend with the Express.js and MongoDB Atlas backend to deliver a working full-stack Smart Class Timetable Management application.
