const Sequelize = require('sequelize');



// models/address.model.js
module.exports = (sequelize, Sequelize) => {
  const Address = sequelize.define('addresses', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    fullName: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    addressLine1: {
      type: Sequelize.STRING(255),
      allowNull: false
    },
    addressLine2: {
      type: Sequelize.STRING(255)
    },
    city: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    state: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    postalCode: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    country: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    isDefault: {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    }
  });
  return Address;
};
