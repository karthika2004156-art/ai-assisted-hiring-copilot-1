const ApiResponse = require('../utils/apiResponse');

const VALID_STATUSES = ['Pending', 'Approved', 'Rejected', 'Published', 'Closed'];

const validateVacancy = (req, res, next) => {
  const { title, department, responsibilities } = req.body;
  if (!title || !String(title).trim() || !department || !String(department).trim() || !responsibilities || !String(responsibilities).trim()) {
    return ApiResponse.error(res, 'Title, department, and responsibilities are required', 400);
  }
  next();
};

const validateVacancyStatus = (req, res, next) => {
  const { status } = req.body;
  if (!status || !VALID_STATUSES.includes(status)) {
    return ApiResponse.error(res, `Invalid status. Allowed: ${VALID_STATUSES.join(', ')}`, 400);
  }
  next();
};

module.exports = { validateVacancy, validateVacancyStatus };