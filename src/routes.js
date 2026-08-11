/**
 * GitHub- App
 * API Routes Configuration
 */

const express = require('express');
const router = express.Router();

/**
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

/**
 * Status endpoint
 */
router.get('/status', (req, res) => {
  res.json({
    app: 'GitHub-',
    version: '1.0.0',
    active: true,
    message: 'Активирайте - Application is active and running'
  });
});

/**
 * API info endpoint
 */
router.get('/api/info', (req, res) => {
  res.json({
    name: 'GitHub- App',
    description: 'A modern interactive application with GitHub integration',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      status: '/status',
      info: '/api/info'
    }
  });
});

module.exports = router;