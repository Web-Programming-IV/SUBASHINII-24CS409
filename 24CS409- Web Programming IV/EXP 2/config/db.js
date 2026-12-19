const dns = require('dns');
const mongoose = require('mongoose');

// Fallback to public DNS if Node c-ares resolver reports only loopback
const configureDnsFallback = () => {
  const servers = dns.getServers();
  const hasOnlyLoopback =
    servers.length === 0 ||
    servers.every((server) => server === '127.0.0.1' || server === '::1');
  if (hasOnlyLoopback) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
};

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri || mongoUri.includes('<username>') || mongoUri.includes('<password>')) {
    console.error('Please configure a valid MONGO_URI in .env');
    process.exit(1);
  }

  configureDnsFallback();

  try {
    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
