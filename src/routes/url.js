// src/routes/url.js
const express = require('express');
const Url = require('../models/Url');
const { randomShortId } = require('../utils/generator'); // keep your generator util
const router = express.Router();

/* helper to validate URL */
function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch (e) {
    return false;
  }
}

/* POST /api/shorten */
router.post('/shorten', async (req, res) => {
  try {
    const { longUrl, customAlias } = req.body;
    if (!longUrl || !isValidUrl(longUrl)) {
      return res.status(400).json({ error: 'Invalid or missing longUrl' });
    }

    // if customAlias provided -> check collisions
    if (customAlias && String(customAlias).trim().length > 0) {
      const existing = await Url.findOne({ $or: [{ customAlias: customAlias.trim() }, { shortId: customAlias.trim() }] });
      if (existing) return res.status(409).json({ error: 'customAlias already in use' });
    }

    // try to reuse existing record for same longUrl only if no customAlias requested
    if (!customAlias) {
      const existing = await Url.findOne({ longUrl, customAlias: { $exists: false } });
      if (existing) {
        return res.status(200).json({
          shortId: existing.shortId,
          shortUrl: `${process.env.BASE_URL || 'http://localhost:4000'}/${existing.shortId}`,
          longUrl: existing.longUrl
        });
      }
    }

    // generate unique shortId (retry on collision)
    let shortId = customAlias && customAlias.trim() ? customAlias.trim() : randomShortId(7);
    let attempts = 0;
    while (attempts < 5) {
      const conflict = await Url.findOne({ $or: [{ shortId }, { customAlias: shortId }] });
      if (!conflict) break;
      shortId = randomShortId(7);
      attempts++;
    }
    if (attempts === 5) return res.status(500).json({ error: 'Could not generate unique shortId' });

    // build payload WITHOUT customAlias if not provided (important!)
    const payload = { shortId, longUrl };
    if (customAlias && String(customAlias).trim().length > 0) payload.customAlias = customAlias.trim();

    const urlDoc = new Url(payload);
    await urlDoc.save();

    return res.status(201).json({
      shortId: urlDoc.shortId,
      shortUrl: `${process.env.BASE_URL || 'http://localhost:4000'}/${urlDoc.shortId}`,
      longUrl: urlDoc.longUrl
    });
  } catch (err) {
    console.error('POST /api/shorten error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

/* GET /:id -> redirect */
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const urlDoc = await Url.findOne({ $or: [{ shortId: id }, { customAlias: id }] });
    if (!urlDoc) return res.status(404).send('Not found');

    // update click count and lastAccessedAt (non-critical)
    urlDoc.clickCount = (urlDoc.clickCount || 0) + 1;
    urlDoc.lastAccessedAt = new Date();
    await urlDoc.save().catch(()=>{}); // don't fail redirect for save errors

    return res.redirect(urlDoc.longUrl);
  } catch (err) {
    console.error('GET /:id error', err);
    return res.status(500).send('Server error');
  }
});

module.exports = router;
