const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Product = sequelize.define('Product', {
    id: { type: DataTypes.BIGINT, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.STRING },
    price: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 }
  });

  return Product;
};
