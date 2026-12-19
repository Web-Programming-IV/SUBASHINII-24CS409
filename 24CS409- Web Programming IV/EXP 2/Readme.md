# EXPERIMENT 02

## Experiment Number
Experiment 02

## Exact Experiment Title
Building REST APIs with Express.js , MongoDB

## 1. Aim
To design and implement RESTful CRUD APIs (`POST`, `GET`, `PUT`, `DELETE`) using Express.js and Mongoose connected to a MongoDB Atlas cloud cluster for managing class timetable records.

## 2. Software Requirements
- **Node.js** (v18+) and **npm**
- **Express.js** (`^4.19.2`), **Mongoose** (`^8.5.0`), **dotenv**, **cors**
- **MongoDB Atlas** cloud cluster
- **Visual Studio Code (VS Code)** and **Browser / Postman**

## 3. Theory
REST (Representational State Transfer) maps HTTP methods to database CRUD operations over JSON endpoints:
- **POST** → Create a new document (`Timetable.create()`)
- **GET** → Read documents (`Timetable.find()`, `Timetable.findById()`)
- **PUT** → Update a document (`Timetable.findByIdAndUpdate()`)
- **DELETE** → Remove a document (`Timetable.findByIdAndDelete()`)

**Mongoose** provides schema definitions, required-field validation, enum restrictions (`Monday`–`Saturday`), and 24-hour time format regex checks on top of MongoDB.

## 4. Algorithm
1. Store `MONGO_URI` and `PORT=5002` inside `.env` (never committed; document placeholders in `.env.example`).
2. Implement `config/db.js` to connect to MongoDB Atlas via `mongoose.connect()`.
3. Define `models/Timetable.js` with `subjectCode`, `subjectName`, `facultyName`, `day`, `startTime`, `endTime`, `roomNumber`, `department`, and `semester`.
4. Implement `routes/timetableRoutes.js` handling `GET /`, `GET /:id`, `POST /` (with room/time overlap validation), `PUT /:id`, and `DELETE /:id`.
5. Mount `/api/health` and `/api/timetables` in `server.js` with 404 and global error middleware.

## 5. Implementation Details
- **`config/db.js`**: Reads `process.env.MONGO_URI`, applies public DNS fallback if Node's resolver only uses loopback, and connects to MongoDB Atlas.
- **`models/Timetable.js`**: Enforces required fields, Monday–Saturday `enum`, and `HH:MM` 24-hour time format.
- **`routes/timetableRoutes.js`**: Implements full CRUD plus interval overlap checks (`409 Conflict` if a room is already booked on that day/time).

### Execution Steps
1. `cd "24CS409- Web Programming IV/EXP 2"`
2. `npm install`
3. Copy `.env.example` to `.env` and add your `MONGO_URI`.
4. Run `npm start` (`http://localhost:5002`).

## 6. Expected Output
- Server logs `MongoDB Atlas Connected` and `EXP 2 REST API running at http://localhost:5002`.
- `GET /api/health` returns `200 OK`; `POST`, `GET`, `PUT`, and `DELETE` persist and modify records in MongoDB Atlas.

### Actual Output Screenshots
- Health Check API: ![API Health](./output/exp2-api-health.png)
- GET Timetables JSON: ![GET Timetables](./output/exp2-timetables-get-api.png)
- Full CRUD Verification (`POST`, `GET`, `PUT`, `DELETE`): ![CRUD Operations](./output/exp2-crud-operations-result.png)

## 7. Result
Successfully connected Express.js to MongoDB Atlas using Mongoose and verified all `POST`, `GET`, `PUT`, and `DELETE` timetable REST API operations.
