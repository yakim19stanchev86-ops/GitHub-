/**
 * GitHub- App
 * Main entry point for the application
 */

const AppActivator = require('./activator');

// Create app instance
const app = new AppActivator();

// Activate the application
app.activate();

// Export app status
console.log('📊 App Status:', app.getStatus());

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n⏹️  Shutdown signal received...');
  app.deactivate();
  process.exit(0);
});

// Export for use in other modules
module.exports = app;