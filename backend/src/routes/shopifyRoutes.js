const express = require('express');
const auth = require('../middleware/auth');
const tenantContext = require('../middleware/tenantContext');
const { syncAll } = require('../services/shopifyService');

const router = express.Router();

// POST /api/shopify/sync-now
router.post('/sync-now', auth, tenantContext, async (req, res) => {
  try {
    await syncAll(req.tenantId);
    res.json({ message: 'Sync triggered' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Sync failed' });
  }
});

module.exports = router;
