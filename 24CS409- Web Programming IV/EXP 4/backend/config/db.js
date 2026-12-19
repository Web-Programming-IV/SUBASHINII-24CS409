const dns = require('dns');
const mongoose = require('mongoose');

const configureDnsFallback = () => {
  const servers = dns.getServers();
  const hasOnlyLoopback =
    servers.length === 0 ||
    servers.every((s) => s === '127.0.0.1' || s === '::1');
  if (hasOnlyLoopback) dns.setServers(['8.8.8.8', '1.1.1.1']);
};

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri || mongoUri.includes('<username>') || mongoUri.includes('<password>')) {
    console.error('Please set a valid MONGO_URI in .env');
    process.exit(1);
  }
  configureDnsFallback();
  const conn = await mongoose.connect(mongoUri);
  console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
};

module.exports = connectDB;
