const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  vacancyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vacancy', required: true },
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  candidateName: { type: String, required: true, trim: true },
  candidateEmail: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, default: '' },
  coverLetter: { type: String, default: '' },
  cvFileUrl: { type: String, required: true },
  cvOriginalName: { type: String, default: '' },
  cvMimeType: { type: String, default: '' },
  rawText: { type: String, default: '' },
  anonymisedText: { type: String, default: '' },
  extractedInfo: {
    skills: [{ type: String }],
    experienceYears: { type: Number, default: 0 },
    education: { type: String, default: '' },
    summary: { type: String, default: '' }
  },
  aiScore: { type: Number, default: 0 },
  aiExplanation: { type: String, default: '' },
  aiRecommendation: { type: String, default: 'Human Review Required' },
  aiMode: { type: String, default: 'development-mock' },
  isMock: { type: Boolean, default: true },
  matchedRequiredSkills: [{ type: String }],
  missingRequiredSkills: [{ type: String }],
  matchedPreferredSkills: [{ type: String }],
  biasFlags: [{ type: String }],
  promptInjectionDetected: { type: Boolean, default: false },
  promptInjectionReason: { type: String, default: '' },
  suspiciousFlag: { type: Boolean, default: false },
  hrNotes: { type: String, default: '' },
  shortlistedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  shortlistedAt: { type: Date, default: null },
  finalDecision: {
    type: String,
    enum: ['Pending', 'Hired', 'Rejected'],
    default: 'Pending'
  },
  offerLetterText: { type: String, default: '' },
  hiredAt: { type: Date, default: null },
  status: {
    type: String,
    enum: ['Applied', 'Screened', 'Shortlisted', 'Rejected', 'OnHold', 'Hired'],
    default: 'Applied'
  }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);