# EXPERIMENT 07

## Experiment Number
Experiment 07

## Exact Experiment Title
Real-Time Web Application using WebSockets

## Aim
To implement real-time bidirectional communication using Socket.IO WebSockets between the Express.js + MongoDB Atlas backend and React.js frontend for live timetable updates and instant classroom announcements.

## Software Requirements
- **Node.js** (v18+) and **npm**
- **Socket.IO** (`^4.8.1`) & **socket.io-client** (`^4.8.1`)
- **Express.js**, **Mongoose**, **MongoDB Atlas**, **React.js**, **Vite**
- **Visual Studio Code (VS Code)** and **Web Browser**

## Concepts Used
- HTTP + WebSocket server attachment (`http.createServer(app)` + `new Server(server)`)
- Socket.IO event emission & subscription (`io.emit`, `socket.on`)
- Real-time state synchronization (`timetable:created`, `timetable:deleted`, `announcement:new`, `clients:count`)
- Vite WebSocket proxy (`ws: true` for `/socket.io`)

## Algorithm / Procedure
1. Create an HTTP server wrapping Express and attach Socket.IO inside `EXP 7/backend/server.js` (`PORT=5007`).
2. Emit WebSocket events (`timetable:created`, `timetable:deleted`) whenever timetable records are added or removed in MongoDB Atlas, and relay `announcement:send` broadcasts.
3. Configure Vite in `EXP 7/frontend/vite.config.js` (`PORT=5179`) to proxy `/api` and `/socket.io` (with `ws: true`) to `http://localhost:5007`.
4. Connect React to Socket.IO via `io()` in `src/App.jsx`, display live connection status, update the timetable table automatically, and log real-time events.

## Complete Program Explanation
- **`backend/server.js`**: Tracks active WebSocket client counts, broadcasts `announcement:new` alerts, and emits MongoDB schedule changes to all connected clients.
- **`frontend/src/App.jsx`**: Subscribes to `connect`, `clients:count`, `timetable:created`, `timetable:deleted`, and `announcement:new` events and updates React state immediately without refreshing.

## Execution Steps
1. **Terminal 1 (Backend):**
   ```powershell
   cd "24CS409- Web Programming IV/EXP 7/backend"
   npm install
   # Copy .env.example to .env and set MONGO_URI
   npm start
   ```
2. **Terminal 2 (Frontend):**
   ```powershell
   cd "24CS409- Web Programming IV/EXP 7/frontend"
   npm install
   npm run dev
   ```
3. Open `http://localhost:5179` in your browser (optionally open two tabs to observe instant cross-tab live updates).

## Expected Output
- Navbar shows `Live WebSocket Connected` with active client count.
- Adding or deleting a class or sending an alert immediately updates the Event Feed and Timetable table in real time.

## Actual Output Screenshot
- Live WebSocket Sync & Timetable Update: ![EXP 7 Live Sync](./output/exp7-websocket-live-sync.png)
- Real-Time Broadcast Alert Event: ![EXP 7 Broadcast Alert](./output/exp7-websocket-broadcast-alert.png)

## Result
Successfully implemented and verified real-time WebSocket communication using Socket.IO, Express.js, MongoDB Atlas, and React.js.
