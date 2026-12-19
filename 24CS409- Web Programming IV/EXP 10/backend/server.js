const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const timetableRoutes = require('./routes/timetableRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();
const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === process.env.CLIENT_URL || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('CORS blocked'));
    },
    credentials: true,
  })
);
app.use(express.json());

// Cloud Health Check Endpoint (used by Render / Railway / Load Balancers)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    experiment: 'Experiment 10: Deployment of MERN Application on Cloud',
    environment: process.env.NODE_ENV || 'development',
    uptimeSeconds: Math.round(process.uptime()),
    message: 'Production MERN server healthy and connected to MongoDB Atlas',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/timetables', timetableRoutes);

// Serve built React static bundle in production single-service cloud deployments
const frontendDist = path.resolve(__dirname, '../frontend/dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5010;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`EXP 10 Production Server running on http://localhost:${PORT} (${process.env.NODE_ENV || 'development'})`);
  });
});
