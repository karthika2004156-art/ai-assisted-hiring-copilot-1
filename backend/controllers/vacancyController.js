// PB01: Vacancy creation feature
// PB02: Vacancy responsibilities support
// PB03: Required and preferred skills support
// PB04: Qualifications and experience requirements
// PB05: Update existing vacancy feature
// PB06: Review submitted vacancies awaiting approval
// PB07: Approve submitted vacancy
// PB08: Reject submitted vacancy
// PB09: Publish approved vacancy
// PB10 & PB11: Browse published vacancies and view vacancy details
// PB15: Extract structured candidate profile information from uploaded CVs
// PB16: Anonymise configured personal identifiers in screening view
// PB17: Analyse candidate skills explicitly stated in parsed CV
// PB18: Compare candidate education and experience with vacancy requirements
const Vacancy = require('../models/Vacancy');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const { createNotification } = require('../services/notificationService');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

const normalizeSkills = (val) => {
  if (Array.isArray(val)) return val.map((s) => String(s).trim()).filter(Boolean);
  if (typeof val === 'string') return val.split(',').map((s) => s.trim()).filter(Boolean);
  return [];
};

const createVacancy = asyncHandler(async (req, res) => {
  const payload = {
    title: req.body.title,
    department: req.body.department,
    location: req.body.location || 'Colombo / Hybrid',
    employmentType: req.body.employmentType || 'Full-Time',
    salaryRange: req.body.salaryRange || 'Competitive',
    description: req.body.description || '',
    responsibilities: req.body.responsibilities,
    requiredSkills: normalizeSkills(req.body.requiredSkills),
    preferredSkills: normalizeSkills(req.body.preferredSkills),
    experienceYears: Number(req.body.experienceYears) || 0,
    closingDate: req.body.closingDate || null,
    status: 'Pending',
    createdBy: req.user?.id
  };

  const vacancy = await Vacancy.create(payload);

  await AuditLog.create({
    action: 'CREATE_VACANCY',
    entityType: 'Vacancy',
    entityId: vacancy._id.toString(),
    performedBy: req.user?.email || req.user?.id || 'System',
    userRole: req.user?.role || '',
    ipAddress: req.ip,
    details: { title: vacancy.title, department: vacancy.department }
  });

  const approvers = await User.find({ role: { $in: ['Management', 'HiringManager'] }, isActive: true }).select('_id email');
  await Promise.all(
    approvers.map((u) =>
      createNotification({
        userId: u._id,
        recipientEmail: u.email,
        title: 'Vacancy Pending Approval',
        message: `New vacancy "${vacancy.title}" (${vacancy.department}) requires approval.`,
        type: 'ALERT',
        relatedEntityType: 'Vacancy',
        relatedEntityId: vacancy._id.toString()
      })
    )
  );

  return ApiResponse.success(res, vacancy, 'Vacancy created and submitted for approval', 201);
});

const getVacancies = asyncHandler(async (req, res) => {
  const isStaff = req.user && ['Admin', 'Management', 'HR', 'HiringManager', 'Interviewer'].includes(req.user.role);
  const filter = {};

  if (!isStaff) {
    filter.status = 'Published';
  } else if (req.query.status) {
    filter.status = req.query.status;
  }

  if (req.query.department) {
    filter.department = new RegExp(req.query.department, 'i');
  }
  if (req.query.search) {
    const regex = new RegExp(req.query.search, 'i');
    filter.$or = [{ title: regex }, { department: regex }, { responsibilities: regex }];
  }

  const vacancies = await Vacancy.find(filter)
    .populate('createdBy', 'name email')
    .populate('approvedBy', 'name email')
    .sort({ createdAt: -1 });
  return ApiResponse.success(res, vacancies);
});

const getVacancyById = asyncHandler(async (req, res) => {
  const vacancy = await Vacancy.findById(req.params.id)
    .populate('createdBy', 'name email')
    .populate('approvedBy', 'name email');
  if (!vacancy) return ApiResponse.error(res, 'Vacancy not found', 404);

  const isStaff = req.user && ['Admin', 'Management', 'HR', 'HiringManager', 'Interviewer'].includes(req.user.role);
  if (!isStaff && vacancy.status !== 'Published') {
    return ApiResponse.error(res, 'Vacancy not available', 404);
  }

  return ApiResponse.success(res, vacancy);
});

const updateVacancy = asyncHandler(async (req, res) => {
  const vacancy = await Vacancy.findById(req.params.id);
  if (!vacancy) return ApiResponse.error(res, 'Vacancy not found', 404);

  const updatableFields = [
    'title',
    'department',
    'location',
    'employmentType',
    'salaryRange',
    'description',
    'responsibilities',
    'experienceYears',
    'closingDate'
  ];
  updatableFields.forEach((field) => {
    if (req.body[field] !== undefined) vacancy[field] = req.body[field];
  });
  if (req.body.requiredSkills !== undefined) vacancy.requiredSkills = normalizeSkills(req.body.requiredSkills);
  if (req.body.preferredSkills !== undefined) vacancy.preferredSkills = normalizeSkills(req.body.preferredSkills);

  await vacancy.save();

  await AuditLog.create({
    action: 'UPDATE_VACANCY',
    entityType: 'Vacancy',
    entityId: vacancy._id.toString(),
    performedBy: req.user?.email || req.user?.id || 'System',
    userRole: req.user?.role || '',
    ipAddress: req.ip
  });

  return ApiResponse.success(res, vacancy, 'Vacancy updated');
});

const updateVacancyStatus = asyncHandler(async (req, res) => {
  const { status, approvalComments } = req.body;
  const vacancy = await Vacancy.findById(req.params.id).populate('createdBy', 'email name');
  if (!vacancy) return ApiResponse.error(res, 'Vacancy not found', 404);

  if (['Approved', 'Rejected'].includes(status) && !['Management', 'HiringManager', 'Admin'].includes(req.user.role)) {
    return ApiResponse.error(res, 'Only Management, HiringManager, or Admin can approve or reject vacancies', 403);
  }
  if (status === 'Published' && !['Approved', 'Published'].includes(vacancy.status) && !['Management', 'Admin'].includes(req.user.role)) {
    return ApiResponse.error(res, 'Vacancy must be approved before HR can publish it', 400);
  }

  vacancy.status = status;
  if (approvalComments !== undefined) vacancy.approvalComments = approvalComments;
  if (['Approved', 'Rejected'].includes(status)) {
    vacancy.approvedBy = req.user.id;
    vacancy.approvedAt = new Date();
  }
  await vacancy.save();

  await AuditLog.create({
    action: 'UPDATE_VACANCY_STATUS',
    entityType: 'Vacancy',
    entityId: vacancy._id.toString(),
    performedBy: req.user?.email || req.user?.id,
    userRole: req.user?.role,
    ipAddress: req.ip,
    details: { status, approvalComments }
  });

  if (vacancy.createdBy) {
    await createNotification({
      userId: vacancy.createdBy._id,
      recipientEmail: vacancy.createdBy.email,
      title: `Vacancy ${status}`,
      message: `Vacancy "${vacancy.title}" status updated to ${status}.${approvalComments ? ` Note: ${approvalComments}` : ''}`,
      type: status === 'Rejected' ? 'ALERT' : 'INFO',
      relatedEntityType: 'Vacancy',
      relatedEntityId: vacancy._id.toString()
    });
  }

  return ApiResponse.success(res, vacancy, 'Vacancy status updated');
});

const deleteVacancy = asyncHandler(async (req, res) => {
  const vacancy = await Vacancy.findByIdAndUpdate(req.params.id, { status: 'Closed' }, { new: true });
  if (!vacancy) return ApiResponse.error(res, 'Vacancy not found', 404);

  await AuditLog.create({
    action: 'CLOSE_VACANCY',
    entityType: 'Vacancy',
    entityId: vacancy._id.toString(),
    performedBy: req.user?.email || req.user?.id,
    userRole: req.user?.role,
    ipAddress: req.ip
  });

  return ApiResponse.success(res, vacancy, 'Vacancy closed');
});

module.exports = {
  createVacancy,
  getVacancies,
  getVacancyById,
  updateVacancy,
  updateVacancyStatus,
  deleteVacancy
};