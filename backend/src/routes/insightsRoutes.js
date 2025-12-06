const express = require('express');
const auth = require('../middleware/auth');
const tenantContext = require('../middleware/tenantContext');
const { getSummary } = require('../services/insightsService');

const router = express.Router();

// GET /api/insights/summary?from=YYYY-MM-DD&to=YYYY-MM-DD
router.get('/summary', auth, tenantContext, async (req, res) => {
  try {
    const { from, to } = req.query;
    const data = await getSummary(req.tenantId, from, to);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch insights' });
  }
});

module.exports = router;
