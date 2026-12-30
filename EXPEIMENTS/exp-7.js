const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

async function initDb() {
  await mongoose.connect(MONGO_URI);
  const db = mongoose.connection.db;
  await db.createCollection('students').catch(() => {});
  console.log('Connected to studentDB; collection "students" ready.');
  await mongoose.disconnect();
}

initDb().catch(console.error);