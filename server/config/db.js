const mongoose = require('mongoose');

let mongoMemoryServer = null;

const connectDB = async () => {
  try {
    let mongoUri = process.env.MONGODB_URI;

    // If explicit local uri provided and not specifically forcing memory db, try connecting
    if (mongoUri && process.env.USE_MEMORY_DB !== 'true') {
      try {
        const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2500 });
        console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
        return conn;
      } catch (e) {
        console.warn(`Connecting to ${mongoUri} failed (${e.message}). Falling back to MongoMemoryServer...`);
      }
    }

    // Launch MongoMemoryServer with extended startup timeout
    const { MongoMemoryServer } = require('mongodb-memory-server');
    if (!mongoMemoryServer) {
      mongoMemoryServer = await MongoMemoryServer.create({
        instance: {
          dbName: 'fittrack',
          launchTimeout: 30000,
        },
      });
    }

    const uri = mongoMemoryServer.getUri();
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB (MongoMemoryServer) Connected: ${uri}`);
    return conn;
  } catch (error) {
    console.error('Fatal: Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongoMemoryServer) {
    await mongoMemoryServer.stop();
  }
};

module.exports = { connectDB, disconnectDB };
