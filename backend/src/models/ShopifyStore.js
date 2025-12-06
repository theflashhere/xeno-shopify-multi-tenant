const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const ShopifyStore = sequelize.define('ShopifyStore', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    shopDomain: { type: DataTypes.STRING, allowNull: false },
    accessToken: { type: DataTypes.STRING, allowNull: false },
    lastSyncedAt: { type: DataTypes.DATE, allowNull: true }
  });

  return ShopifyStore;
};
