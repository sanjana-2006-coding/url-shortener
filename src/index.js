// src/index.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');
const healthRoute = require('./routes/health');
const urlRoutes = require('./routes/url');

const app = express();
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '..', 'public')));

// API
app.use('/health', healthRoute);
app.use('/api', urlRoutes);

// Mount same urlRoutes at root so GET /:id works (redirects)
app.use('/', urlRoutes);

// Fallback to index.html for any non-API route
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

const PORT = process.env.PORT || 4000;
connectDB()
  .then(() => app.listen(PORT, ()=> console.log(`Server running on ${PORT}`)))
  .catch(err => {
    console.error('DB connection failed', err);
    process.exit(1);
  });
