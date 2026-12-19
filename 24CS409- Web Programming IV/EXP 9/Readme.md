# EXPERIMENT 09

## Experiment Number
Experiment 09

## Exact Experiment Title
Advanced Data Operations with MongoDB

## Aim
To implement advanced MongoDB operations—including Aggregation Pipelines (`$group`, `$project`, `$sort`, `$addToSet`), compound schema indexing, multi-field regex search, sorting, and server-side pagination—and visualize the analytics in React.js.

## Software Requirements
- **Node.js** (v18+) and **npm**
- **MongoDB Atlas** & **Mongoose** (`^8.5.0`)
- **Express.js** (`^4.19.2`), **React.js** (`^18.3.1`), **Axios**, **Vite**
- **Visual Studio Code (VS Code)** and **Web Browser**

## Concepts Used
- MongoDB Aggregation Framework (`Timetable.aggregate([...])`)
- Compound Indexes (`timetableSchema.index({ day: 1, startTime: 1 })`, `{ department: 1, semester: 1 }`)
- Server-side Pagination (`skip`, `limit`) and dynamic Sorting (`sort`)
- Data visualization of aggregation outputs in React

## Algorithm / Procedure
1. Define compound indexes in `EXP 9/backend/models/Timetable.js` to optimize day/time and department/semester queries.
2. Implement `GET /api/analytics/summary` in `routes/analyticsRoutes.js` using three aggregation pipelines: day-wise class distribution, department room utilization, and faculty teaching workload.
3. Implement `GET /api/analytics/search` supporting `q`, `sortBy`, `order`, `page`, and `limit` pagination.
4. Build `EXP 9/frontend/src/App.jsx` (`PORT=5181`) to render aggregation bar charts, breakdown tables, and the paginated explorer.

## Complete Program Explanation
- **`backend/routes/analyticsRoutes.js`**: Executes `Timetable.aggregate` pipelines in parallel via `Promise.all` and paginates search queries with `skip` and `limit`.
- **`frontend/src/App.jsx`**: Displays day-wise class bars, department & faculty workload tables, and interactive sort/page controls.

## Execution Steps
1. **Terminal 1 (Backend):**
   ```powershell
   cd "24CS409- Web Programming IV/EXP 9/backend"
   npm install
   # Copy .env.example to .env and set MONGO_URI
   npm start
   ```
2. **Terminal 2 (Frontend):**
   ```powershell
   cd "24CS409- Web Programming IV/EXP 9/frontend"
   npm install
   npm run dev
   ```
3. Open `http://localhost:5181` in your browser.

## Expected Output
- Aggregation cards show live day-wise distribution, department counts, and faculty workload from MongoDB Atlas.
- Paginated table updates dynamically when changing search text, sort field, order, or page.

## Actual Output Screenshot
- MongoDB Aggregation Analytics Dashboard: ![EXP 9 Aggregation Analytics](./output/exp9-mongodb-aggregation-analytics.png)
- Paginated & Sorted Search Output: ![EXP 9 Paginated Search](./output/exp9-paginated-sorted-search.png)

## Result
Successfully implemented and verified MongoDB aggregation pipelines, compound indexing, sorting, and pagination integrated with React.
