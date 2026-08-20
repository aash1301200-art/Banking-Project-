const Account = require('../models/Account');
const { generateAccountNumber } = require('../utils/generateAccountNumber');

const getAccounts = async (req, res) => {
  const accounts = await Account.find({ user: req.user._id }).sort({ isPrimary: -1, createdAt: 1 });
  res.json({ accounts });
};

const getAccount = async (req, res) => {
  const account = await Account.findOne({ _id: req.params.id, user: req.user._id });
  if (!account) return res.status(404).json({ message: 'Account not found' });
  res.json({ account });
};

const createAccount = async (req, res) => {
  try {
    const { accountType, nickname } = req.body;
    let accountNumber = generateAccountNumber();
    while (await Account.findOne({ accountNumber })) {
      accountNumber = generateAccountNumber();
    }
    const account = await Account.create({
      user: req.user._id,
      accountNumber,
      accountType: accountType || 'savings',
      nickname: nickname || (accountType === 'savings' ? 'My Savings' : 'My Account'),
      balance: 0,
    });
    res.status(201).json({ account });
  } catch (err) {
    res.status(500).json({ message: 'Could not create account', error: err.message });
  }
};

const updateAccount = async (req, res) => {
  const account = await Account.findOne({ _id: req.params.id, user: req.user._id });
  if (!account) return res.status(404).json({ message: 'Account not found' });
  if (req.body.nickname) account.nickname = req.body.nickname;
  await account.save();
  res.json({ account });
};

module.exports = { getAccounts, getAccount, createAccount, updateAccount };