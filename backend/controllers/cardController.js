const Card = require('../models/Card');
const Account = require('../models/Account');
const { generateCardNumber, generateCVV } = require('../utils/generateAccountNumber');

const getCards = async (req, res) => {
  const cards = await Card.find({ user: req.user._id }).populate('account', 'accountNumber nickname');
  res.json({ cards });
};

const createCard = async (req, res) => {
  try {
    const { accountId, cardType, network } = req.body;
    const account = await Account.findOne({ _id: accountId, user: req.user._id });
    if (!account) return res.status(404).json({ message: 'Account not found' });

    let cardNumber = generateCardNumber();
    while (await Card.findOne({ cardNumber })) {
      cardNumber = generateCardNumber();
    }

    const now = new Date();
    const card = await Card.create({
      user: req.user._id,
      account: account._id,
      cardNumber,
      cardHolder: req.user.fullName,
      expiryMonth: now.getMonth() + 1,
      expiryYear: now.getFullYear() + 4,
      cvv: generateCVV(),
      cardType: cardType || 'debit',
      network: network || 'visa',
    });

    const safeCard = card.toObject();
    delete safeCard.cvv;

    res.status(201).json({ card: safeCard });
  } catch (err) {
    res.status(500).json({ message: 'Could not issue card', error: err.message });
  }
};

const updateCardStatus = async (req, res) => {
  const { status } = req.body;
  const card = await Card.findOne({ _id: req.params.id, user: req.user._id });
  if (!card) return res.status(404).json({ message: 'Card not found' });
  card.status = status;
  await card.save();
  res.json({ card });
};

const updateCardLimit = async (req, res) => {
  const { spendingLimit } = req.body;
  const card = await Card.findOne({ _id: req.params.id, user: req.user._id });
  if (!card) return res.status(404).json({ message: 'Card not found' });
  card.spendingLimit = spendingLimit;
  await card.save();
  res.json({ card });
};

module.exports = { getCards, createCard, updateCardStatus, updateCardLimit };