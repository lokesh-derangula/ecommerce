import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cart')) || [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product, qty = 1) => {
    setItems(prev => {
      const found = prev.find(i => i.product === product._id);
      if (found) {
        return prev.map(i => i.product === product._id ? { ...i, qty: i.qty + qty } : i);
      }
      return [...prev, { product: product._id, name: product.name, price: product.price, image: product.images?.[0] || '', qty }];
    });
  };

  const updateQty = (productId, qty) => {
    setItems(prev => prev.map(i => i.product === productId ? { ...i, qty } : i));
  };

  const removeFromCart = (productId) => {
    setItems(prev => prev.filter(i => i.product !== productId));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((s, i) => s + i.qty * i.price, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, updateQty, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}
