const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    phone: { type: String, trim: true },
    address: { type: String, trim: true },
    dateOfBirth: { type: Date },
    avatarColor: { type: String, default: '#1C6B4F' },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    twoFactorEnabled: { type: Boolean, default: false },
    notificationsEnabled: { type: Boolean, default: true },
    status: { type: String, enum: ['active', 'suspended'], default: 'active' },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.toSafeObject = function () {
  return {
    id: this._id,
    fullName: this.fullName,
    email: this.email,
    phone: this.phone,
    address: this.address,
    dateOfBirth: this.dateOfBirth,
    avatarColor: this.avatarColor,
    role: this.role,
    twoFactorEnabled: this.twoFactorEnabled,
    notificationsEnabled: this.notificationsEnabled,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model('User', userSchema);