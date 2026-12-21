const uploadConfig = require('../config/multer');
const ApiResponse = require('../utils/apiResponse');

const uploadSingleCV = (req, res, next) => {
  const upload = uploadConfig.single('cv');
  upload(req, res, (err) => {
    if (err) {
      return ApiResponse.error(res, err.message, 400);
    }
    next();
  });
};

module.exports = { uploadSingleCV };