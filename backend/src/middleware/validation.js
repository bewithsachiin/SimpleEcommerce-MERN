// Simple validation functions

const validateProduct = (req, res, next) => {
  const { name, description, price } = req.body;
  if (!name || !description || !price) {
    return res.status(400).json({ message: 'Name, description, and price are required' });
  }
  next();
};

const validateCartItem = (req, res, next) => {
  const { productId, qty } = req.body;
  if (!productId || !qty) {
    return res.status(400).json({ message: 'ProductId and qty are required' });
  }
  next();
};

module.exports = {
  validateProduct,
  validateCartItem,
};
