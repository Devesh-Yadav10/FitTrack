require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    // Auto-seed full demonstration dataset if Demo User does not exist
    const User = require('./models/User');
    const demo = await User.findOne({ email: 'demo.fittrack@example.com' });
    if (!demo) {
      console.log('Seeding initial demonstration user, goals, workouts & exercises...');
      const { seedFullDatabase } = require('./seeds/seedData');
      await seedFullDatabase();
    }

    const server = app.listen(PORT, () => {
      console.log(`===============================================`);
      console.log(`  FitTrack Server running in ${process.env.NODE_ENV || 'development'} mode`);
      console.log(`  Port: http://localhost:${PORT}`);
      console.log(`  Health Check: http://localhost:${PORT}/api/health`);
      console.log(`===============================================`);
    });

    return server;
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = { startServer };
