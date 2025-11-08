import { useState, useEffect } from 'react';
import { api } from '../api';

export const useCart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await api.get('/cart');
      setCart(res.data.cart);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, qty = 1) => {
    try {
      await api.post('/cart/add', { productId, qty });
      await fetchCart();
    } catch (err) {
      setError(err.message);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await api.post('/cart/remove', { productId });
      await fetchCart();
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return { cart, loading, error, addToCart, removeFromCart, refetch: fetchCart };
};
