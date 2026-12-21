// PB12 & PB13: CV upload validation and candidate application submission
// PB22-PB25: HR view ranked candidates, review evidence, and manual shortlist/reject decisions
const express = require('express');
const router = express.Router();
const {
  submitApplication,
  getApplications,
  getMyApplications,
  getApplicationById,
  downloadApplicationCV,
  updateApplicationStatus
} = require('../controllers/applicationController');
const { uploadSingleCV } = require('../middleware/uploadMiddleware');
const { validateApplication, validateApplicationStatus } = require('../validators/applicationValidator');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

// Sprint 1: CV upload requires a logged-in candidate account (no upload before login)
router.post('/', protect, uploadSingleCV, validateApplication, submitApplication);
router.get('/my', protect, getMyApplications);
router.get('/', protect, authorizeRoles('HR', 'HiringManager', 'Management', 'Admin', 'Interviewer'), getApplications);
router.get('/:id', protect, getApplicationById);
router.get('/:id/cv', protect, downloadApplicationCV);
router.put('/:id/status', protect, authorizeRoles('HR', 'HiringManager', 'Management', 'Admin'), validateApplicationStatus, updateApplicationStatus);

module.exports = router;