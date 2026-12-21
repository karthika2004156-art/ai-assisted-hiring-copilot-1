const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  action: { type: String, required: true },
  entityType: { type: String, required: true },
  entityId: { type: String },
  performedBy: { type: String, default: 'System' },
  userRole: { type: String, default: '' },
  ipAddress: { type: String, default: '' },
  details: { type: Object, default: {} }
}, { timestamps: true });

module.exports = mongoose.model('AuditLog', auditLogSchema);