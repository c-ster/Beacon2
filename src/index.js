// Beacon 2 - Main Application Entry Point
const express = require('express');
const http = require('http');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const websocketService = require('./services/websocketService');

console.log('Beacon 2 is starting up...');

const app = express();
const server = http.createServer(app);

// Security Middleware
app.use(helmet());
app.use(cors());
app.use(express.json()); // To parse JSON bodies
app.use(morgan('combined')); // Request logging

const PORT = process.env.PORT || 3000;

// API Routes
const apiRoutes = require('./routes/api');
const ingestionRoutes = require('./routes/ingestion');
const personnelRoutes = require('./routes/personnel');
const analyticsRoutes = require('./routes/analytics');
app.use('/api', apiRoutes);
app.use('/api/ingest', ingestionRoutes);
app.use('/api/personnel', personnelRoutes);
app.use('/api/analytics', analyticsRoutes);

// A simple route for the root
app.get('/', (req, res) => {
  res.send('Welcome to Beacon 2 - Military Cyber Security Edition');
});

// Main application logic will go here
const startServer = () => {
  websocketService.init(server);

  server.listen(PORT, () => {
    console.log(`Beacon 2 is running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  });
};

// Start the application
startServer();

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});
