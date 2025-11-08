const Product = require('../models/product');

let cart = [];

exports.getCart = (req, res) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  res.json({
    cart,
    subtotal: subtotal.toFixed(2),
  });
};

exports.addToCart = async (req, res) => {
  const { productId, qty } = req.body;
  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
      existingItem.qty += qty;
    } else {
      cart.push({
        productId,
        name: product.name,
        price: product.price,
        qty,
      });
    }
    res.json({ message: 'Added to cart' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.removeFromCart = (req, res) => {
  const { productId } = req.body;
  cart = cart.filter(item => item.productId !== productId);
  res.json({ message: 'Removed from cart' });
};

exports.clearCart = (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
};
