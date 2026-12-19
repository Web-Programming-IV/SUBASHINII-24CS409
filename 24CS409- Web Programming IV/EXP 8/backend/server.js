const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { Timetable, DAYS_OF_WEEK } = require('./models/Timetable');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5008;

app.use(cors());
app.use(express.json());

const DAY_ORDER = DAYS_OF_WEEK.reduce((acc, d, i) => ({ ...acc, [d]: i }), {});
const escapeRegex = (v) => String(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    experiment: 'Experiment 8: Integrating MongoDB with React for Data Display',
    message: 'Connected to MongoDB Atlas for React data display',
  });
});

// Fetch filtered & sorted timetable documents from MongoDB Atlas
app.get('/api/timetables', async (req, res, next) => {
  try {
    const { day, department, semester, search } = req.query;
    const filter = {};
    if (day && DAYS_OF_WEEK.includes(day)) filter.day = day;
    if (department?.trim()) filter.department = new RegExp(`^${escapeRegex(department.trim())}$`, 'i');
    if (semester?.trim()) filter.semester = new RegExp(`^${escapeRegex(semester.trim())}$`, 'i');
    if (search?.trim()) {
      const rx = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ subjectCode: rx }, { subjectName: rx }, { facultyName: rx }, { roomNumber: rx }];
    }

    const records = await Timetable.find(filter).lean();
    records.sort((a, b) => (DAY_ORDER[a.day] ?? 99) - (DAY_ORDER[b.day] ?? 99) || a.startTime.localeCompare(b.startTime));

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (err) {
    next(err);
  }
});

app.use((err, req, res, next) => {
  res.status(500).json({ success: false, message: err.message || 'Server error' });
});

connectDB().then(() => {
  app.listen(PORT, () => console.log(`EXP 8 MongoDB Display API running on http://localhost:${PORT}`));
});
