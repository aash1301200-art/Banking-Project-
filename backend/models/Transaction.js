const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    fromAccount: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', default: null },
    toAccount: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', default: null },
    initiatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['transfer', 'deposit', 'withdrawal', 'payment'],
      default: 'transfer',
    },
    amount: { type: Number, required: true, min: 0.01 },
    currency: { type: String, default: 'USD' },
    description: { type: String, default: '' },
    category: { type: String, default: 'General' },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
    balanceAfter: { type: Number },
    reference: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', transactionSchema);
