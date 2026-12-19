# EXPERIMENT 08

## Experiment Number
Experiment 08

## Exact Experiment Title
Integrating MongoDB with React for Data Display

## Aim
To fetch live timetable documents stored in MongoDB Atlas via an Express.js REST API and dynamically display, search, and filter them in a responsive React.js interface.

## Software Requirements
- **Node.js** (v18+) and **npm**
- **Express.js**, **Mongoose**, **MongoDB Atlas**, **cors**, **dotenv**
- **React.js**, **Axios**, **Vite**, **CSS3**
- **Visual Studio Code (VS Code)** and **Web Browser**

## Concepts Used
- Querying MongoDB documents with Mongoose (`Timetable.find(filter).lean()`)
- Server-side query filtering (`?day=`, `?department=`, `?semester=`, `?search=`)
- Asynchronous data fetching in React with `useEffect`, `useCallback`, and Axios
- Dynamic summary statistics and Cards/Table view switching

## Algorithm / Procedure
1. Build Express API in `EXP 8/backend/server.js` (`PORT=5008`) connected to MongoDB Atlas via `config/db.js`.
2. Implement `GET /api/timetables` supporting day, department, semester, and keyword search filters sorted from Monday to Saturday.
3. Build React UI in `EXP 8/frontend/src/App.jsx` (`PORT=5180`) using Axios to query `/api/timetables` whenever filters change.
4. Render live summary metrics, loading/error states, Cards view, and Table view.

## Complete Program Explanation
- **`backend/server.js`**: Escapes regex search terms safely, queries MongoDB Atlas, and sorts results chronologically by weekday (`Monday`–`Saturday`) and `startTime`.
- **`frontend/src/App.jsx`**: Fetches records via `axios.get('/api/timetables', { params })`, computes summary counts with `useMemo`, and toggles between Cards and Table layouts.

## Execution Steps
1. **Terminal 1 (Backend):**
   ```powershell
   cd "24CS409- Web Programming IV/EXP 8/backend"
   npm install
   # Copy .env.example to .env and set MONGO_URI
   npm start
   ```
2. **Terminal 2 (Frontend):**
   ```powershell
   cd "24CS409- Web Programming IV/EXP 8/frontend"
   npm install
   npm run dev
   ```
3. Open `http://localhost:5180` in your browser.

## Expected Output
- React displays live MongoDB Atlas timetable documents, summary metrics, and updates dynamically when filtering by day or search keyword.

## Actual Output Screenshot
- MongoDB Cards Display: ![EXP 8 Cards Display](./output/exp8-mongodb-cards-display.png)
- MongoDB Filtered Table View: ![EXP 8 Filtered Table](./output/exp8-mongodb-table-filtered.png)

## Result
Successfully integrated MongoDB Atlas with React.js for live data fetching, filtering, and multi-layout display.
