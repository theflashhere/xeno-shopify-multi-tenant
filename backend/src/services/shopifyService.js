const axios = require('axios');
const {
  ShopifyStore,
  Customer,
  Product,
  Order,
  OrderItem
} = require('../models');
require('dotenv').config();

async function buildClient(tenantId) {
  const store = await ShopifyStore.findOne({ where: { tenantId } });
  if (!store) throw new Error('Shopify not configured for tenant');
  const baseURL = `https://${store.shopDomain}/admin/api/${process.env.SHOPIFY_API_VERSION}`;
  const client = axios.create({
    baseURL,
    headers: {
      'X-Shopify-Access-Token': store.accessToken,
      'Content-Type': 'application/json'
    }
  });
  return { client, store };
}

async function syncCustomers(tenantId) {
  const { client } = await buildClient(tenantId);
  const res = await client.get('/customers.json?limit=250');
  const customers = res.data.customers || [];
  for (const c of customers) {
    await Customer.upsert({
      id: c.id,
      email: c.email,
      firstName: c.first_name,
      lastName: c.last_name,
      totalSpent: c.total_spent,
      tenantId
    });
  }
}

async function syncProducts(tenantId) {
  const { client } = await buildClient(tenantId);
  const res = await client.get('/products.json?limit=250');
  const products = res.data.products || [];
  for (const p of products) {
    const variant = p.variants[0] || {};
    await Product.upsert({
      id: p.id,
      title: p.title,
      status: p.status,
      price: variant.price || 0,
      tenantId
    });
  }
}

async function syncOrders(tenantId) {
  const { client } = await buildClient(tenantId);
  const res = await client.get('/orders.json?limit=250&status=any');
  const orders = res.data.orders || [];

  for (const o of orders) {
    await Order.upsert({
      id: o.id,
      orderNumber: o.name,
      totalPrice: o.total_price,
      currency: o.currency,
      processedAt: o.processed_at,
      tenantId,
      customerId: o.customer ? o.customer.id : null
    });

    if (o.line_items && o.line_items.length) {
      for (const li of o.line_items) {
        await OrderItem.create({
          orderId: o.id,
          productId: li.product_id,
          quantity: li.quantity,
          price: li.price
        });
      }
    }
  }
}

async function syncAll(tenantId) {
  await syncCustomers(tenantId);
  await syncProducts(tenantId);
  await syncOrders(tenantId);
}

module.exports = {
  syncAll,
  syncCustomers,
  syncProducts,
  syncOrders
};
