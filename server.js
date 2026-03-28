require('dotenv').config();
const express = require('express');
const cors = require('cors');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_51HBW...1m7y4z8p'); // Real key in .env
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve frontend

let orders = {}; // In-memory (use DB in prod)

// Create PaymentIntent
app.post('/api/create-payment-intent', async (req, res) => {
  const { amount, currency = 'usd' } = req.body; // amount in cents, e.g. 2000 for $20.00

  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Invalid amount' });
  }

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: currency,
      metadata: { orderId: `ORD-${Date.now()}` }
    });

    res.json({
      client_secret: paymentIntent.client_secret,
      orderId: paymentIntent.metadata.orderId
    });
  } catch (error) {
    console.error('Stripe error:', error);
    res.status(500).json({ error: 'Payment creation failed' });
  }
});

// Confirm payment status (client or polling)
app.get('/api/payment-status/:orderId', (req, res) => {
  const { orderId } = req.params;
  res.json({ orderId, status: orders[orderId] || 'pending' });
});

// Stripe webhook (raw body for sig)
app.post('/api/webhook', express.raw({type: 'application/json'}), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  // Verify sig in prod with endpoint_secret
  // const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);

  const event = req.body;
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    orders[paymentIntent.metadata.orderId] = 'completed';
    console.log(`Payment succeeded: ${paymentIntent.id}`);
  } else if (event.type === 'payment_intent.payment_failed') {
    const paymentIntent = event.data.object;
    orders[paymentIntent.metadata.orderId] = 'failed';
  }
  res.json({received: true});
});

// Seller mocks preserved
let sellerRequests = {};
app.post('/api/seller-request', (req, res) => {
  // existing logic
  res.json({success: true});
});

app.get('/api/seller-status', (req, res) => {
  // existing
  res.json({status: 'none'});
});

app.listen(port, () => {
  console.log(`FlipMart server: http://localhost:${port}`);
});
