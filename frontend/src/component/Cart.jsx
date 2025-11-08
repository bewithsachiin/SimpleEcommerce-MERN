import React from 'react';
import './Cart.css';

const Cart = ({ cart = [], onRemove }) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="panel">
      <h2>Cart</h2>
      {cart.length === 0 ? <p>Cart is empty.</p> : (
        <>
          <ul>
            {cart.map(item => (
              <li key={item.productId} className="cart-item">
                <div><strong>{item.name}</strong> x {item.qty}</div>
                <div>${item.price * item.qty}</div>
                <div><button onClick={() => onRemove(item.productId)}>Remove</button></div>
              </li>
            ))}
          </ul>

          <div className="totals">
            <div><strong>Subtotal: ${subtotal}</strong></div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
