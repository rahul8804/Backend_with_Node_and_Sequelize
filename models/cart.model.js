const Sequelize = require('sequelize');
// models/cart.model.js
module.exports = (sequelize, Sequelize) => {
  const Cart = sequelize.define('carts', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      unique: true
    }
  });
  return Cart;
};