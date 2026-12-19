const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const analyticsRoutes = require('./routes/analyticsRoutes');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5009;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    experiment: 'Experiment 9: Advanced Data Operations with MongoDB',
    message: 'MongoDB Aggregation, Indexing & Pagination API running',
  });
});

app.use('/api/analytics', analyticsRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({ success: false, message: err.message || 'Server error' });
});

connectDB().then(() => {
  app.listen(PORT, () => console.log(`EXP 9 Advanced MongoDB API running on http://localhost:${PORT}`));
});
