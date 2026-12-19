const http = require('http');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { Server } = require('socket.io');
const connectDB = require('./config/db');
const { Timetable, DAYS_OF_WEEK } = require('./models/Timetable');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'DELETE'],
  },
});

app.use(cors());
app.use(express.json());

let connectedClients = 0;

io.on('connection', (socket) => {
  connectedClients += 1;
  io.emit('clients:count', connectedClients);

  socket.on('announcement:send', (payload) => {
    const announcement = {
      id: Date.now(),
      text: String(payload?.text || '').trim(),
      sender: String(payload?.sender || 'Admin'),
      time: new Date().toLocaleTimeString(),
    };
    if (announcement.text) {
      io.emit('announcement:new', announcement);
    }
  });

  socket.on('disconnect', () => {
    connectedClients = Math.max(0, connectedClients - 1);
    io.emit('clients:count', connectedClients);
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    experiment: 'Experiment 7: Real-Time Web Application using WebSockets',
    connectedClients,
  });
});

app.get('/api/timetables', async (req, res, next) => {
  try {
    const order = DAYS_OF_WEEK.reduce((acc, d, i) => ({ ...acc, [d]: i }), {});
    const records = await Timetable.find({}).lean();
    records.sort((a, b) => (order[a.day] ?? 99) - (order[b.day] ?? 99) || a.startTime.localeCompare(b.startTime));
    res.status(200).json({ success: true, count: records.length, data: records });
  } catch (err) {
    next(err);
  }
});

app.post('/api/timetables', async (req, res, next) => {
  try {
    const created = await Timetable.create(req.body);
    io.emit('timetable:created', {
      record: created,
      time: new Date().toLocaleTimeString(),
    });
    res.status(201).json({ success: true, data: created });
  } catch (err) {
    next(err);
  }
});

app.delete('/api/timetables/:id', async (req, res, next) => {
  try {
    const deleted = await Timetable.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Not found' });
    io.emit('timetable:deleted', {
      id: req.params.id,
      subjectCode: deleted.subjectCode,
      day: deleted.day,
      time: new Date().toLocaleTimeString(),
    });
    res.status(200).json({ success: true, data: { id: req.params.id } });
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  res.status(400).json({ success: false, message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5007;
connectDB().then(() => {
  server.listen(PORT, () => console.log(`EXP 7 WebSocket Server running on http://localhost:${PORT}`));
});
