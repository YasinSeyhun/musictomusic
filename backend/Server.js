// ============================================
// SERVER.JS - Music Transfer Backend
// ============================================

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Import Routes
const spotifyRoutes = require('./routes/spotify.routes');
const youtubeRoutes = require('./routes/youtube.routes');
const appleRoutes = require('./routes/apple.routes');
const soundcloudRoutes = require('./routes/soundcloud.routes');
const deezerRoutes = require('./routes/deezer.routes');

// Import Config
const corsOptions = require('./config/corsOptions');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors(corsOptions));
// Handle preflight requests explicitly
// app.options('*', cors(corsOptions));
app.use(express.json());

// ============================================
// ROUTES
// ============================================

app.use('/api/spotify', spotifyRoutes);
app.use('/api/youtube', youtubeRoutes);
app.use('/api/apple', appleRoutes);
app.use('/api/soundcloud', soundcloudRoutes);
app.use('/api/deezer', deezerRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// ============================================
// START SERVER
// ============================================

// Vercel export vs Local start
if (process.env.VERCEL !== '1') {
  app.listen(PORT, () => {
    console.log(`
    🎵 Music Transfer API Server
    ============================
    Port: ${PORT}
    Environment: ${process.env.NODE_ENV || 'development'}
    Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'}
    
    Ready to accept requests!
    `);
  });
}

module.exports = app;