// routes/coupon.routes.js
const express = require('express');
const router = express.Router();
const couponController = require('../controllers/coupon.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.post('/', verifyToken, isAdmin, couponController.createCoupon);
router.get('/', verifyToken, isAdmin, couponController.getAllCoupons);
router.post('/validate', verifyToken, couponController.validateCoupon);
router.put('/:id', verifyToken, isAdmin, couponController.updateCoupon);
router.delete('/:id', verifyToken, isAdmin, couponController.deleteCoupon);

module.exports = router;