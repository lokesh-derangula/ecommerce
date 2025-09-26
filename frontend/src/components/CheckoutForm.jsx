import React, { useState } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#32325d',
      '::placeholder': { color: '#a0a0a0' },
      fontFamily:
        'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    },
    invalid: { color: '#fa755a' },
  },
};

export default function CheckoutForm({ clientSecret, cartItems = [], shipping = {}, clearCart }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!stripe || !elements) {
      setError('Stripe has not loaded yet. Please wait.');
      return;
    }

    if (!clientSecret) {
      setError('No payment client secret found. Please refresh the page.');
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) {
      setError('Card element not found.');
      return;
    }

    setProcessing(true);

    try {
      // 1️⃣ Confirm the card payment with Stripe
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: {
            name: shipping.name || 'Customer',
            address: {
              line1: shipping.address || undefined,
              city: shipping.city || undefined,
              postal_code: shipping.postalCode || undefined,
              country: shipping.country || undefined,
            },
          },
        },
      });

      if (result.error) {
        setError(result.error.message || 'Payment failed.');
        setProcessing(false);
        return;
      }

      const paymentIntent = result.paymentIntent;
      if (paymentIntent && paymentIntent.status === 'succeeded') {
        // 2️⃣ Create order in backend (✅ fixed path)
        await api.post('/api/orders', {
          orderItems: cartItems.map((item) => ({
            product: item._id,
            name: item.name,
            qty: item.qty,
            price: item.price,
          })),
          shippingAddress: shipping,
          paymentMethod: 'stripe',
          totalPrice: cartItems.reduce((acc, item) => acc + item.price * item.qty, 0),
        });

        // 3️⃣ Clear cart and redirect
        clearCart && clearCart();
        navigate('/order-confirmation');
      } else {
        setError(`Payment status: ${paymentIntent?.status || 'unknown'}`);
      }
    } catch (err) {
      console.error('confirmCardPayment error:', err);
      setError(err?.message || 'Payment failed unexpectedly.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">
        <div className="mb-2 font-medium">Card details</div>
        <div className="p-3 border rounded-xl border-gray-200">
          <CardElement options={CARD_ELEMENT_OPTIONS} />
        </div>
      </label>

      {error && <div className="text-red-500 text-sm">{error}</div>}

      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full py-3 rounded-xl bg-sky-600 text-white font-semibold disabled:opacity-60"
      >
        {processing ? 'Processing…' : 'Pay Now'}
      </button>
    </form>
  );
}
