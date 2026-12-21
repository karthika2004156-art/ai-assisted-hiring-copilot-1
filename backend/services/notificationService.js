const Notification = require('../models/Notification');

const createNotification = async ({ userId, recipientEmail, title, message, type = 'INFO' }) => {
  return await Notification.create({ userId, recipientEmail, title, message, type });
};

module.exports = { createNotification };