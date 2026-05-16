'use strict';

const settings = require('../config/settings');
const stripe = require('stripe')(settings.stripe.secretKey);

module.exports = stripe;
