// models/wishlist.model.js
module.exports = (sequelize, Sequelize) => {
  const Wishlist = sequelize.define('wishlists', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    productId: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  });
  return Wishlist;
};