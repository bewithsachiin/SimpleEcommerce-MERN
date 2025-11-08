const express = require('express');
const router = express.Router();
const cartController = require('../controller/cart');
const { validateCartItem } = require('../middleware/validation');

// GET /api/cart
router.get('/', cartController.getCart);

// POST /api/cart/add
router.post('/add', validateCartItem, cartController.addToCart);

// POST /api/cart/remove
router.post('/remove', cartController.removeFromCart);

// POST /api/cart/clear
router.post('/clear', cartController.clearCart);

module.exports = router;
