const express = require('express');
const router = express.Router();
const productController = require('../controller/product');
const { validateProduct } = require('../middleware/validation');

// GET /api/products
router.get('/', productController.getAllProducts);

// GET /api/products/:id
router.get('/:id', productController.getProductById);

// POST /api/products
router.post('/', validateProduct, productController.createProduct);

// PUT /api/products/:id
router.put('/:id', validateProduct, productController.updateProduct);

// DELETE /api/products/:id
router.delete('/:id', productController.deleteProduct);

module.exports = router;
