

// models/order.model.js
module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define('orders', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    orderNumber: {
      type: Sequelize.STRING(50),
      unique: true
    },
    status: {
      type: Sequelize.ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled'),
      defaultValue: 'pending'
    },
    subtotal: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    tax: {
      type: Sequelize.DECIMAL(10, 2),
      defaultValue: 0
    },
    shippingCost: {
      type: Sequelize.DECIMAL(10, 2),
      defaultValue: 0
    },
    discount: {
      type: Sequelize.DECIMAL(10, 2),
      defaultValue: 0
    },
    total: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    paymentMethod: {
      type: Sequelize.STRING(50)
    },
    paymentStatus: {
      type: Sequelize.ENUM('pending', 'paid', 'failed', 'refunded'),
      defaultValue: 'pending'
    },
    shippingAddressId: {
      type: Sequelize.INTEGER
    },
    couponId: {
      type: Sequelize.INTEGER
    },
    notes: {
      type: Sequelize.TEXT
    }
  });
  return Order;
};