const { Sequelize } = require('sequelize');
const { Customer, Order } = require('../models');

async function getSummary(tenantId, fromDate, toDate) {
  const where = { tenantId };
  if (fromDate || toDate) {
    where.processedAt = {};
    if (fromDate) where.processedAt[Sequelize.Op.gte] = new Date(fromDate);
    if (toDate) where.processedAt[Sequelize.Op.lte] = new Date(toDate);
  }

  const totalCustomers = await Customer.count({ where: { tenantId } });
  const totalOrders = await Order.count({ where });
  const revenueResult = await Order.findOne({
    where,
    attributes: [[Sequelize.fn('SUM', Sequelize.col('totalPrice')), 'revenue']]
  });

  const totalRevenue = Number(revenueResult?.get('revenue') || 0);

  const ordersByDate = await Order.findAll({
    where,
    attributes: [
      [Sequelize.fn('DATE', Sequelize.col('processedAt')), 'date'],
      [Sequelize.fn('COUNT', Sequelize.col('id')), 'orderCount'],
      [Sequelize.fn('SUM', Sequelize.col('totalPrice')), 'revenue']
    ],
    group: 'date',
    order: [['date', 'ASC']]
  });

  const topCustomers = await Order.findAll({
    where,
    attributes: [
      'customerId',
      [Sequelize.fn('SUM', Sequelize.col('totalPrice')), 'totalSpent']
    ],
    include: [{ model: Customer, attributes: ['firstName', 'lastName', 'email'] }],
    group: 'customerId',
    order: [[Sequelize.literal('totalSpent'), 'DESC']],
    limit: 5
  });

  return {
    totalCustomers,
    totalOrders,
    totalRevenue,
    ordersByDate,
    topCustomers
  };
}

module.exports = { getSummary };
