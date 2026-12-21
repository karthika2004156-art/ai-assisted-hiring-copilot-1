// PB01: Vacancy creation feature
// PB02: Vacancy responsibilities support
// PB03: Required and preferred skills support
// PB04: Qualifications and experience requirements
const mongoose = require('mongoose');

const vacancySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  department: { type: String, required: true, trim: true },
  location: { type: String, default: 'Colombo / Hybrid', trim: true },
  employmentType: {
    type: String,
    enum: ['Full-Time', 'Part-Time', 'Contract', 'Internship'],
    default: 'Full-Time'
  },
  salaryRange: { type: String, default: 'Competitive' },
  description: { type: String, default: '' },
  responsibilities: { type: String, required: true },
  requiredSkills: [{ type: String }],
  preferredSkills: [{ type: String }],
  experienceYears: { type: Number, default: 0 },
  closingDate: { type: Date, default: null },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected', 'Published', 'Closed'],
    default: 'Pending'
  },
  approvalComments: { type: String, default: '' },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedAt: { type: Date, default: null },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Vacancy', vacancySchema);