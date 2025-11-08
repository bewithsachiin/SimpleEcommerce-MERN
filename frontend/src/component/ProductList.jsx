import React, { useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';
import Cart from './Cart';
import { api } from '../api';
import './ProductList.css';

const ProductList = ({ onAdd, cart = [], onRemove }) => {
  const [products, setProducts] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching products', err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="panel">
      <div className="products-header">
        <h2>Products</h2>
        <button className="cart-button" onClick={() => setShowCart(!showCart)}>
          <ShoppingCart size={24} color="white" />
          {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
        </button>
      </div>

      {products.length === 0 ? <p>No products found.</p> : (
        <div className="list">
          {products.map(p => (
            <div key={p._id} className="card">
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <p><strong>${p.price}</strong></p>
              <button onClick={() => onAdd(p._id)}>Add to cart</button>
            </div>
          ))}
        </div>
      )}

      {showCart && (
        <div className="cart-popup">
          <Cart cart={cart} onRemove={onRemove} />
        </div>
      )}
    </div>
  );
};

export default ProductList;
