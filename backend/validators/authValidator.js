const ApiResponse = require('../utils/apiResponse');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !String(name).trim() || !email || !EMAIL_REGEX.test(email) || !password || password.length < 6) {
    return ApiResponse.error(res, 'Name, valid email, and password (min 6 chars) are required', 400);
  }
  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !EMAIL_REGEX.test(email) || !password) {
    return ApiResponse.error(res, 'Valid email and password are required', 400);
  }
  next();
};

const validateForgotPassword = (req, res, next) => {
  const { email } = req.body;
  if (!email || !EMAIL_REGEX.test(email)) {
    return ApiResponse.error(res, 'Valid email is required', 400);
  }
  next();
};

const validateResetPassword = (req, res, next) => {
  const { token, password } = req.body;
  if (!token || !password || password.length < 6) {
    return ApiResponse.error(res, 'Valid reset token and new password (min 6 chars) are required', 400);
  }
  next();
};

module.exports = { validateRegister, validateLogin, validateForgotPassword, validateResetPassword };