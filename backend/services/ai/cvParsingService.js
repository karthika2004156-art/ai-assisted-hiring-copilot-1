const fs = require('fs');
const path = require('path');
const { PDFParse } = require('pdf-parse');
const mammoth = require('mammoth');

const COMMON_SKILLS = [
  'JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'MySQL',
  'Python', 'Django', 'FastAPI', 'Java', 'Spring Boot', 'Docker', 'Kubernetes', 'AWS', 'Azure',
  'GCP', 'Git', 'CI/CD', 'REST', 'GraphQL', 'Tailwind', 'HTML', 'CSS', 'Redux', 'Next.js',
  'Machine Learning', 'NLP', 'SQL', 'Agile', 'Scrum', 'Testing', 'Jest', 'Playwright', 'Figma'
];

const parsePDFBuffer = async (buffer) => {
  const parser = new PDFParse({ data: buffer });
  try {
    const data = await parser.getText();
    return (data?.text || '').replace(/\s+/g, ' ').trim();
  } finally {
    await parser.destroy().catch(() => {});
  }
};

const parseDOCXBuffer = async (buffer) => {
  const result = await mammoth.extractRawText({ buffer });
  return (result?.value || '').replace(/\s+/g, ' ').trim();
};

const parseCVFile = async (filePath) => {
  const buffer = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.docx') {
    return await parseDOCXBuffer(buffer);
  }
  return await parsePDFBuffer(buffer);
};

// Preserved alias for existing callers
const parseCVFromPDF = async (filePath) => parseCVFile(filePath);

const extractStructuredCVInfo = (rawText = '') => {
  const lower = rawText.toLowerCase();
  const skills = COMMON_SKILLS.filter((skill) => lower.includes(skill.toLowerCase()));

  const expMatch =
    rawText.match(/(\d+)\+?\s*(?:years?|yrs?)\s*(?:of\s*)?(?:experience|exp)/i) ||
    rawText.match(/experience\s*[:\-]?\s*(\d+)\+?\s*(?:years?|yrs?)/i);
  const experienceYears = expMatch ? Math.min(40, parseInt(expMatch[1], 10)) : 0;

  let education = 'Not specified';
  if (/ph\.?d|doctorate/i.test(rawText)) education = 'Doctorate / PhD';
  else if (/m\.?sc|master|mba|m\.?eng/i.test(rawText)) education = "Master's Degree";
  else if (/b\.?sc|bachelor|b\.?eng|b\.?tech|undergraduate/i.test(rawText)) education = "Bachelor's Degree";
  else if (/diploma|associate/i.test(rawText)) education = 'Diploma / Associate';

  const summary = rawText.slice(0, 260) + (rawText.length > 260 ? '...' : '');
  return { skills, experienceYears, education, summary };
};

module.exports = { parseCVFromPDF, parseCVFile, extractStructuredCVInfo };