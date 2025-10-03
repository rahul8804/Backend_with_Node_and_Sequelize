const db = require('../models');

// controllers/order.controller.js
const Order = db.Order;
const OrderItem = db.OrderItem;
const Address = db.Address;

exports.createOrder = async (req, res) => {
  try {
    const { shippingAddressId, paymentMethod, couponCode } = req.body;

    const cart = await Cart.findOne({
      where: { userId: req.userId },
      include: [{ model: CartItem, include: [Product] }]
    });

    if (!cart || cart.cart_items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    let subtotal = 0;
    for (const item of cart.cart_items) {
      subtotal += parseFloat(item.price) * item.quantity;
    }

    let discount = 0;
    let couponId = null;

    if (couponCode) {
      const coupon = await db.Coupon.findOne({
        where: { code: couponCode, isActive: true }
      });

      if (coupon) {
        const now = new Date();
        if (coupon.startDate && new Date(coupon.startDate) > now) {
          return res.status(400).json({ message: 'Coupon not yet valid' });
        }
        if (coupon.endDate && new Date(coupon.endDate) < now) {
          return res.status(400).json({ message: 'Coupon expired' });
        }
        if (subtotal < coupon.minPurchase) {
          return res.status(400).json({ message: 'Minimum purchase not met' });
        }
        if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
          return res.status(400).json({ message: 'Coupon usage limit reached' });
        }

        if (coupon.discountType === 'percentage') {
          discount = (subtotal * coupon.discountValue) / 100;
          if (coupon.maxDiscount) {
            discount = Math.min(discount, coupon.maxDiscount);
          }
        } else {
          discount = coupon.discountValue;
        }

        couponId = coupon.id;
        coupon.usageCount += 1;
        await coupon.save();
      }
    }

    const tax = subtotal * 0.1;
    const shippingCost = 10;
    const total = subtotal + tax + shippingCost - discount;

    const orderNumber = 'ORD-' + Date.now();

    const order = await Order.create({
      userId: req.userId,
      orderNumber,
      subtotal,
      tax,
      shippingCost,
      discount,
      total,
      paymentMethod,
      shippingAddressId,
      couponId
    });

    for (const item of cart.cart_items) {
      await OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        subtotal: parseFloat(item.price) * item.quantity
      });

      const product = await Product.findByPk(item.productId);
      product.stock -= item.quantity;
      await product.save();
    }

    await CartItem.destroy({ where: { cartId: cart.id } });

    res.status(201).json({ message: 'Order created successfully', orderId: order.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.userId },
      include: [
        { model: OrderItem, include: [Product] },
        { model: Address }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      where: { id: req.params.id, userId: req.userId },
      include: [
        { model: OrderItem, include: [Product] },
        { model: Address }
      ]
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (status) where.status = status;

    const orders = await Order.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [
        { model: User, attributes: ['username', 'email'] },
        { model: OrderItem, include: [Product] }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      orders: orders.rows,
      totalItems: orders.count,
      totalPages: Math.ceil(orders.count / limit),
      currentPage: parseInt(page)
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    await Order.update({ status }, { where: { id: req.params.id } });
    res.json({ message: 'Order status updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      where: { id: req.params.id, userId: req.userId }
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status !== 'pending') {
      return res.status(400).json({ message: 'Cannot cancel order' });
    }

    order.status = 'cancelled';
    await order.save();

    const orderItems = await OrderItem.findAll({ where: { orderId: order.id } });
    for (const item of orderItems) {
      const product = await Product.findByPk(item.productId);
      product.stock += item.quantity;
      await product.save();
    }

    res.json({ message: 'Order cancelled successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
