const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic health-check route
app.get('/', (req, res) => {
  res.json({ message: 'TaskFlow API is running' });
});

// Task API routes
app.use('/api/tasks', taskRoutes);

// Connect to MongoDB before starting the Express server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
