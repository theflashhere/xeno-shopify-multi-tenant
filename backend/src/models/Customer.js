const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Customer = sequelize.define('Customer', {
    id: { type: DataTypes.BIGINT, primaryKey: true },
    email: { type: DataTypes.STRING },
    firstName: { type: DataTypes.STRING },
    lastName: { type: DataTypes.STRING },
    totalSpent: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 }
  });

  return Customer;
};
