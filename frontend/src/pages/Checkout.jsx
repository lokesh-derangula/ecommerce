import React, { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import api from '../api/axios';
import { useCart } from '../contexts/CartContext';
import CheckoutForm from '../components/CheckoutForm';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [clientSecret, setClientSecret] = useState('');
  const [shipping, setShipping] = useState({
    name: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (total <= 0) return;

    (async () => {
      try {
        setLoading(true);
        setError('');
        // ✅ Correct endpoint
        const res = await api.post('/api/payment/create-payment-intent', { total });
        console.log('Payment intent created:', res.data);
        setClientSecret(res.data.clientSecret);
      } catch (err) {
        console.error('Error creating payment intent:', err.response?.data || err.message);
        setError('Could not start payment. Please try again.');
      } finally {
        setLoading(false);
      }
    })();
  }, [total]);

  // ✅ Stripe requires both clientSecret and options
  const options = clientSecret
    ? {
        clientSecret,
        appearance: { theme: 'stripe' },
      }
    : null;

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-gradient-to-b from-sky-50 to-white rounded-xl shadow-md mt-6">
      <h1 className="text-2xl font-bold mb-6 text-sky-600">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {/* Shipping Details */}
        <div>
          <h2 className="font-semibold mb-4">Shipping</h2>
          <div className="space-y-4">
            <input
              placeholder="Name"
              value={shipping.name}
              onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-400"
            />
            <input
              placeholder="Address"
              value={shipping.address}
              onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-400"
            />
            <input
              placeholder="City"
              value={shipping.city}
              onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-400"
            />
            <input
              placeholder="Postal Code"
              value={shipping.postalCode}
              onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-400"
            />
            <input
              placeholder="Country"
              value={shipping.country}
              onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-400"
            />
          </div>
        </div>

        {/* Payment Section */}
        <div>
          <h2 className="font-semibold mb-4">Payment</h2>
          <div className="mb-4 text-lg">
            Order total: <strong>${total.toFixed(2)}</strong>
          </div>

          {loading && <div className="text-gray-500">Preparing payment...</div>}

          {error && (
            <div className="text-red-500">
              {error}
              <button
                onClick={() => window.location.reload()}
                className="ml-2 text-sky-600 underline"
              >
                Retry
              </button>
            </div>
          )}

          {clientSecret && options && (
            <Elements stripe={stripePromise} options={options}>
              <CheckoutForm
                clientSecret={clientSecret}
                cartItems={items}
                shipping={shipping}
                clearCart={clearCart}
              />
            </Elements>
          )}
        </div>
      </div>
    </div>
  );
}
