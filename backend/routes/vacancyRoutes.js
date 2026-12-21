// PB01: Vacancy creation feature
// PB05: Update existing vacancy feature
// PB07: Approve submitted vacancy
// PB08: Reject submitted vacancy
// PB09: Publish approved vacancy
const express = require('express');
const router = express.Router();
const {
  createVacancy,
  getVacancies,
  getVacancyById,
  updateVacancy,
  updateVacancyStatus,
  deleteVacancy
} = require('../controllers/vacancyController');
const { validateVacancy, validateVacancyStatus } = require('../validators/vacancyValidator');
const { protect, optionalProtect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.post('/', protect, authorizeRoles('HR', 'HiringManager', 'Management', 'Admin'), validateVacancy, createVacancy);
router.get('/', optionalProtect, getVacancies);
router.get('/:id', optionalProtect, getVacancyById);
router.put('/:id', protect, authorizeRoles('HR', 'HiringManager', 'Management', 'Admin'), updateVacancy);
router.put('/:id/status', protect, authorizeRoles('Management', 'HiringManager', 'HR', 'Admin'), validateVacancyStatus, updateVacancyStatus);
router.delete('/:id', protect, authorizeRoles('HR', 'Management', 'Admin'), deleteVacancy);

module.exports = router;