require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');

const app = express();

// ---------- CORS ----------
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://nexus-spa-frontend.vercel.app', // Tumhara Vercel URL
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true); // Postman/curl
      if (allowedOrigins.includes(origin)) return cb(null, true);
      console.log('❌ CORS Blocked for:', origin);
      return cb(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

// ---------- BODY PARSERS ----------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---------- HEALTH ----------
app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/', (req, res) => res.json({ message: 'Nexus API running' }));

// ---------- ROUTES ----------
app.use('/api/posts', require('./routes/posts'));
app.use('/api/users', require('./routes/users'));

// ---------- GLOBAL ERROR HANDLER ----------
app.use((err, req, res, next) => {
  console.error('🔥 SERVER ERROR:', err.message);
  res.status(500).json({ error: err.message });
});

// ---------- SERVER START & DB CONNECT ----------
const PORT = process.env.PORT || 5000;

// Pehle DB connect karo, phir listen karo
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();