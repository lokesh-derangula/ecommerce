import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import CartItem from '../components/CartItem';
import { ShoppingCart, CreditCard, Package } from 'lucide-react';

export default function Cart() {
  const { items, updateQty, removeFromCart, total } = useCart();
  const nav = useNavigate();

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Page Title */}
      <h1 className="text-3xl font-extrabold mb-6 text-sky-600 tracking-tight flex items-center gap-3">
        <ShoppingCart className="w-8 h-8" /> Your Cart
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Cart Items Section */}
        <div className="md:col-span-2 space-y-4">
          {items.length === 0 ? (
            <div className="p-6 bg-white rounded-xl shadow text-center flex flex-col items-center gap-3">
              <Package className="w-10 h-10 text-gray-400" />
              <p className="text-gray-700">
                Your cart is empty.{' '}
                <Link to="/" className="text-sky-500 font-semibold hover:underline">
                  Browse products
                </Link>
              </p>
            </div>
          ) : (
            items.map(i => (
              <div
                key={i.product}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <CartItem item={i} onUpdate={updateQty} onRemove={removeFromCart} />
              </div>
            ))
          )}
        </div>

        {/* Order Summary Sidebar */}
        <aside className="bg-gradient-to-br from-sky-50 to-sky-100 rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-sky-700 border-b pb-2 flex items-center gap-2">
            <CreditCard className="w-5 h-5" /> Order Summary
          </h2>
          <div className="mt-4 flex justify-between items-center text-gray-700">
            <span className="flex items-center gap-1">
              <ShoppingCart className="w-4 h-4" /> Items:
            </span>
            <span className="font-semibold">{items.length}</span>
          </div>
          <div className="mt-2 flex justify-between items-center text-gray-700">
            <span className="flex items-center gap-1">
              <Package className="w-4 h-4" /> Total:
            </span>
            <span className="font-semibold text-sky-600">${total.toFixed(2)}</span>
          </div>
          <div className="mt-6">
            <button
              className={`w-full px-4 py-3 rounded-full font-semibold text-white shadow-md 
                          bg-gradient-to-r from-sky-500 to-sky-600 
                          hover:from-sky-600 hover:to-sky-700 
                          transition-all duration-300 flex items-center justify-center gap-2 ${
                            items.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                          }`}
              onClick={() => nav('/checkout')}
              disabled={items.length === 0}
            >
              <CreditCard className="w-5 h-5" /> Proceed to Checkout
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
