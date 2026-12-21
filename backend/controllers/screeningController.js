// PB19-PB21: Calculate candidate matching score, rank candidates, and show evidence/explanations
const Application = require('../models/Application');
const Vacancy = require('../models/Vacancy');
const AuditLog = require('../models/AuditLog');
const aiConfig = require('../config/aiConfig');
const { anonymizeText } = require('../services/ai/anonymizationService');
const { detectPromptInjection } = require('../services/ai/promptInjectionService');
const { matchCVWithVacancyAI } = require('../services/ai/cvMatchingService');
const { checkBiasIndicators } = require('../services/ai/biasDetectionService');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

const runScreeningForApp = async (app, vacancy) => {
  const { promptInjectionDetected, reason, sanitizedText } = detectPromptInjection(app.rawText);
  const anonymisedText = anonymizeText(sanitizedText, app.candidateName);
  const prelimBias = checkBiasIndicators(anonymisedText, 0, app.rawText);
  const matchResult = await matchCVWithVacancyAI(anonymisedText, vacancy, promptInjectionDetected || prelimBias.length > 0);
  const biasFlags = checkBiasIndicators(anonymisedText, matchResult.aiScore, app.rawText);

  app.anonymisedText = anonymisedText;
  app.aiScore = matchResult.aiScore;
  app.aiExplanation = matchResult.aiExplanation;
  app.aiRecommendation = matchResult.aiRecommendation;
  app.aiMode = matchResult.aiMode;
  app.isMock = matchResult.isMock;
  app.matchedRequiredSkills = matchResult.matchedReq;
  app.missingRequiredSkills = matchResult.missingReq;
  app.matchedPreferredSkills = matchResult.matchedPref;
  app.biasFlags = biasFlags;
  app.promptInjectionDetected = promptInjectionDetected;
  app.promptInjectionReason = reason || '';
  app.suspiciousFlag = promptInjectionDetected || biasFlags.length > 0;
  if (app.status === 'Applied') app.status = 'Screened';
  await app.save();
  return app;
};

const rescreenApplication = asyncHandler(async (req, res) => {
  const app = await Application.findById(req.params.applicationId);
  if (!app) return ApiResponse.error(res, 'Application not found', 404);

  const vacancy = await Vacancy.findById(app.vacancyId);
  if (!vacancy) return ApiResponse.error(res, 'Associated vacancy not found', 404);

  const updated = await runScreeningForApp(app, vacancy);

  await AuditLog.create({
    action: 'RESCREEN_APPLICATION',
    entityType: 'Application',
    entityId: app._id.toString(),
    performedBy: req.user?.email || req.user?.id || 'System',
    userRole: req.user?.role || '',
    ipAddress: req.ip,
    details: { aiScore: updated.aiScore, aiMode: updated.aiMode }
  });

  return ApiResponse.success(res, updated, 'Re-screening completed');
});

const getRankedCandidatesByVacancy = asyncHandler(async (req, res) => {
  const vacancy = await Vacancy.findById(req.params.vacancyId);
  if (!vacancy) return ApiResponse.error(res, 'Vacancy not found', 404);

  const candidates = await Application.find({ vacancyId: req.params.vacancyId })
    .populate('vacancyId', 'title department requiredSkills preferredSkills')
    .sort({ aiScore: -1, createdAt: 1 });

  return ApiResponse.success(res, {
    vacancy,
    aiMode: aiConfig.getActiveMode(),
    rankedCandidates: candidates
  });
});

const batchScreenVacancy = asyncHandler(async (req, res) => {
  const vacancy = await Vacancy.findById(req.params.vacancyId);
  if (!vacancy) return ApiResponse.error(res, 'Vacancy not found', 404);

  const apps = await Application.find({ vacancyId: req.params.vacancyId });
  const results = [];
  for (const app of apps) {
    results.push(await runScreeningForApp(app, vacancy));
  }

  results.sort((a, b) => b.aiScore - a.aiScore);
  return ApiResponse.success(res, results, `Screened ${results.length} applications`);
});

module.exports = { rescreenApplication, getRankedCandidatesByVacancy, batchScreenVacancy };