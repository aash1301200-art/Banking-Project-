const User = require('../models/User');

const updateProfile = async (req, res) => {
  const { fullName, phone, address, dateOfBirth } = req.body;
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  if (fullName) user.fullName = fullName;
  if (phone !== undefined) user.phone = phone;
  if (address !== undefined) user.address = address;
  if (dateOfBirth) user.dateOfBirth = dateOfBirth;

  await user.save();
  res.json({ user: user.toSafeObject() });
};

const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: 'Current and new password are required' });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ message: 'New password must be at least 6 characters' });
  }

  const user = await User.findById(req.user._id).select('+password');
  const isMatch = await user.matchPassword(currentPassword);
  if (!isMatch) return res.status(401).json({ message: 'Current password is incorrect' });

  user.password = newPassword;
  await user.save();
  res.json({ message: 'Password updated successfully' });
};

const updateSettings = async (req, res) => {
  const { notificationsEnabled, twoFactorEnabled } = req.body;
  const user = await User.findById(req.user._id);
  if (notificationsEnabled !== undefined) user.notificationsEnabled = notificationsEnabled;
  if (twoFactorEnabled !== undefined) user.twoFactorEnabled = twoFactorEnabled;
  await user.save();
  res.json({ user: user.toSafeObject() });
};

module.exports = { updateProfile, changePassword, updateSettings };