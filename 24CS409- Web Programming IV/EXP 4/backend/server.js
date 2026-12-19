const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5004;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'EXP 4 JWT Auth API running' });
});

app.use('/api/auth', authRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({ success: false, message: err.message || 'Server error' });
});

connectDB().then(() => {
  app.listen(PORT, () => console.log(`EXP 4 Auth Server running on http://localhost:${PORT}`));
});
