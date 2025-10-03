
const db = require('../models');
// controllers/wishlist.controller.js
const Wishlist = db.Wishlist;

exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findAll({
      where: { userId: req.userId },
      include: [Product]
    });
    res.json(wishlist);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    const existing = await Wishlist.findOne({
      where: { userId: req.userId, productId }
    });

    if (existing) {
      return res.status(400).json({ message: 'Product already in wishlist' });
    }

    await Wishlist.create({ userId: req.userId, productId });
    res.json({ message: 'Product added to wishlist' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.removeFromWishlist = async (req, res) => {
  try {
    await Wishlist.destroy({
      where: { id: req.params.id, userId: req.userId }
    });
    res.json({ message: 'Product removed from wishlist' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};