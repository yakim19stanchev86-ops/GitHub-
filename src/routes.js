/**
 * GitHub- App
 * API Routes Configuration
 */

const express = require('express');
const router = express.Router();
const JokeGenerator = require('./jokeGenerator');

// Initialize joke generator
const jokeGen = new JokeGenerator();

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
      info: '/api/info',
      joke: '/api/joke',
      jokes: '/api/jokes?count=5'
    }
  });
});

/**
 * Get a single random joke
 * @route GET /api/joke
 */
router.get('/api/joke', async (req, res) => {
  try {
    const joke = await jokeGen.getRandomJoke();
    res.json(joke);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to generate joke',
      message: error.message
    });
  }
});

/**
 * Get multiple random jokes
 * @route GET /api/jokes
 * @query {number} count - Number of jokes (default: 5, max: 20)
 */
router.get('/api/jokes', async (req, res) => {
  try {
    let count = parseInt(req.query.count) || 5;
    
    // Limit maximum jokes
    if (count > 20) count = 20;
    if (count < 1) count = 1;
    
    const jokes = await jokeGen.getMultipleJokes(count);
    
    res.json({
      success: true,
      count: jokes.length,
      jokes: jokes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to generate jokes',
      message: error.message
    });
  }
});

/**
 * Welcome endpoint
 */
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to GitHub- App! 🚀',
    description: 'A modern interactive application with joke generator',
    endpoints: {
      health: '/health',
      status: '/status',
      api_info: '/api/info',
      random_joke: '/api/joke',
      multiple_jokes: '/api/jokes?count=5'
    },
    example: 'Try /api/joke to get a random joke!'
  });
});

module.exports = router;
