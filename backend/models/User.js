const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['Admin', 'Management', 'HR', 'HiringManager', 'Interviewer', 'Candidate'],
    default: 'HR'
  },
  department: { type: String, default: '' },
  phone: { type: String, default: '' },
  skills: [{ type: String }],
  bio: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
  resetPasswordToken: { type: String, default: null },
  resetPasswordExpires: { type: Date, default: null },
  lastLoginAt: { type: Date, default: null }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);