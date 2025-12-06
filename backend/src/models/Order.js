const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Order = sequelize.define('Order', {
    id: { type: DataTypes.BIGINT, primaryKey: true },
    orderNumber: { type: DataTypes.STRING },
    totalPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    currency: { type: DataTypes.STRING },
    processedAt: { type: DataTypes.DATE }
  });

  return Order;
};
