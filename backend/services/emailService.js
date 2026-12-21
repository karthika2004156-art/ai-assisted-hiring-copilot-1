const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, text, html }) => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.log(`[Email Service - Development Mock Mode] To: ${to} | Subject: ${subject}\nBody: ${text}`);
    return { sent: true, mode: 'development-mock', to, subject };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    });

    await transporter.sendMail({
      from: `"Surge Global Hiring Copilot" <${SMTP_USER}>`,
      to,
      subject,
      text,
      html
    });
    return { sent: true, mode: 'smtp', to, subject };
  } catch (err) {
    console.warn(`[Email Service Fallback] SMTP error: ${err.message}`);
    return { sent: false, mode: 'fallback-log', to, subject, error: err.message };
  }
};

module.exports = { sendEmail };