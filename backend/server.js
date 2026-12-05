require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
const BUILTIN_ORIGINS = [
  'https://expensekeep-frontend.vercel.app',
  'https://expensekeep.onrender.com'
];
const envOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(o => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);
const allowedOrigins = new Set([...BUILTIN_ORIGINS, ...envOrigins]);
const allowLocalhost = envOrigins.some(o => /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o));

app.use(cors({
  origin(origin, callback) {
    const normalized = origin ? origin.replace(/\/+$/, '') : '';
    const isLocalOrigin = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(normalized);
    // Allow non-browser clients (no Origin), all origins when ALLOWED_ORIGINS is unset, or built-in/listed/localhost origins
    if (!origin || envOrigins.length === 0 || allowedOrigins.has(normalized) || (allowLocalhost && isLocalOrigin)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  }
})); // Enable CORS for allowed web origins and Android app
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Serve the web app (frontend folder) from the same server
app.use(express.static(path.join(__dirname, '../frontend')));

// Health check (reports database state)
app.get('/api/health', (req, res) => res.json({ success: true, db: require('mongoose').connection.readyState === 1, time: new Date().toISOString() }));

// Friendly error instead of a 10-second hang when MongoDB is not connected
app.use('/api', (req, res, next) => require('mongoose').connection.readyState === 1 ? next() : res.status(503).json({
  success: false, error: 'Database not connected. Check MONGODB_URI in backend/.env, your internet / Atlas IP access, then restart the server.' }));

// Routes
app.use('/api/notes', require('./routes/noteRoutes'));
app.use('/api', require('./routes/expenseRoutes'));

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found'
  });
});

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  const { purgeExpired } = require('./controllers/noteController');
  const os = require('os');
  const lanIps = Object.values(os.networkInterfaces()).flat()
    .filter(i => i && i.family === 'IPv4' && !i.internal).map(i => i.address);
  setTimeout(purgeExpired, 5000); setInterval(purgeExpired, 6 * 3600 * 1000);   // empty 30-day-old Bin items
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('  Expense Tracker API Server');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`  ✓ Server: http://localhost:${PORT}`);
  lanIps.forEach(ip => console.log(`  ✓ Mobile (same Wi-Fi): http://${ip}:${PORT}`));
  console.log(`  ✓ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`  ✓ Open the app: http://localhost:${PORT}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
});

module.exports = app;
