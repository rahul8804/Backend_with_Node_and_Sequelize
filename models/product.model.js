

// models/product.model.js
module.exports = (sequelize, Sequelize) => {
  const Product = sequelize.define('products', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: Sequelize.STRING(200),
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    comparePrice: {
      type: Sequelize.DECIMAL(10, 2)
    },
    sku: {
      type: Sequelize.STRING(100),
      unique: true
    },
    stock: {
      type: Sequelize.INTEGER,
      defaultValue: 0
    },
    images: {
      type: Sequelize.JSON
    },
    slug: {
      type: Sequelize.STRING(200),
      unique: true
    },
    brand: {
      type: Sequelize.STRING(100)
    },
    weight: {
      type: Sequelize.DECIMAL(10, 2)
    },
    dimensions: {
      type: Sequelize.JSON
    },
    isActive: {
      type: Sequelize.BOOLEAN,
      defaultValue: true
    },
    isFeatured: {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    },
    categoryId: {
      type: Sequelize.INTEGER
    }
  });
  return Product;
};