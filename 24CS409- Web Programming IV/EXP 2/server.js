const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const timetableRoutes = require('./routes/timetableRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    experiment: 'Experiment 2: Building REST APIs with Express.js and MongoDB',
    message: 'REST API server is running and connected to MongoDB Atlas',
  });
});

// Timetable CRUD API routes
app.use('/api/timetables', timetableRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
});

// Global error handler
app.use((err, req, res, next) => {
  const status = err.name === 'CastError' || err.name === 'ValidationError' ? 400 : 500;
  res.status(status).json({ success: false, message: err.message || 'Server Error' });
});

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`EXP 2 REST API running at http://localhost:${PORT}`);
  });
};

startServer();
