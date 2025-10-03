
// routes/wishlist.routes.js
const express = require('express');
const router = express.Router();
const wishlistController = require('../controllers/wishlist.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.get('/', verifyToken, wishlistController.getWishlist);
router.post('/add', verifyToken, wishlistController.addToWishlist);
router.delete('/:id', verifyToken, wishlistController.removeFromWishlist);

module.exports = router;