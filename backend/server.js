const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const productRoutes = require('./src/routes/product');
const cartRoutes = require('./src/routes/cart');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ecommerce', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected \x1b[0m'))
.catch(err => console.error('\x1b[30m\x1b[41m MongoDB connection error:\x1b[0m', err));

// Routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
