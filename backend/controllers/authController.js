const User = require('../models/User');
const Account = require('../models/Account');
const generateToken = require('../utils/generateToken');
const { generateAccountNumber } = require('../utils/generateAccountNumber');

const register = async (req, res) => {
  try {
    const { fullName, email, password, phone } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: 'Full name, email, and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    const user = await User.create({ fullName, email, password, phone });

    let accountNumber = generateAccountNumber();
    while (await Account.findOne({ accountNumber })) {
      accountNumber = generateAccountNumber();
    }

    const account = await Account.create({
      user: user._id,
      accountNumber,
      accountType: 'checking',
      nickname: 'Primary Checking',
      balance: 1000,
      isPrimary: true,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      token,
      user: user.toSafeObject(),
      account,
    });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    if (user.status === 'suspended') {
      return res.status(403).json({ message: 'Account suspended. Contact support.' });
    }

    const token = generateToken(user._id);
    res.json({ token, user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

const getMe = async (req, res) => {
  res.json({ user: req.user.toSafeObject() });
};

module.exports = { register, login, getMe };