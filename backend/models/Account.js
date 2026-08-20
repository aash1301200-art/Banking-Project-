const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    accountNumber: { type: String, required: true, unique: true },
    accountType: { type: String, enum: ['checking', 'savings'], default: 'checking' },
    nickname: { type: String, default: 'My Account' },
    balance: { type: Number, default: 0 },
    currency: { type: String, default: 'USD' },
    isPrimary: { type: Boolean, default: false },
    status: { type: String, enum: ['active', 'frozen', 'closed'], default: 'active' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Account', accountSchema);