'use strict';

const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  txn_id: { type: String, required: true, unique: true },
  plan: { type: String, required: true },
  billing: { type: String, required: true },
  amount: { type: Number, required: true },
  gst: { type: Number, required: true, default: 0 },
  total: { type: Number, required: true },
  method: { type: String, required: true },
  status: { type: String, required: true, default: 'pending' },
  created_at: { type: Date, default: Date.now }
});

const Transaction = mongoose.model('Transaction', transactionSchema);
module.exports = Transaction;
