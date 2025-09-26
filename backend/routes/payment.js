const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// @desc    Create payment intent
// @route   POST /api/payment/create-payment-intent
router.post('/api/create-payment-intent', async (req, res) => {
  try {
    const { total } = req.body;

    if (!total) {
      return res.status(400).json({ error: 'Invalid total amount' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // Convert dollars to cents
      currency: 'usd',
      automatic_payment_methods: { enabled: true },// ✅ Important for Stripe Elements
    });

    return res.status(200).json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error('Stripe error:', err.message || err);
    return res.status(500).json({ error: 'Failed to create payment intent' });
  }
});

module.exports = router;
