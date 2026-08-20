const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    account: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', required: true },
    cardNumber: { type: String, required: true, unique: true },
    cardHolder: { type: String, required: true },
    expiryMonth: { type: Number, required: true },
    expiryYear: { type: Number, required: true },
    cvv: { type: String, required: true, select: false },
    cardType: { type: String, enum: ['debit', 'credit'], default: 'debit' },
    network: { type: String, enum: ['visa', 'mastercard'], default: 'visa' },
    status: { type: String, enum: ['active', 'locked', 'blocked'], default: 'active' },
    spendingLimit: { type: Number, default: 5000 },
    color: { type: String, default: 'ink' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Card', cardSchema);