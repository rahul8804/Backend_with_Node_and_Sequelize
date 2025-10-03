// models/index.js
const dbConfig = require('../config/database.config');
const Sequelize = require('sequelize');

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  pool: dbConfig.pool
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require('./user.model')(sequelize, Sequelize);
db.Category = require('./category.model')(sequelize, Sequelize);
db.Product = require('./product.model')(sequelize, Sequelize);
db.Cart = require('./cart.model')(sequelize, Sequelize);
db.CartItem = require('./cartItem.model')(sequelize, Sequelize);
db.Order = require('./order.model')(sequelize, Sequelize);
db.OrderItem = require('./orderItem.model')(sequelize, Sequelize);
db.Review = require('./review.model')(sequelize, Sequelize);
db.Wishlist = require('./wishlist.model')(sequelize, Sequelize);
db.Address = require('./address.model')(sequelize, Sequelize);
db.Coupon = require('./coupon.model')(sequelize, Sequelize);

// Define relationships
// User relationships
db.User.hasOne(db.Cart, { foreignKey: 'userId', onDelete: 'CASCADE' });
db.Cart.belongsTo(db.User, { foreignKey: 'userId' });

db.User.hasMany(db.Order, { foreignKey: 'userId', onDelete: 'CASCADE' });
db.Order.belongsTo(db.User, { foreignKey: 'userId' });

db.User.hasMany(db.Review, { foreignKey: 'userId', onDelete: 'CASCADE' });
db.Review.belongsTo(db.User, { foreignKey: 'userId' });

db.User.hasMany(db.Address, { foreignKey: 'userId', onDelete: 'CASCADE' });
db.Address.belongsTo(db.User, { foreignKey: 'userId' });

db.User.hasMany(db.Wishlist, { foreignKey: 'userId', onDelete: 'CASCADE' });
db.Wishlist.belongsTo(db.User, { foreignKey: 'userId' });

// Category relationships
db.Category.hasMany(db.Product, { foreignKey: 'categoryId', onDelete: 'SET NULL' });
db.Product.belongsTo(db.Category, { foreignKey: 'categoryId' });

// Product relationships
db.Product.hasMany(db.CartItem, { foreignKey: 'productId', onDelete: 'CASCADE' });
db.CartItem.belongsTo(db.Product, { foreignKey: 'productId' });

db.Product.hasMany(db.OrderItem, { foreignKey: 'productId', onDelete: 'CASCADE' });
db.OrderItem.belongsTo(db.Product, { foreignKey: 'productId' });

db.Product.hasMany(db.Review, { foreignKey: 'productId', onDelete: 'CASCADE' });
db.Review.belongsTo(db.Product, { foreignKey: 'productId' });

db.Product.hasMany(db.Wishlist, { foreignKey: 'productId', onDelete: 'CASCADE' });
db.Wishlist.belongsTo(db.Product, { foreignKey: 'productId' });

// Cart relationships
db.Cart.hasMany(db.CartItem, { foreignKey: 'cartId', onDelete: 'CASCADE' });
db.CartItem.belongsTo(db.Cart, { foreignKey: 'cartId' });

// Order relationships
db.Order.hasMany(db.OrderItem, { foreignKey: 'orderId', onDelete: 'CASCADE' });
db.OrderItem.belongsTo(db.Order, { foreignKey: 'orderId' });

db.Order.belongsTo(db.Address, { foreignKey: 'shippingAddressId' });
db.Order.belongsTo(db.Coupon, { foreignKey: 'couponId' });

module.exports = db;