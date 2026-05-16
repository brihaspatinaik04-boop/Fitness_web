'use strict';

const Razorpay = require('razorpay');
const settings = require('../config/settings');

/**
 * Initialize Razorpay instance with credentials from settings.
 */
const razorpay = new Razorpay({
  key_id: settings.razorpay.keyId,
  key_secret: settings.razorpay.keySecret,
});

module.exports = razorpay;
