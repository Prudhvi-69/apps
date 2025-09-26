require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const coursesRouter = require('./routes/courses');

const app = express();
const PORT = process.env.PORT || 8080;

// Connect to database
if (process.env.NODE_ENV !== 'test') {
  connectDB();
}

// Middleware
app.use(cors({
  origin: 'http://localhost:8081'
}));
app.use(express.json());

// Routes
app.use('/api/courses', coursesRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Learning Management API is running' });
});

// Start server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;