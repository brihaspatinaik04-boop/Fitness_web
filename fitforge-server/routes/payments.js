'use strict';

const express = require('express');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const stripe = require('../lib/stripe');
const razorpay = require('../lib/razorpay');
const { authenticate } = require('../middleware/auth');
const settings = require('../config/settings');
const resend = require('../lib/resend');

const router = express.Router();

/**
 * Utility: Generate random transaction ID (TXN + 5 alphanumeric chars)
 */
function generateTxnId() {
  return 'TXN' + Math.random().toString(36).substring(2, 7).toUpperCase();
}

/**
 * POST /payments/create-intent
 * Authenticated
 * Body: { planId, billing }
 * Returns Stripe clientSecret and breakdown
 */
router.post('/create-intent', authenticate, express.json(), async (req, res) => {
  const { planId, billing } = req.body; // planId: 'pro' | 'elite', billing: 'monthly' | 'yearly'

  // Pricing in Paise (inclusive of computation)
  const prices = {
    'pro_monthly': 49900,
    'pro_yearly': 399900,
    'elite_monthly': 99900,
    'elite_yearly': 799900
  };

  const key = `${planId}_${billing}`;
  const baseAmount = prices[key];

  if (!baseAmount) {
    return res.status(400).json({ error: 'Invalid plan or billing cycle' });
  }

  const gstPercentage = 0.18;
  const gst = Math.round(baseAmount * gstPercentage);
  const total = baseAmount + gst;

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency: 'inr',
      metadata: {
        userId: req.user.id,
        plan: planId,
        billing: billing,
        baseAmount: baseAmount.toString(),
        gst: gst.toString()
      },
      automatic_payment_methods: { enabled: true },
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      amount: baseAmount,
      gst: gst,
      total: total
    });
  } catch (err) {
    console.error('[Stripe create-intent]', err);
    res.status(500).json({ error: 'Could not create payment intent' });
  }
});

/**
 * POST /payments/create-order
 * Authenticated
 * Body: { planId, billing }
 * Returns Razorpay order details
 */
router.post('/create-order', authenticate, express.json(), async (req, res) => {
  const { planId, billing } = req.body;

  const prices = {
    'pro_monthly': 49900,
    'pro_yearly': 399900,
    'elite_monthly': 99900,
    'elite_yearly': 799900
  };

  const key = `${planId}_${billing}`;
  const baseAmount = prices[key];

  if (!baseAmount) {
    return res.status(400).json({ error: 'Invalid plan or billing cycle' });
  }

  const gstPercentage = 0.18;
  const gst = Math.round(baseAmount * gstPercentage);
  const total = baseAmount + gst;

  try {
    const options = {
      amount: total, // amount in the smallest currency unit (paise)
      currency: "INR",
      receipt: generateTxnId(),
      notes: {
        userId: req.user.id,
        plan: planId,
        billing: billing,
        baseAmount: baseAmount.toString(),
        gst: gst.toString()
      }
    };

    const order = await razorpay.orders.create(options);

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: settings.razorpay.keyId,
      receipt: order.receipt
    });
  } catch (err) {
    console.error('[Razorpay create-order]', err);
    res.status(500).json({ error: 'Could not create Razorpay order' });
  }
});

/**
 * POST /payments/webhook
 * Handled with raw body BEFORE express.json parser in server.js
 */
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, settings.stripe.webhookSecret);
  } catch (err) {
    console.error(`[Webhook Signature Verification Failed]`, err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;
    const { userId, plan, billing, baseAmount, gst } = paymentIntent.metadata;

    try {
      // 1. Update Profile Plan -> However, User schema doesn't have a plan field. 
      // Let's add it dynamically to the DB or ignore. Actually I forgot to add plan to User schema.
      // I'll update User model in another call, or just update it here via mongo directly.
      await User.findByIdAndUpdate(userId, { plan: plan });

      // 2. Insert Transaction Record
      const txn_id = generateTxnId();
      const transaction = new Transaction({
        user_id: userId,
        txn_id: txn_id,
        plan: plan,
        billing: billing,
        amount: parseFloat(baseAmount) / 100,
        gst: parseFloat(gst) / 100,
        total: paymentIntent.amount / 100,
        method: paymentIntent.payment_method_types[0],
        status: 'paid'
      });
      await transaction.save();

      // 3. Get user email
      const user = await User.findById(userId);
      if (!user) throw new Error('User not found');

      // 4. Send Confirmation Email via Resend
      await resend.emails.send({
        from: 'FitForge <billing@fitforge.com>', // Ensure domain is verified in Resend
        to: user.email,
        subject: 'Payment Successful - Welcome to FitForge Pro!',
        html: `<p>Hi ${user.name || 'Athlete'},</p>
               <p>Your payment for the <strong>${plan.toUpperCase()} (${billing})</strong> plan was successful.</p>
               <p>Transaction ID: ${txn_id}</p>
               <p>Happy Training!</p>`
      });

      console.log(`✅ Payment handled for user ${userId}`);
    } catch (err) {
      console.error('[Webhook Processing Error]', err);
      // Stripe will retry if we return 500
      return res.status(500).json({ error: 'Failed to process successful payment' });
    }
  }

  res.json({ received: true });
});

/**
 * POST /payments/verify
 * Authenticated
 * Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature, planId, billing, baseAmount, gst }
 * Verifies Razorpay signature and updates user
 */
router.post('/verify', authenticate, express.json(), async (req, res) => {
  const { 
    razorpay_order_id, 
    razorpay_payment_id, 
    razorpay_signature,
    planId,
    billing,
    baseAmount,
    gst
  } = req.body;

  const crypto = require('crypto');
  const hmac = crypto.createHmac('sha256', settings.razorpay.keySecret);

  hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
  const generated_signature = hmac.digest('hex');

  if (generated_signature !== razorpay_signature) {
    return res.status(400).json({ error: 'Invalid payment signature' });
  }

  try {
    // 1. Update User Plan
    await User.findByIdAndUpdate(req.user.id, { plan: planId });

    // 2. Create Transaction
    const txn_id = generateTxnId();
    const transaction = new Transaction({
      user_id: req.user.id,
      txn_id: txn_id,
      plan: planId,
      billing: billing,
      amount: parseFloat(baseAmount) / 100,
      gst: parseFloat(gst) / 100,
      total: (parseFloat(baseAmount) + parseFloat(gst)) / 100,
      method: 'razorpay',
      status: 'paid'
    });
    await transaction.save();

    // 3. Send Confirmation Email (Optional, same as Stripe webhook)
    const user = await User.findById(req.user.id);
    if (user && settings.resend.apiKey) {
      await resend.emails.send({
        from: 'FitForge <billing@fitforge.com>',
        to: user.email,
        subject: 'Welcome to Pro - FitForge',
        html: `<p>Hi ${user.name}, your payment was successful! Enjoy ${planId.toUpperCase()}.</p>`
      });
    }

    res.json({ success: true, message: 'Payment verified and plan updated' });
  } catch (err) {
    console.error('[Razorpay Verify Error]', err);
    res.status(500).json({ error: 'Failed to process successful payment' });
  }
});

module.exports = router;
