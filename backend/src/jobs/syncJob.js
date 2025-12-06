const cron = require('node-cron');
const { Tenant } = require('../models');
const { syncAll } = require('../services/shopifyService');

// Run every hour
function startSyncJob() {
  cron.schedule('0 * * * *', async () => {
    console.log('Running scheduled Shopify sync...');
    const tenants = await Tenant.findAll();
    for (const t of tenants) {
      try {
        await syncAll(t.id);
      } catch (err) {
        console.error(`Sync failed for tenant ${t.id}:`, err.message);
      }
    }
  });
}

module.exports = { startSyncJob };
