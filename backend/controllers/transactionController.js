const mongoose = require('mongoose');
const Account = require('../models/Account');
const Transaction = require('../models/Transaction');

const transferMoney = async (req, res) => {
  const { fromAccountId, toAccountNumber, amount, description, category } = req.body;

  const numericAmount = Number(amount);
  if (!fromAccountId || !toAccountNumber || !numericAmount || numericAmount <= 0) {
    return res.status(400).json({ message: 'fromAccountId, toAccountNumber, and a positive amount are required' });
  }

  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    const fromAccount = await Account.findOne({ _id: fromAccountId, user: req.user._id }).session(session);
    if (!fromAccount) {
      throw Object.assign(new Error('Source account not found'), { statusCode: 404 });
    }
    if (fromAccount.status !== 'active') {
      throw Object.assign(new Error('Source account is not active'), { statusCode: 400 });
    }

    const toAccount = await Account.findOne({ accountNumber: toAccountNumber }).session(session);
    if (!toAccount) {
      throw Object.assign(new Error('Recipient account number not found'), { statusCode: 404 });
    }
    if (String(toAccount._id) === String(fromAccount._id)) {
      throw Object.assign(new Error('Cannot transfer to the same account'), { statusCode: 400 });
    }
    if (fromAccount.balance < numericAmount) {
      throw Object.assign(new Error('Insufficient funds'), { statusCode: 400 });
    }

    fromAccount.balance -= numericAmount;
    toAccount.balance += numericAmount;
    await fromAccount.save({ session });
    await toAccount.save({ session });

    const reference = 'TXN' + Date.now().toString(36).toUpperCase();

    const [debitTxn] = await Transaction.create(
      [
        {
          fromAccount: fromAccount._id,
          toAccount: toAccount._id,
          initiatedBy: req.user._id,
          type: 'transfer',
          amount: numericAmount,
          description: description || `Transfer to ${toAccount.accountNumber}`,
          category: category || 'Transfer',
          balanceAfter: fromAccount.balance,
          reference,
        },
      ],
      { session }
    );

    await Transaction.create(
      [
        {
          fromAccount: fromAccount._id,
          toAccount: toAccount._id,
          initiatedBy: req.user._id,
          type: 'deposit',
          amount: numericAmount,
          description: description || `Transfer from ${fromAccount.accountNumber}`,
          category: category || 'Transfer',
          balanceAfter: toAccount.balance,
          reference,
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    res.status(201).json({ message: 'Transfer successful', transaction: debitTxn, fromAccount });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({ message: err.message || 'Transfer failed' });
  }
};

const getTransactions = async (req, res) => {
  const { accountId, limit } = req.query;

  const accounts = await Account.find({ user: req.user._id }).select('_id');
  const accountIds = accounts.map((a) => a._id);

  const filter = accountId
    ? { $or: [{ fromAccount: accountId }, { toAccount: accountId }] }
    : { $or: [{ fromAccount: { $in: accountIds } }, { toAccount: { $in: accountIds } }] };

  const transactions = await Transaction.find(filter)
    .sort({ createdAt: -1 })
    .limit(Number(limit) || 100)
    .populate('fromAccount', 'accountNumber nickname')
    .populate('toAccount', 'accountNumber nickname');

  res.json({ transactions });
};

const depositFunds = async (req, res) => {
  const { accountId, amount, description } = req.body;
  const numericAmount = Number(amount);
  if (!accountId || !numericAmount || numericAmount <= 0) {
    return res.status(400).json({ message: 'accountId and a positive amount are required' });
  }
  const account = await Account.findOne({ _id: accountId, user: req.user._id });
  if (!account) return res.status(404).json({ message: 'Account not found' });

  account.balance += numericAmount;
  await account.save();

  const transaction = await Transaction.create({
    toAccount: account._id,
    initiatedBy: req.user._id,
    type: 'deposit',
    amount: numericAmount,
    description: description || 'Funds added',
    category: 'Deposit',
    balanceAfter: account.balance,
    reference: 'DEP' + Date.now().toString(36).toUpperCase(),
  });

  res.status(201).json({ transaction, account });
};

module.exports = { transferMoney, getTransactions, depositFunds };