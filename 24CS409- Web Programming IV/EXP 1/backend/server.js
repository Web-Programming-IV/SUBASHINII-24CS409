// Import Express framework to build the web server and API routes
const express = require('express');

// Import CORS middleware so the React frontend can communicate with this backend
const cors = require('cors');

// Initialize the Express application
const app = express();

// Define the port number (uses 5001 by default so it won't clash with port 5000)
const PORT = process.env.PORT || 5001;

// Enable CORS for cross-origin requests from the React frontend
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Root route to confirm the Express server is alive
app.get('/', (req, res) => {
  res.send('Express.js + Node.js Backend Server is running for Experiment 1!');
});

// API endpoint that sends a welcome message and MERN overview to React
app.get('/api/welcome', (req, res) => {
  res.status(200).json({
    success: true,
    message:
      'Welcome to Smart Class Timetable Management (MERN Stack) — Connected to Express.js & Node.js Backend!',
    mernOverview: [
      {
        letter: 'M',
        name: 'MongoDB',
        role: 'NoSQL document database that stores data as flexible JSON-like (BSON) documents.',
      },
      {
        letter: 'E',
        name: 'Express.js',
        role: 'Minimal Node.js web framework used to define REST API routes and middleware.',
      },
      {
        letter: 'R',
        name: 'React.js',
        role: 'Component-based JavaScript library for building interactive user interfaces.',
      },
      {
        letter: 'N',
        name: 'Node.js',
        role: 'Server-side JavaScript runtime environment that executes backend code.',
      },
    ],
    timestamp: new Date().toLocaleString(),
  });
});

// Start listening for incoming HTTP requests
app.listen(PORT, () => {
  console.log(`EXP 1 Backend Server running at http://localhost:${PORT}`);
});
