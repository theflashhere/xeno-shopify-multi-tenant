const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Tenant = sequelize.define('Tenant', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    identifier: {
      // slug or unique code per tenant
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    }
  });

  return Tenant;
};
