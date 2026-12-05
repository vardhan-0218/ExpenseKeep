const dns = require('dns');
const mongoose = require('mongoose');

// FIX for "querySrv ECONNREFUSED": many ISP / router / college DNS servers
// cannot answer the SRV lookup that mongodb+srv:// needs. Node does this
// lookup itself, so we point it at public DNS servers (works on any OS).
const defaultDns = process.env.RENDER ? '' : '8.8.8.8,1.1.1.1';
const DNS_SERVERS = (process.env.DNS_SERVERS ?? defaultDns).split(',').map(s => s.trim()).filter(Boolean);
if (DNS_SERVERS.length) {
  try { dns.setServers(DNS_SERVERS); } catch (e) { console.warn('Could not set DNS servers:', e.message); }
}
if (dns.setDefaultResultOrder) dns.setDefaultResultOrder('ipv4first');

const connectDB = async () => {
  const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/expense_tracker';

  if (URI.includes('<db_password>') || URI.includes('<password>')) {
    console.error('✗ MONGODB_URI in .env still contains the <db_password> placeholder.');
    console.error('  Replace <db_password> (including the < >) with your real database-user password.');
    return;
  }

  try {
    await mongoose.connect(URI, { serverSelectionTimeoutMS: 15000 });
    console.log('✓ MongoDB connected successfully');
    console.log(`  Database: ${mongoose.connection.name}`);
    console.log(`  Host: ${mongoose.connection.host}`);
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error.message);
    const localUri = process.env.LOCAL_MONGODB_URI || 'mongodb://127.0.0.1:27017/expense_tracker';
    const isRemote = !URI.includes('127.0.0.1') && !URI.includes('localhost');
    if (isRemote && /querySrv|ENOTFOUND|ECONNREFUSED|timed out|ReplicaSetNoPrimary/i.test(error.message)) {
      try {
        console.log('↻ Trying local offline MongoDB:', localUri);
        await mongoose.connect(localUri, { serverSelectionTimeoutMS: 2500 });
        console.log('✓ Connected to local offline MongoDB');
        return;
      } catch (localErr) {
        console.warn('  Local MongoDB not available:', localErr.message);
      }
    }
    if (/querySrv|ENOTFOUND|ECONNREFUSED/.test(error.message)) {
      console.error('  -> DNS/network problem. App can still work in browser offline mode and sync later.');
    } else if (/bad auth|Authentication failed/i.test(error.message)) {
      console.error('  -> Wrong username/password. Re-check the Database Access user in Atlas (encode special characters in the password).');
    } else if (/whitelist|IP|Server selection timed out|ReplicaSetNoPrimary/i.test(error.message)) {
      console.error('  -> Atlas > Network Access: add your current IP, or 0.0.0.0/0 for testing.');
    }
    console.error('  The API will start; browser offline cache remains active.');
  }
};

module.exports = connectDB;
