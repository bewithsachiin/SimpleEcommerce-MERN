const mongoose = require('mongoose');
const Product = require('./src/models/product');

const products = [
  { name: 'Laptop', description: 'High-performance laptop', price: 999.99 },
  { name: 'Mouse', description: 'Wireless mouse', price: 29.99 },
  { name: 'Keyboard', description: 'Mechanical keyboard', price: 79.99 },
  { name: 'Monitor', description: '27-inch 4K monitor', price: 399.99 },
  { name: 'Headphones', description: 'Noise-cancelling headphones', price: 199.99 },
  { name: 'Smartphone', description: 'Latest smartphone model', price: 699.99 },
];

async function seedProducts() {
  try {
    await mongoose.connect('mongodb://localhost:27017/ecommerce');
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Products seeded successfully');
  } catch (err) {
    console.error('Error seeding products:', err);
  } finally {
    mongoose.connection.close();
  }
}

seedProducts();
