# EXPERIMENT 10

## Experiment Number
Experiment 10

## Exact Experiment Title
Deployment of MERN Application on Cloud

## Aim
To prepare, containerize, build, and verify the Smart Class Timetable Management MERN application for cloud deployment using production static asset serving, environment-based configuration, Render (`render.yaml`), Vercel (`vercel.json`), and Docker (`Dockerfile`).

## Software Requirements
- **Node.js** (v20+) and **npm**
- **MongoDB Atlas** (Cloud Database)
- **Express.js**, **React.js**, **Vite** (Production Build)
- **Render / Vercel / Docker** deployment configurations
- **Visual Studio Code (VS Code)** and **Web Browser**

## Concepts Used
- Production React bundling (`vite build` → `frontend/dist`)
- Serving static React SPA assets and `/api/*` endpoints from a single Express server in `NODE_ENV=production`
- Cloud Infrastructure-as-Code manifests (`render.yaml`, `vercel.json`, `Dockerfile`)
- Cloud health checks (`GET /api/health`) and secret management via cloud environment variables

## Algorithm / Procedure
1. Build the React frontend production bundle (`npm run build` in `EXP 10/frontend`) generating optimized HTML/CSS/JS inside `frontend/dist`.
2. Configure `EXP 10/backend/server.js` (`PORT=5010`) to serve `frontend/dist` and handle SPA fallback routes when `NODE_ENV=production`.
3. Add `render.yaml` (Render Web Service), `vercel.json` (Vercel SPA + API proxy), and `Dockerfile` (multi-stage container build).
4. Start the production Express server (`NODE_ENV=production node server.js`) connected to MongoDB Atlas and verify `/api/health` and the served React production app.

## Complete Program Explanation
- **`backend/server.js`**: Exposes `/api/health` with environment and uptime metadata, mounts `/api/auth` and `/api/timetables`, and serves `../frontend/dist/index.html` in production mode.
- **`render.yaml` & `vercel.json` & `Dockerfile`**: Automate building the frontend, installing production backend dependencies, and configuring cloud health checks without storing `.env` secrets in Git.

## Execution Steps
1. **Build the Frontend Production Bundle:**
   ```powershell
   cd "24CS409- Web Programming IV/EXP 10/frontend"
   npm install
   npm run build
   ```
2. **Start the Production Backend Server:**
   ```powershell
   cd "../backend"
   npm install
   # Copy .env.example to .env and set MONGO_URI, JWT_SECRET, NODE_ENV=production
   npm start
   ```
3. Open `http://localhost:5010` (React Production App) and `http://localhost:5010/api/health` (Cloud Health Check) in your browser.
4. **Cloud Deployment:** Connect the GitHub repository to Render using `render.yaml` (or deploy `frontend/` to Vercel with `vercel.json`) and set `MONGO_URI` and `JWT_SECRET` in the cloud dashboard's Environment Variables.

## Expected Output
- `GET /api/health` returns HTTP `200` with `"environment": "production"` and uptime.
- `http://localhost:5010/` serves the compiled React production Smart Class Timetable Management app directly from Express.

## Actual Output Screenshot
- Production Cloud Health Endpoint: ![EXP 10 Production Health](./output/exp10-production-health-api.png)
- Production Served React UI (`http://localhost:5010/`): ![EXP 10 Production UI](./output/exp10-production-deployed-ui.png)

## Result
Successfully built the production bundle, configured cloud deployment manifests (`render.yaml`, `vercel.json`, `Dockerfile`), and verified the production MERN server serving both the React frontend and MongoDB Atlas APIs.
