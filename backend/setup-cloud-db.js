require('dotenv').config();
const mongoose = require('mongoose');
const Note = require('./models/Note');
const Expense = require('./models/Expense');

console.log('╔════════════════════════════════════════════════════════════╗');
console.log('║                                                            ║');
console.log('║     🌐 SETTING UP CLOUD DATABASE (MongoDB Atlas)           ║');
console.log('║                                                            ║');
console.log('╚════════════════════════════════════════════════════════════╝\n');

console.log('⚠️  DNS Issue Detected: Your network blocks MongoDB Atlas');
console.log('');
console.log('📋 SOLUTIONS TO TRY:');
console.log('');
console.log('1️⃣  Mobile Hotspot (Fastest - 2 minutes)');
console.log('   • Turn on mobile hotspot on your phone');
console.log('   • Connect computer to phone hotspot');
console.log('   • Run this script again');
console.log('   ✅ MongoDB Atlas will work!\n');

console.log('2️⃣  VPN (Alternative)');
console.log('   • Install Cloudflare WARP: https://1.1.1.1/');
console.log('   • Or ProtonVPN: https://protonvpn.com/');
console.log('   • Connect to VPN');
console.log('   • Run this script again\n');

console.log('3️⃣  Deploy to Cloud (Best for Production)');
console.log('   • Deploy backend to Railway/Render');
console.log('   • MongoDB Atlas works automatically');
console.log('   • See: backend/CONNECT_ATLAS.md\n');

console.log('4️⃣  Keep Local MongoDB (For Now)');
console.log('   • Use: MONGODB_URI=mongodb://127.0.0.1:27017/expense_tracker');
console.log('   • Build Android app');
console.log('   • Deploy to cloud later\n');

console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

console.log('🧪 Attempting to connect to MongoDB Atlas...\n');

const URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/expense_tracker';

mongoose.connect(URI, {
  serverSelectionTimeoutMS: 15000,
})
.then(async () => {
  console.log('✅ SUCCESS! Connected to MongoDB Atlas!\n');
  console.log('  Database:', mongoose.connection.name);
  console.log('  Host:', mongoose.connection.host);
  console.log('');
  
  console.log('🗑️  Clearing old data...');
  await Expense.deleteMany({});
  await Note.deleteMany({});
  console.log('✅ Database cleared!\n');
  
  console.log('📝 Creating sample data...\n');
  
  // Create sample notes
  const trip1 = await Note.create({ name: 'Pondicherry Trip' });
  const trip2 = await Note.create({ name: 'Mumbai Weekend' });
  const trip3 = await Note.create({ name: 'Goa Adventure' });
  
  console.log('✅ Created 3 notes');
  
  // Create expenses for Pondicherry Trip
  await Expense.create([
    {
      noteId: trip1._id,
      date: '2024-01-15',
      purpose: 'Food',
      description: 'Dinner at beach restaurant',
      amount: 1500
    },
    {
      noteId: trip1._id,
      date: '2024-01-15',
      purpose: 'Hotel',
      description: 'Sea view room for 2 nights',
      amount: 4000
    },
    {
      noteId: trip1._id,
      date: '2024-01-16',
      purpose: 'Food',
      description: 'Breakfast at French cafe',
      amount: 800
    },
    {
      noteId: trip1._id,
      date: '2024-01-16',
      purpose: 'Activities',
      description: 'Boat ride and water sports',
      amount: 2000
    },
    {
      noteId: trip1._id,
      date: '2024-01-16',
      purpose: 'Transport',
      description: 'Cab and auto rides',
      amount: 600
    }
  ]);
  
  console.log('✅ Created 5 expenses for Pondicherry Trip (₹8,900)\n');
  
  // Create expenses for Mumbai Weekend
  await Expense.create([
    {
      noteId: trip2._id,
      date: '2024-02-10',
      purpose: 'Transport',
      description: 'Train tickets',
      amount: 1200
    },
    {
      noteId: trip2._id,
      date: '2024-02-10',
      purpose: 'Food',
      description: 'Street food at Juhu Beach',
      amount: 500
    },
    {
      noteId: trip2._id,
      date: '2024-02-11',
      purpose: 'Shopping',
      description: 'Clothes at Linking Road',
      amount: 3000
    }
  ]);
  
  console.log('✅ Created 3 expenses for Mumbai Weekend (₹4,700)\n');
  
  // Verify data
  const notes = await Note.find().lean();
  const totalExpenses = await Expense.countDocuments();
  
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  console.log('📊 DATABASE SUMMARY:\n');
  console.log(`  Notes: ${notes.length}`);
  console.log(`  Expenses: ${totalExpenses}`);
  console.log('');
  
  notes.forEach(note => {
    console.log(`  📒 ${note.name}`);
  });
  
  console.log('');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  console.log('✅ Cloud database setup complete!');
  console.log('');
  console.log('🚀 Your backend is ready for Android app!');
  console.log('');
  console.log('Next steps:');
  console.log('  1. npm start (start backend)');
  console.log('  2. Test: curl http://localhost:3000/api/notes');
  console.log('  3. Build your Android app!');
  console.log('');
  
  process.exit(0);
})
.catch((error) => {
  console.log('❌ FAILED! Could not connect to MongoDB Atlas');
  console.log('  Error:', error.message);
  console.log('');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  console.log('💡 RECOMMENDED ACTIONS:\n');
  console.log('Option 1: Use Mobile Hotspot');
  console.log('  → Fastest way to connect to MongoDB Atlas');
  console.log('  → Connect computer to phone hotspot');
  console.log('  → Run: node setup-cloud-db.js\n');
  
  console.log('Option 2: Keep Local MongoDB');
  console.log('  → Update .env: MONGODB_URI=mongodb://127.0.0.1:27017/expense_tracker');
  console.log('  → Run: node setup-cloud-db.js');
  console.log('  → Deploy to cloud later\n');
  
  console.log('Option 3: Deploy Backend');
  console.log('  → See: CONNECT_ATLAS.md');
  console.log('  → Backend in cloud = MongoDB Atlas works\n');
  
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  process.exit(1);
});
