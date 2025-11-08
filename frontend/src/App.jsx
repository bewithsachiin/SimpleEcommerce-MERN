import React, { useEffect, useState } from 'react';
import ProductList from './component/ProductList';
import Cart from './component/Cart';
import { ShoppingCart, Star, Truck, Shield, Headphones } from 'lucide-react';
import { api } from './api';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [currentView, setCurrentView] = useState('home'); // 'home', 'products', 'cart'

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products', err);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      setCart(res.data.cart);
    } catch (err) {
      console.error('Error fetching cart', err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  const addToCart = async (productId) => {
    await api.post('/cart/add', { productId, qty: 1 });
    await fetchCart();
  };

  const removeFromCart = async (productId) => {
    await api.post('/cart/remove', { productId });
    await fetchCart();
  };

  const renderHomePage = () => (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Sachin Pandey Store</h1>
          <p className="hero-subtitle">Discover amazing products with unbeatable quality and service</p>
          <button className="cta-button" onClick={() => setCurrentView('products')}>
            Shop Now
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="features-grid">
          <div className="feature-card">
            <Truck size={48} color="#ff4757" />
            <h3>Free Shipping</h3>
            <p>Free delivery on orders over $50</p>
          </div>
          <div className="feature-card">
            <Shield size={48} color="#ff4757" />
            <h3>Secure Payment</h3>
            <p>100% secure checkout process</p>
          </div>
          <div className="feature-card">
            <Star size={48} color="#ff4757" />
            <h3>Quality Guarantee</h3>
            <p>Premium quality products</p>
          </div>
          <div className="feature-card">
            <Headphones size={48} color="#ff4757" />
            <h3>24/7 Support</h3>
            <p>Round the clock customer service</p>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="featured-preview">
        <h2>Featured Products</h2>
        <div className="preview-grid">
          {products.slice(0, 3).map(product => (
            <div key={product._id} className="preview-card">
              <h4>{product.name}</h4>
              <p className="price">${product.price}</p>
              <button onClick={() => { setCurrentView('products'); addToCart(product._id); }}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
        <button className="view-all-button" onClick={() => setCurrentView('products')}>
          View All Products
        </button>
      </section>
    </div>
  );

  const renderProductsPage = () => (
    <div className="products-page">
      <div className="page-header">
        <h2>Our Products</h2>
        <button className="back-button" onClick={() => setCurrentView('home')}>
          ← Back to Home
        </button>
      </div>
      <ProductList onAdd={addToCart} cart={cart} onRemove={removeFromCart} />
    </div>
  );

  const renderCartPage = () => (
    <div className="cart-page">
      <div className="page-header">
        <h2>Your Cart</h2>
        <button className="back-button" onClick={() => setCurrentView('home')}>
          ← Continue Shopping
        </button>
      </div>
      <Cart cart={cart} onRemove={removeFromCart} />
    </div>
  );

  return (
    <div className="app">
      <main className="main">
        {currentView === 'home' && renderHomePage()}
        {currentView === 'products' && renderProductsPage()}
        {currentView === 'cart' && renderCartPage()}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 Premium Store. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
