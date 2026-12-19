# EXPERIMENT 03

## Experiment Number
Experiment 03

## Exact Experiment Title
Building the Frontend with React

## 1. Aim
To design and build a responsive, student-facing Smart Timetable Dashboard using reusable React components (`Navbar`, `WeeklyGrid`, `DailyTimetable`, `SubjectCard`, `TimetableTable`) without authentication logic.

## 2. Software Requirements
- **Node.js** (v18+) and **npm**
- **React.js** (`^18.3.1`), **React DOM**, **Vite** (`^5.4.8`)
- **CSS3** (Flexbox & Grid)
- **Visual Studio Code (VS Code)** and **Web Browser**

## 3. Theory
React builds user interfaces from modular, reusable functional components that receive data via **props** and manage interactive UI state via **Hooks** (`useState`, `useMemo`). Separating `SubjectCard`, `WeeklyGrid`, `DailyTimetable`, and `TimetableTable` keeps presentation clean and maintainable.

### Difference Between Experiment 3 and Experiment 4
- **Experiment 3** focuses purely on **React UI & Frontend Architecture** (navigation bar, Monday–Saturday weekly timetable, daily schedule tabs, reusable subject cards, responsive CSS, and client-side search/day filtering) with **no login or JWT protection**.
- **Experiment 4** focuses purely on **Security & Authentication** (student/admin registration & login, `bcryptjs` password hashing, JWT generation/verification middleware, blocking unauthenticated access to protected routes with `401`/`403`, and logout).

## 4. Algorithm
1. Define student timetable records (`Monday`–`Saturday`) in `src/data/timetableData.js`.
2. Build `Navbar.jsx` to switch between **Weekly Timetable**, **Daily Timetable**, **Subject Cards**, and **Table View**.
3. Build reusable `SubjectCard.jsx` used by both `WeeklyGrid.jsx` (6-column layout) and `DailyTimetable.jsx` (day-selector tabs).
4. Filter classes dynamically in `App.jsx` using `useMemo` based on search text and selected weekday.
5. Style the dashboard in `src/index.css` using a blue-and-white responsive layout.

## 5. Implementation Details
- **`src/components/Navbar.jsx`**: View-switcher navigation bar for the student dashboard.
- **`src/components/SubjectCard.jsx`**: Reusable card displaying time slot, subject code, subject name, faculty, room, and class metadata.
- **`src/components/WeeklyGrid.jsx` & `DailyTimetable.jsx` & `TimetableTable.jsx`**: Three distinct visualizations sharing the filtered schedule data.

### Execution Steps
1. `cd "24CS409- Web Programming IV/EXP 3"`
2. `npm install`
3. `npm run dev` → Open `http://localhost:5175`.

## 6. Expected Output
- A clean, responsive student timetable dashboard showing summary cards, search/day filters, Weekly Timetable (Monday–Saturday), Daily Timetable tabs, and Subject Cards.

### Actual Output Screenshots
- Student Weekly Timetable: ![EXP 3 Weekly](./output/exp3-student-weekly-timetable.png)
- Student Daily Timetable: ![EXP 3 Daily](./output/exp3-student-daily-timetable.png)
- Student Subject Cards: ![EXP 3 Subject Cards](./output/exp3-student-subject-cards.png)

## 7. Result
Successfully designed and tested a responsive, component-driven student timetable frontend in React.js.
