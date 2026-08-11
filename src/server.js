/**
 * GitHub- App
 * Express Server Setup
 */

const express = require('express');
const routes = require('./routes');

class Server {
  constructor(port = 3000) {
    this.app = express();
    this.port = port;
  }

  /**
   * Initialize and start the server
   */
  start() {
    // Middleware
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    // Routes
    this.app.use('/', routes);

    // Error handling middleware
    this.app.use((err, req, res, next) => {
      console.error('❌ Error:', err.message);
      res.status(500).json({
        success: false,
        error: 'Internal Server Error',
        message: err.message
      });
    });

    // 404 handler
    this.app.use((req, res) => {
      res.status(404).json({
        success: false,
        error: 'Not Found',
        message: `Endpoint ${req.path} not found`,
        availableEndpoints: {
          home: '/',
          health: '/health',
          status: '/status',
          joke: '/api/joke',
          jokes: '/api/jokes?count=5'
        }
      });
    });

    // Start listening
    this.app.listen(this.port, () => {
      console.log(`\n🌍 Server running on http://localhost:${this.port}`);
      console.log(`📝 Try: http://localhost:${this.port}/api/joke`);
      console.log(`😂 Try: http://localhost:${this.port}/api/jokes?count=3\n`);
    });
  }
}

module.exports = Server;
