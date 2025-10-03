
// routes/address.routes.js
const express = require('express');
const router = express.Router();
const addressController = require('../controllers/address.controller');
const { verifyToken } = require('../middleware/auth.middleware');

router.post('/', verifyToken, addressController.createAddress);
router.get('/', verifyToken, addressController.getMyAddresses);
router.put('/:id', verifyToken, addressController.updateAddress);
router.delete('/:id', verifyToken, addressController.deleteAddress);
router.put('/:id/set-default', verifyToken, addressController.setDefaultAddress);

module.exports = router;