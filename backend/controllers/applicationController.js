// PB12 & PB13: CV upload validation and candidate application submission
// PB14: Associate candidate application with selected vacancy
// PB15: Extract structured candidate profile information from uploaded CVs
// PB16: Anonymise configured personal identifiers in screening view
// PB17: Analyse candidate skills explicitly stated in parsed CV
// PB18: Compare candidate education and experience with vacancy requirements
// PB22-PB25: HR view ranked candidates, review evidence, and manual shortlist/reject decisions
const fs = require('fs');
const path = require('path');
const Application = require('../models/Application');
const Vacancy = require('../models/Vacancy');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const { parseCVFile, extractStructuredCVInfo } = require('../services/ai/cvParsingService');
const { anonymizeText } = require('../services/ai/anonymizationService');
const { detectPromptInjection } = require('../services/ai/promptInjectionService');
const { checkBiasIndicators } = require('../services/ai/biasDetectionService');
const { matchCVWithVacancyAI } = require('../services/ai/cvMatchingService');
const { createNotification } = require('../services/notificationService');
const { sendEmail } = require('../services/emailService');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

const submitApplication = asyncHandler(async (req, res) => {
  const { vacancyId, candidateName, candidateEmail, phone, coverLetter } = req.body;
  const vacancy = await Vacancy.findById(vacancyId);
  if (!vacancy) return ApiResponse.error(res, 'Vacancy not found', 404);
  if (vacancy.status !== 'Published') {
    return ApiResponse.error(res, 'This vacancy is not currently open for applications', 400);
  }

  const rawText = await parseCVFile(req.file.path);
  const extractedInfo = extractStructuredCVInfo(rawText);
  const { promptInjectionDetected, reason: promptInjectionReason, sanitizedText } = detectPromptInjection(rawText);
  const anonymisedText = anonymizeText(sanitizedText, candidateName);

  // Preliminary bias check + AI matching (human-in-the-loop: never auto-shortlists or auto-rejects)
  const prelimBias = checkBiasIndicators(anonymisedText, 0, rawText);
  const prelimSuspicious = promptInjectionDetected || prelimBias.length > 0;
  const matchResult = await matchCVWithVacancyAI(anonymisedText, vacancy, prelimSuspicious);
  const biasFlags = checkBiasIndicators(anonymisedText, matchResult.aiScore, rawText);
  const suspiciousFlag = promptInjectionDetected || biasFlags.length > 0;

  // All screened applications remain at 'Screened' until a human HR user makes a decision
  const status = 'Screened';

  const application = await Application.create({
    vacancyId,
    candidateId: req.user?.id || null,
    candidateName: String(candidateName).trim(),
    candidateEmail: String(candidateEmail).toLowerCase().trim(),
    phone: phone || '',
    coverLetter: coverLetter || '',
    cvFileUrl: `/uploads/cvs/${req.file.filename}`,
    cvOriginalName: req.file.originalname,
    cvMimeType: req.file.mimetype,
    rawText,
    anonymisedText,
    extractedInfo,
    aiScore: matchResult.aiScore,
    aiExplanation: matchResult.aiExplanation,
    aiRecommendation: matchResult.aiRecommendation,
    aiMode: matchResult.aiMode,
    isMock: matchResult.isMock,
    matchedRequiredSkills: matchResult.matchedReq,
    missingRequiredSkills: matchResult.missingReq,
    matchedPreferredSkills: matchResult.matchedPref,
    biasFlags,
    promptInjectionDetected,
    promptInjectionReason: promptInjectionReason || '',
    suspiciousFlag,
    status
  });

  await createNotification({
    userId: req.user?.id || null,
    recipientEmail: application.candidateEmail,
    title: 'Application Received',
    message: `Your application for ${vacancy.title} has been received and processed for HR review.`,
    type: 'INFO',
    relatedEntityType: 'Application',
    relatedEntityId: application._id.toString()
  });

  await sendEmail({
    to: application.candidateEmail,
    subject: `Surge Global — Application Received: ${vacancy.title}`,
    text: `Dear ${application.candidateName},\n\nThank you for applying for ${vacancy.title} (${vacancy.department}). Your application ID is ${application._id}. Our HR team will review your profile shortly.`
  });

  if (suspiciousFlag) {
    const hrUsers = await User.find({ role: { $in: ['HR', 'Admin'] }, isActive: true }).select('_id email');
    await Promise.all(
      hrUsers.map((hr) =>
        createNotification({
          userId: hr._id,
          recipientEmail: hr.email,
          title: 'Security / Bias Flag in Application',
          message: `Application for ${vacancy.title} from ${application.candidateName} triggered review flags (${promptInjectionDetected ? 'Prompt Injection' : 'Bias/Content Check'}).`,
          type: 'ALERT',
          relatedEntityType: 'Application',
          relatedEntityId: application._id.toString()
        })
      )
    );
  }

  await AuditLog.create({
    action: 'SUBMIT_APPLICATION',
    entityType: 'Application',
    entityId: application._id.toString(),
    performedBy: application.candidateEmail,
    userRole: req.user?.role || 'Candidate',
    ipAddress: req.ip,
    details: { vacancyId, aiScore: application.aiScore, aiMode: application.aiMode, suspiciousFlag }
  });

  return ApiResponse.success(res, application, 'Application submitted and screened (awaiting HR review)', 201);
});

const getApplications = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.vacancyId) filter.vacancyId = req.query.vacancyId;
  if (req.query.status) filter.status = req.query.status;
  if (req.query.flagged === 'true') filter.suspiciousFlag = true;
  if (req.query.search) {
    const regex = new RegExp(req.query.search, 'i');
    filter.$or = [{ candidateName: regex }, { candidateEmail: regex }];
  }

  const apps = await Application.find(filter)
    .populate('vacancyId', 'title department location')
    .sort({ aiScore: -1, createdAt: -1 });
  return ApiResponse.success(res, apps);
});

const getMyApplications = asyncHandler(async (req, res) => {
  const apps = await Application.find({
    $or: [{ candidateId: req.user.id }, { candidateEmail: String(req.user.email).toLowerCase() }]
  })
    .populate('vacancyId', 'title department location employmentType status')
    .sort({ createdAt: -1 })
    .select('-rawText -anonymisedText -hrNotes');

  return ApiResponse.success(res, apps);
});

const getApplicationById = asyncHandler(async (req, res) => {
  const app = await Application.findById(req.params.id).populate('vacancyId');
  if (!app) return ApiResponse.error(res, 'Application not found', 404);

  if (req.user.role === 'Candidate') {
    const owns =
      (app.candidateId && app.candidateId.toString() === req.user.id) ||
      app.candidateEmail === String(req.user.email).toLowerCase();
    if (!owns) return ApiResponse.error(res, 'Not authorized to view this application', 403);
    const safeApp = app.toObject();
    delete safeApp.rawText;
    delete safeApp.anonymisedText;
    delete safeApp.hrNotes;
    return ApiResponse.success(res, safeApp);
  }

  return ApiResponse.success(res, app);
});

const downloadApplicationCV = asyncHandler(async (req, res) => {
  const app = await Application.findById(req.params.id);
  if (!app) return ApiResponse.error(res, 'Application not found', 404);

  if (req.user.role === 'Candidate') {
    const owns =
      (app.candidateId && app.candidateId.toString() === req.user.id) ||
      app.candidateEmail === String(req.user.email).toLowerCase();
    if (!owns) return ApiResponse.error(res, 'Not authorized to download this CV', 403);
  }

  const safeFilename = path.basename(app.cvFileUrl || '');
  const resolvedPath = path.join(__dirname, '..', 'uploads', 'cvs', safeFilename);
  if (!safeFilename || !fs.existsSync(resolvedPath)) {
    return ApiResponse.error(res, 'CV file not found on server', 404);
  }

  await AuditLog.create({
    action: 'DOWNLOAD_CV',
    entityType: 'Application',
    entityId: app._id.toString(),
    performedBy: req.user?.email || req.user?.id,
    userRole: req.user?.role,
    ipAddress: req.ip
  });

  return res.download(resolvedPath, app.cvOriginalName || safeFilename);
});

const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status, hrNotes } = req.body;
  const application = await Application.findById(req.params.id).populate('vacancyId', 'title department');
  if (!application) return ApiResponse.error(res, 'Application not found', 404);

  application.status = status;
  if (hrNotes !== undefined) application.hrNotes = hrNotes;
  if (status === 'Shortlisted') {
    application.shortlistedBy = req.user.id;
    application.shortlistedAt = new Date();
  }
  if (status === 'Hired') {
    application.finalDecision = 'Hired';
    application.hiredAt = new Date();
  } else if (status === 'Rejected') {
    application.finalDecision = 'Rejected';
  }
  await application.save();

  await createNotification({
    userId: application.candidateId || null,
    recipientEmail: application.candidateEmail,
    title: `Application Status Updated: ${status}`,
    message: `Your application for ${application.vacancyId?.title || 'the position'} is now ${status}.`,
    type: status === 'Shortlisted' || status === 'Hired' ? 'DECISION' : 'INFO',
    relatedEntityType: 'Application',
    relatedEntityId: application._id.toString()
  });

  await AuditLog.create({
    action: 'UPDATE_APPLICATION_STATUS',
    entityType: 'Application',
    entityId: application._id.toString(),
    performedBy: req.user?.email || req.user?.id,
    userRole: req.user?.role,
    ipAddress: req.ip,
    details: { status, hrNotes }
  });

  return ApiResponse.success(res, application, 'Application status updated');
});

module.exports = {
  submitApplication,
  getApplications,
  getMyApplications,
  getApplicationById,
  downloadApplicationCV,
  updateApplicationStatus
};