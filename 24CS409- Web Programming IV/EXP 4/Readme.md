# EXPERIMENT 04

## Experiment Number
Experiment 04

## Exact Experiment Title
User Authentication with JWT

## 1. Aim
To implement secure Student and Admin authentication using `bcryptjs` password hashing, JSON Web Token (`JWT`) generation and verification middleware, protected React routes, unauthorized access handling (`401`/`403`), and logout functionality.

## 2. Software Requirements
- **Node.js** (v18+) and **npm**
- **Express.js**, **Mongoose**, **MongoDB Atlas**, **bcryptjs**, **jsonwebtoken**
- **React.js**, **React Router DOM**, **Axios**, **Vite**
- **Visual Studio Code (VS Code)** and **Web Browser**

## 3. Theory
**JSON Web Tokens (JWT)** enable stateless authentication between client and server:
1. During **Registration**, passwords are salted and hashed using `bcryptjs` (`pre('save')` hook) before storing in MongoDB so plaintext passwords are never saved.
2. During **Login**, `bcrypt.compare()` verifies credentials and Express signs a JWT (`jwt.sign({ id, role }, JWT_SECRET)`).
3. On subsequent requests, Axios attaches `Authorization: Bearer <token>`, and Express middleware (`protect`, `authorize`) verifies the signature via `jwt.verify()` before granting access.
4. Unauthenticated users attempting to visit protected React routes (`/student`, `/admin`) are blocked and redirected to `/unauthorized`.

### Difference Between Experiment 3 and Experiment 4
- **Experiment 3** builds a public student timetable dashboard UI (Weekly, Daily, Subject Cards) without login or security gates.
- **Experiment 4** demonstrates authentication security: registration with `bcrypt`, login with JWT issuance, server-side `401`/`403` enforcement, protected route blocking (`/unauthorized`), JWT payload claim inspection, and logout token clearing.

## 4. Algorithm
1. Define `backend/models/User.js` with `bcrypt` hashing in `pre('save')` and `matchPassword()`.
2. Implement `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `GET /api/auth/student-portal`, and `GET /api/auth/admin-only` in `backend/routes/authRoutes.js`.
3. Implement `protect` and `authorize` middleware in `backend/middleware/authMiddleware.js`.
4. Build `frontend/src/App.jsx` with `Login`, `Register`, `ProtectedRoute`, `UnauthorizedPage`, `AuthPortal` (JWT claims viewer + live `401` test), and `Logout`.

## 5. Implementation Details
- **`backend/middleware/authMiddleware.js`**: Rejects missing/invalid tokens with `401` and unauthorized roles with `403`.
- **`frontend/src/App.jsx`**: Attaches JWT from `localStorage` via Axios interceptor, blocks unauthenticated direct access to `/student` or `/admin` via `ProtectedRoute`, and clears the token cleanly on Logout.

### Execution Steps
1. Terminal 1 (`EXP 4/backend`): `npm install`, configure `.env` (`MONGO_URI`, `JWT_SECRET`), run `npm start` (`http://localhost:5004`).
2. Terminal 2 (`EXP 4/frontend`): `npm install`, run `npm run dev` → Open `http://localhost:5176`.

## 6. Expected Output
- Visiting `/student` without logging in displays **Protected Route Access Denied (401 Unauthorized)**.
- Registering or logging in redirects to the **Protected Student Timetable Access Portal** showing verified JWT claims and `200 OK` middleware confirmation.
- Testing an unauthenticated request returns `401: Not authorized. Token missing.`

### Actual Output Screenshots
- Unauthorized Route Blocked: ![EXP 4 Unauthorized](./output/exp4-unauthorized-route-blocked.png)
- Student Registration: ![EXP 4 Register](./output/exp4-register-page.png)
- Authenticated JWT Protected Portal & 401 Check: ![EXP 4 Portal](./output/exp4-jwt-protected-portal.png)
- Student Login: ![EXP 4 Login](./output/exp4-login-page.png)

## 7. Result
Successfully implemented and verified bcrypt password hashing, JWT authentication, role-based route protection, unauthorized access handling, and logout.
