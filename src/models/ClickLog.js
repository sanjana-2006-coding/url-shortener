// src/models/ClickLog.js
const mongoose = require('mongoose');

const ClickLogSchema = new mongoose.Schema({
  url: { type: mongoose.Schema.Types.ObjectId, ref: 'Url', required: true },
  shortId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, index: true }
}, { timestamps: false });

module.exports = mongoose.model('ClickLog', ClickLogSchema);
