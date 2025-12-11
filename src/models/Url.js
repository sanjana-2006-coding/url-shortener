// src/models/Url.js
const mongoose = require('mongoose');

const UrlSchema = new mongoose.Schema({
  shortId: { type: String, required: true, unique: true, index: true },
  longUrl: { type: String, required: true },
  // keep customAlias unique + sparse, but DO NOT set default null
  customAlias: {
    type: String,
    unique: true,
    sparse: true
  },
  clickCount: { type: Number, default: 0 },
  lastAccessedAt: { type: Date, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Url', UrlSchema);
