
// models/coupon.model.js
module.exports = (sequelize, Sequelize) => {
  const Coupon = sequelize.define('coupons', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    code: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.TEXT
    },
    discountType: {
      type: Sequelize.ENUM('percentage', 'fixed'),
      allowNull: false
    },
    discountValue: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    minPurchase: {
      type: Sequelize.DECIMAL(10, 2),
      defaultValue: 0
    },
    maxDiscount: {
      type: Sequelize.DECIMAL(10, 2)
    },
    usageLimit: {
      type: Sequelize.INTEGER
    },
    usageCount: {
      type: Sequelize.INTEGER,
      defaultValue: 0
    },
    startDate: {
      type: Sequelize.DATE
    },
    endDate: {
      type: Sequelize.DATE
    },
    isActive: {
      type: Sequelize.BOOLEAN,
      defaultValue: true
    }
  });
  return Coupon;
};