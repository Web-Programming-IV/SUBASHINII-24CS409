# EXPERIMENT 01

## Experiment Number
Experiment 01

## Exact Experiment Title
Introduction to MERN Stack

## 1. Aim
To understand the MERN Stack architecture (MongoDB, Express.js, React.js, and Node.js), set up the Node.js and Vite/React development environments, and build a basic starter application connecting the React frontend to an Express.js backend.

## 2. Software Requirements
- **Node.js** (v18+) and **npm**
- **Express.js** (`^4.19.2`) and **cors** (`^2.8.5`)
- **React.js** (`^18.3.1`) and **Vite** (`^5.4.8`)
- **MongoDB / MongoDB Atlas** (architecture & setup overview)
- **Visual Studio Code (VS Code)** and **Web Browser**

## 3. Theory
The **MERN Stack** enables full-stack web development using JavaScript across all layers:
- **MongoDB (Database):** NoSQL document database storing data as JSON-like (`BSON`) documents inside collections.
- **Express.js (Backend Framework):** Lightweight Node.js framework for defining REST API endpoints and middleware (`cors`, `express.json()`).
- **React.js (Frontend Library):** Component-based UI library using hooks (`useState`, `useEffect`) to render dynamic views.
- **Node.js (Runtime):** Server-side V8 JavaScript runtime executing backend logic asynchronously.

In a three-tier MERN architecture, the React client sends HTTP requests through Vite's `/api` proxy to the Express/Node.js server, which processes requests and exchanges JSON responses (and queries MongoDB in database-backed experiments).

## 4. Algorithm
1. Create separate `backend/` and `frontend/` directories inside `EXP 1`.
2. Initialize `backend/package.json` and install `express` and `cors`.
3. Create `backend/server.js` listening on port `5001` with `GET /` and `GET /api/welcome`.
4. Initialize `frontend/package.json` with React + Vite and configure `vite.config.js` to proxy `/api` requests to `http://localhost:5001`.
5. Implement `frontend/src/App.jsx` using `useEffect` and `fetch('/api/welcome')` to display the backend welcome message and MERN architecture overview.

## 5. Implementation Details
- **`backend/server.js`**: Enables `cors()` and `express.json()`, and serves `{ success, message, mernOverview, timestamp }` at `GET /api/welcome`.
- **`frontend/vite.config.js`**: Proxies `/api` calls from Vite (`5173`) to Express (`5001`).
- **`frontend/src/App.jsx`**: Fetches `/api/welcome`, manages loading/error states, and displays the welcome banner and four MERN architecture cards.

### Execution Steps
1. Terminal 1 (`EXP 1/backend`): `npm install` then `npm start` (`http://localhost:5001`).
2. Terminal 2 (`EXP 1/frontend`): `npm install` then `npm run dev` (`http://localhost:5173`).

## 6. Expected Output
- Express logs `EXP 1 Backend Server running at http://localhost:5001`.
- React frontend displays the live welcome message from `/api/welcome`, server timestamp, and MERN Stack cards.

### Actual Output Screenshots
- React Frontend UI: ![EXP 1 Frontend UI](./output/exp1-frontend-ui.png)
- Express Backend JSON: ![EXP 1 Backend API](./output/exp1-backend-api-welcome.png)

## 7. Result
Successfully understood the MERN architecture, initialized the independent Express + Vite/React project structure, and verified live frontend-to-backend communication.
