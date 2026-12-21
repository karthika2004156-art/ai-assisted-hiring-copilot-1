const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const generateToken = require('../utils/generateToken');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');
const { sendEmail } = require('../services/emailService');

const sanitizeUser = (user) => ({
  id: user._id,
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  department: user.department,
  phone: user.phone,
  skills: user.skills,
  bio: user.bio,
  isActive: user.isActive
});

const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, phone, department, skills, bio } = req.body;
  const normalizedEmail = String(email).toLowerCase().trim();
  const exists = await User.findOne({ email: normalizedEmail });
  if (exists) return ApiResponse.error(res, 'Email already registered', 400);

  if (role && role !== 'Candidate') {
    return ApiResponse.error(
      res,
      'Public registration creates Candidate accounts only. Internal staff roles must be provisioned by an Administrator.',
      403
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: String(name).trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: 'Candidate',
    phone: phone || '',
    department: department || '',
    skills: Array.isArray(skills) ? skills : [],
    bio: bio || ''
  });
  const token = generateToken(user);

  await AuditLog.create({
    action: 'USER_REGISTER',
    entityType: 'User',
    entityId: user._id.toString(),
    performedBy: user.email,
    userRole: user.role,
    ipAddress: req.ip
  });

  return ApiResponse.success(res, { token, user: sanitizeUser(user) }, 'User registered successfully', 201);
});

const createStaffUser = asyncHandler(async (req, res) => {
  const { name, email, password, role, department, phone } = req.body;
  const normalizedEmail = String(email).toLowerCase().trim();
  const exists = await User.findOne({ email: normalizedEmail });
  if (exists) return ApiResponse.error(res, 'Email already registered', 400);

  const allowedRoles = ['Admin', 'Management', 'HR', 'HiringManager', 'Interviewer', 'Candidate'];
  const assignedRole = allowedRoles.includes(role) ? role : 'HR';

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: String(name).trim(),
    email: normalizedEmail,
    password: hashedPassword,
    role: assignedRole,
    department: department || '',
    phone: phone || ''
  });

  await AuditLog.create({
    action: 'CREATE_STAFF_USER',
    entityType: 'User',
    entityId: user._id.toString(),
    performedBy: req.user?.email || req.user?.id,
    userRole: req.user?.role || '',
    ipAddress: req.ip,
    details: { assignedRole }
  });

  return ApiResponse.success(res, sanitizeUser(user), 'User provisioned successfully', 201);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const normalizedEmail = String(email).toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return ApiResponse.error(res, 'Invalid email or password', 401);
  }
  if (user.isActive === false) {
    return ApiResponse.error(res, 'Account is deactivated. Contact administrator.', 403);
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = generateToken(user);
  await AuditLog.create({
    action: 'USER_LOGIN',
    entityType: 'User',
    entityId: user._id.toString(),
    performedBy: user.email,
    userRole: user.role,
    ipAddress: req.ip
  });

  return ApiResponse.success(res, { token, user: sanitizeUser(user) }, 'Login successful');
});

const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('-password -resetPasswordToken -resetPasswordExpires');
  if (!user) return ApiResponse.error(res, 'User not found', 404);
  return ApiResponse.success(res, user);
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, phone, department, skills, bio } = req.body;
  const updates = {};
  if (name !== undefined) updates.name = String(name).trim();
  if (phone !== undefined) updates.phone = phone;
  if (department !== undefined) updates.department = department;
  if (skills !== undefined) updates.skills = Array.isArray(skills) ? skills : String(skills).split(',').map((s) => s.trim()).filter(Boolean);
  if (bio !== undefined) updates.bio = bio;

  const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select(
    '-password -resetPasswordToken -resetPasswordExpires'
  );
  if (!user) return ApiResponse.error(res, 'User not found', 404);
  return ApiResponse.success(res, user, 'Profile updated');
});

const forgotPassword = asyncHandler(async (req, res) => {
  const normalizedEmail = String(req.body.email).toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    return ApiResponse.success(res, { sent: true }, 'If an account exists for that email, reset instructions have been issued.');
  }

  const rawToken = crypto.randomBytes(24).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');
  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
  await user.save();

  const emailResult = await sendEmail({
    to: user.email,
    subject: 'Surge Global Hiring Copilot — Password Reset',
    text: `Use this reset token within 15 minutes: ${rawToken}`
  });

  const payload = { sent: true };
  if (process.env.NODE_ENV !== 'production' && emailResult.mode === 'development-mock') {
    payload.devResetToken = rawToken;
    payload.devNote = 'Development mock email mode active: token returned for local testing only.';
  }

  return ApiResponse.success(res, payload, 'Password reset instructions generated.');
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;
  const hashedToken = crypto.createHash('sha256').update(String(token)).digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: new Date() }
  });
  if (!user) return ApiResponse.error(res, 'Reset token is invalid or expired', 400);

  user.password = await bcrypt.hash(password, 10);
  user.resetPasswordToken = null;
  user.resetPasswordExpires = null;
  await user.save();

  await AuditLog.create({
    action: 'PASSWORD_RESET',
    entityType: 'User',
    entityId: user._id.toString(),
    performedBy: user.email,
    userRole: user.role,
    ipAddress: req.ip
  });

  return ApiResponse.success(res, null, 'Password has been reset successfully');
});

const getUsers = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  const users = await User.find(filter)
    .select('-password -resetPasswordToken -resetPasswordExpires')
    .sort({ createdAt: -1, name: 1 });
  return ApiResponse.success(res, users);
});

const updateStaffUser = asyncHandler(async (req, res) => {
  const { name, role, department, phone, isActive } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) return ApiResponse.error(res, 'User not found', 404);

  if (req.user.id === user._id.toString() && isActive === false) {
    return ApiResponse.error(res, 'You cannot deactivate your own active account', 400);
  }

  const allowedRoles = ['Admin', 'Management', 'HR', 'HiringManager', 'Interviewer', 'Candidate'];
  if (role !== undefined) {
    if (!allowedRoles.includes(role)) {
      return ApiResponse.error(res, 'Invalid role specified', 400);
    }
    user.role = role;
  }
  if (name !== undefined) user.name = String(name).trim();
  if (department !== undefined) user.department = department;
  if (phone !== undefined) user.phone = phone;
  if (typeof isActive === 'boolean') user.isActive = isActive;

  await user.save();

  await AuditLog.create({
    action: 'UPDATE_STAFF_USER',
    entityType: 'User',
    entityId: user._id.toString(),
    performedBy: req.user?.email || req.user?.id,
    userRole: req.user?.role,
    ipAddress: req.ip,
    details: { role: user.role, isActive: user.isActive }
  });

  return ApiResponse.success(res, sanitizeUser(user), 'User updated successfully');
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword || newPassword.length < 6) {
    return ApiResponse.error(res, 'Current password and new password (min 6 chars) are required', 400);
  }

  const user = await User.findById(req.user.id);
  if (!user) return ApiResponse.error(res, 'User not found', 404);

  const valid = await bcrypt.compare(currentPassword, user.password);
  if (!valid) return ApiResponse.error(res, 'Current password is incorrect', 400);

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  await AuditLog.create({
    action: 'CHANGE_PASSWORD',
    entityType: 'User',
    entityId: user._id.toString(),
    performedBy: user.email,
    userRole: user.role,
    ipAddress: req.ip
  });

  return ApiResponse.success(res, null, 'Password updated successfully');
});

module.exports = {
  register,
  createStaffUser,
  login,
  getProfile,
  updateProfile,
  forgotPassword,
  resetPassword,
  getUsers,
  updateStaffUser,
  changePassword
};