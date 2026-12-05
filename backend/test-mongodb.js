require('dotenv').config();
require('dns').setServers((process.env.DNS_SERVERS || '8.8.8.8,1.1.1.1').split(','));
const mongoose = require('mongoose');

console.log('Testing MongoDB connection...\n');
console.log('MongoDB URI:', process.env.MONGODB_URI?.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'));
console.log('\nAttempting to connect...\n');

const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/expense_tracker';
if (URI.includes('<db_password>')) { console.log('❌ Replace <db_password> in .env with your real password first.'); process.exit(1); }

mongoose.connect(URI, {
  serverSelectionTimeoutMS: 15000,
})
.then(() => {
  console.log('✅ SUCCESS! MongoDB connected successfully!');
  console.log('  Database:', mongoose.connection.name);
  console.log('  Host:', mongoose.connection.host);
  console.log('\nYour backend is ready to use!');
  process.exit(0);
})
.catch((error) => {
  console.log('❌ FAILED! MongoDB connection error:');
  console.log('  Error:', error.message);
  console.log('\n📋 Troubleshooting Steps:');
  console.log('  1. Go to: https://cloud.mongodb.com/');
  console.log('  2. Click: Network Access (left sidebar)');
  console.log('  3. Click: + ADD IP ADDRESS');
  console.log('  4. Click: ALLOW ACCESS FROM ANYWHERE');
  console.log('  5. Click: Confirm');
  console.log('  6. Wait 2-3 minutes');
  console.log('  7. Run this test again: node test-mongodb.js');
  console.log('\n  Alternative: Use local MongoDB');
  console.log('    - Install MongoDB Community Edition');
  console.log('    - Change .env to: MONGODB_URI=mongodb://127.0.0.1:27017/expense_tracker');
  process.exit(1);
});
