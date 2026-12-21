const ApiResponse = require('../utils/apiResponse');

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return ApiResponse.error(res, `Role '${req.user?.role || 'Guest'}' is not permitted`, 403);
    }
    next();
  };
};

module.exports = { authorizeRoles };