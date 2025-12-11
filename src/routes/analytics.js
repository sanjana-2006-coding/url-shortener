// src/routes/analytics.js
const express = require('express');
const router = express.Router();
const Url = require('../models/Url');
const ClickLog = require('../models/ClickLog');
const mongoose = require('mongoose');

/**
 * GET /analytics/:id
 * existing single-url analytics (already present)
 */

/**
 * GET /analytics/chart/:id?days=7
 * returns: { meta: {...}, series: [{ date: 'YYYY-MM-DD', count: N }, ...] }
 */
router.get('/chart/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const days = parseInt(req.query.days || '7', 10);

    const urlDoc = await Url.findOne({ $or: [{ shortId: id }, { customAlias: id }] });
    if (!urlDoc) return res.status(404).json({ error: 'Short URL not found' });

    // compute date range
    const end = new Date();
    end.setHours(23,59,59,999);
    const start = new Date(end);
    start.setDate(start.getDate() - (days - 1));
    start.setHours(0,0,0,0);

    // aggregation: group by day
    const agg = await ClickLog.aggregate([
      { $match: { url: urlDoc._id, createdAt: { $gte: start, $lte: end } } },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt", timezone: "UTC" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // build full series including zeros for missing days
    const series = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const key = d.toISOString().slice(0,10);
      const found = agg.find(x => x._id === key);
      series.push({ date: key, count: found ? found.count : 0 });
    }

    const meta = {
      shortId: urlDoc.shortId,
      longUrl: urlDoc.longUrl,
      createdAt: urlDoc.createdAt,
      clickCount: urlDoc.clickCount
    };

    return res.json({ meta, series });
  } catch (err) {
    console.error("Analytics chart error:", err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
