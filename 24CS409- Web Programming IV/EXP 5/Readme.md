# EXPERIMENT 05

## Experiment Number
Experiment 05

## Exact Experiment Title
Form Validation , Error Handling in React

## 1. Aim
To implement comprehensive client-side form validation (Login, Student Registration, Subject, Faculty, Class Timing), timetable overlap prevention with free-slot recommendations, clear inline error/success messages, and backend API error handling in React.

## 2. Software Requirements
- **Node.js** (v18+) and **npm**
- **React.js** (`^18.3.1`), **Vite** (`^5.4.8`), **CSS3**
- **Visual Studio Code (VS Code)** and **Web Browser**

## 3. Theory
Proper form validation and error handling prevent invalid data and schedule conflicts before reaching the database:
- **Field-level validation** checks empty inputs, email format (`/^\S+@\S+\.\S+$/`), password length (`>= 6`), password confirmation match, and valid time ranges (`endTime > startTime`).
- **Time-interval overlap detection** (`newStart < existingEnd && newEnd > existingStart`) prevents conflicting class schedules and computes conflict-free time windows (`08:00`–`18:00`).
- **API error handling** catches HTTP/network failures (`try/catch`) and renders user-friendly error banners instead of crashing the UI.

## 4. Algorithm
1. Create pure validation & scheduling utilities in `src/validation.js` (`validateLogin`, `validateRegistration`, `validateTimetable`, `findOverlappingEntries`, `recommendFreeSlots`).
2. Build three interactive tabs in `src/App.jsx`: **Timetable & Clash Validation**, **Student Registration**, and **Login & API Errors**.
3. On form submit (`noValidate`), display inline red errors for invalid fields, detect overlapping timetable entries, and render clickable free-slot recommendation buttons.
4. On valid submission, update state and display a green success banner; on API failures, catch and display a structured error alert.

## 5. Implementation Details
- **`src/validation.js`**: Validates login, registration, and timetable fields, checks interval overlap, and recommends available 1-hour slots.
- **`src/App.jsx`**: Highlights invalid inputs with `.invalid`, shows conflict warnings with one-click `Use HH:MM - HH:MM` slot buttons, and handles live API/network errors cleanly.

### Execution Steps
1. `cd "24CS409- Web Programming IV/EXP 5"`
2. `npm install`
3. `npm run dev` → Open `http://localhost:5177`.

## 6. Expected Output
- Conflicting class entries display a clash warning plus clickable recommended free slots.
- Applying a free slot saves the class and displays a green success banner.
- Invalid registration/login fields show inline errors, and backend/network failures show a clean API error banner.

### Actual Output Screenshots
- Timetable Clash Detection & Free-Slot Recommendations: ![EXP 5 Clash](./output/exp5-timetable-clash-and-freeslots.png)
- Validation Success Banner: ![EXP 5 Success](./output/exp5-validation-success.png)
- Student Registration Validation: ![EXP 5 Registration](./output/exp5-registration-validation.png)
- Login & API Error Handling: ![EXP 5 API Error](./output/exp5-login-api-error-handling.png)

## 7. Result
Successfully implemented and verified React form validation, overlapping schedule prevention, free-slot recommendations, and API error handling.
