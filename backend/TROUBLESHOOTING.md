# Troubleshooting Guide

## MongoDB Connection Issues

### Error: `querySrv ECONNREFUSED _mongodb._tcp.expensetracker.0d5b2za.mongodb.net`

This error indicates that the MongoDB Atlas cluster cannot be reached. Here are the solutions:

#### Solution 1: Check MongoDB Atlas Network Access

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Navigate to **Network Access** (left sidebar)
3. Click **Add IP Address**
4. Click **Allow Access from Anywhere** (for development)
5. Confirm and save

#### Solution 2: Verify Connection String

Your connection string should include the database name:
```
mongodb+srv://username:password@cluster.mongodb.net/database_name?retryWrites=true&w=majority
```

Check your `.env` file:
```env
MONGODB_URI=mongodb+srv://vardhankvdev_db_user:UK7Cb9eCCpnLxMCM@expensetracker.0d5b2za.mongodb.net/expense_tracker?retryWrites=true&w=majority
```

#### Solution 3: Test MongoDB Connection

**Option A - Using MongoDB Compass:**
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Use your connection string to connect
3. If it connects, the issue is with your Node.js setup
4. If it doesn't connect, the issue is with MongoDB Atlas

**Option B - Using mongosh:**
```bash
mongosh "mongodb+srv://vardhankvdev_db_user:UK7Cb9eCCpnLxMCM@expensetracker.0d5b2za.mongodb.net/expense_tracker"
```

#### Solution 4: Use Local MongoDB (Fallback)

If you have MongoDB installed locally:

1. Install MongoDB Community Edition from [mongodb.com/download](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   ```bash
   # Windows (as Administrator)
   net start MongoDB
   ```
3. Update `.env`:
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/expense_tracker
   PORT=3000
   ```

#### Solution 5: Check Firewall/Antivirus

- Temporarily disable firewall/antivirus
- Check if your ISP/network blocks MongoDB Atlas connections
- Try using a VPN or different network

#### Solution 6: DNS Issues

The error suggests DNS resolution failure. Try:
1. Flush DNS cache:
   ```bash
   ipconfig /flushdns
   ```
2. Change DNS servers to Google DNS (8.8.8.8, 8.8.4.4)
3. Restart your computer

---

## API Testing Without Database

You can test if the Express server is working without MongoDB:

1. Comment out the database connection in `server.js`:
   ```javascript
   // connectDB();
   ```

2. Test the health endpoint:
   ```bash
   curl http://localhost:3000/api/health
   ```

---

## Port Already in Use

If you get `EADDRINUSE` error:

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Or change the port in `.env`:
```env
PORT=3001
```

---

## Module Not Found Errors

If you get "Cannot find module" errors:

```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

---

## CORS Issues from Android

If your Android app gets CORS errors:

1. Check that CORS is enabled in `server.js`:
   ```javascript
   app.use(cors());
   ```

2. For production, specify origins:
   ```javascript
   app.use(cors({
     origin: ['http://localhost:8080', 'http://192.168.1.100:3000']
   }));
   ```

---

## Android Can't Connect to API

**Using Android Emulator:**
- Use `http://10.0.2.2:3000` instead of `localhost:3000`

**Using Real Device:**
1. Find your computer's local IP:
   ```bash
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)
2. Use that IP in your Android app:
   ```
   http://192.168.1.100:3000
   ```
3. Make sure both devices are on the same WiFi network
4. Disable Windows Firewall for testing

---

## Need Help?

Check these logs:
- Backend logs: Look at the terminal where server is running
- MongoDB logs: Check MongoDB Atlas UI > Database > Activity
- Network logs: Use browser DevTools Network tab (for web UI)
- Android logs: Use Logcat in Android Studio
