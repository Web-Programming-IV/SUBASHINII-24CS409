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
      if (!origin || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('CORS blocked'));
    },
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    experiment: 'Experiment 6: Connecting Frontend with Backend (Full-Stack Application)',
    message: 'EXP 6 Full-Stack Smart Class Timetable API is running',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/timetables', timetableRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5006;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`EXP 6 Backend running on http://localhost:${PORT}`));
});
