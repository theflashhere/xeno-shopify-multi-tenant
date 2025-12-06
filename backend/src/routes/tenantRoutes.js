const express = require('express');
const { Tenant, ShopifyStore } = require('../models');
const auth = require('../middleware/auth');
const tenantContext = require('../middleware/tenantContext');

const router = express.Router();

// GET /api/tenant/me
router.get('/me', auth, tenantContext, async (req, res) => {
  const tenant = await Tenant.findByPk(req.tenantId);
  res.json(tenant);
});

// POST /api/tenant/shopify
router.post('/shopify', auth, tenantContext, async (req, res) => {
  const { shopDomain, accessToken } = req.body;
  try {
    let store = await ShopifyStore.findOne({ where: { tenantId: req.tenantId } });
    if (store) {
      store.shopDomain = shopDomain;
      store.accessToken = accessToken;
      await store.save();
    } else {
      store = await ShopifyStore.create({
        tenantId: req.tenantId,
        shopDomain,
        accessToken
      });
    }
    res.json(store);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to save Shopify config' });
  }
});

module.exports = router;
