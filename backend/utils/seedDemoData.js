require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('../config/database');
const User = require('../models/User');
const Vacancy = require('../models/Vacancy');

const DEMO_USERS = [
  {
    name: 'Surge Candidate Demo',
    email: 'candidate@surgeglobal.demo',
    password: 'Password123!',
    role: 'Candidate',
    department: 'External',
    skills: ['React', 'JavaScript', 'Node.js', 'MongoDB']
  },
  {
    name: 'Nadia Perera (HR)',
    email: 'hr@surgeglobal.demo',
    password: 'Password123!',
    role: 'HR',
    department: 'People & Talent'
  },
  {
    name: 'Kasun Silva (Interviewer)',
    email: 'interviewer@surgeglobal.demo',
    password: 'Password123!',
    role: 'Interviewer',
    department: 'Engineering'
  },
  {
    name: 'Dinesh Jayawardena (Hiring Manager)',
    email: 'hiringmanager@surgeglobal.demo',
    password: 'Password123!',
    role: 'HiringManager',
    department: 'Engineering'
  },
  {
    name: 'Anushka Fernando (Management)',
    email: 'management@surgeglobal.demo',
    password: 'Password123!',
    role: 'Management',
    department: 'Executive'
  },
  {
    name: 'System Admin',
    email: 'admin@surgeglobal.demo',
    password: 'Password123!',
    role: 'Admin',
    department: 'IT Security'
  }
];

const DEMO_VACANCIES = [
  {
    title: 'Senior Full Stack Engineer',
    department: 'Engineering',
    location: 'Colombo / Hybrid',
    employmentType: 'Full-Time',
    salaryRange: '$3,500 - $5,000 / month',
    description: 'Lead end-to-end delivery of enterprise AI-enabled web platforms at Surge Global.',
    responsibilities: 'Architect scalable Node.js microservices, build responsive React applications, mentor engineers, and maintain high code quality.',
    requiredSkills: ['React', 'Node.js', 'MongoDB', 'JavaScript', 'REST'],
    preferredSkills: ['TypeScript', 'Docker', 'AWS', 'CI/CD'],
    experienceYears: 4,
    status: 'Published'
  },
  {
    title: 'AI & Data Solutions Specialist',
    department: 'AI & Analytics',
    location: 'Remote / Colombo',
    employmentType: 'Full-Time',
    salaryRange: '$3,200 - $4,800 / month',
    description: 'Design ethical, explainable NLP and LLM workflows for enterprise clients.',
    responsibilities: 'Develop document parsing pipelines, implement prompt-injection safeguards, evaluate model fairness, and deploy Python/Node APIs.',
    requiredSkills: ['Python', 'NLP', 'Machine Learning', 'REST', 'SQL'],
    preferredSkills: ['FastAPI', 'Docker', 'AWS', 'TypeScript'],
    experienceYears: 3,
    status: 'Published'
  },
  {
    title: 'Product UI/UX Designer',
    department: 'Design',
    location: 'Colombo / Hybrid',
    employmentType: 'Full-Time',
    salaryRange: '$2,400 - $3,400 / month',
    description: 'Craft clean, accessible B2B SaaS dashboards and enterprise design systems.',
    responsibilities: 'Create wireframes, interactive prototypes in Figma, conduct usability testing, and collaborate closely with frontend engineers.',
    requiredSkills: ['Figma', 'HTML', 'CSS', 'Agile'],
    preferredSkills: ['Tailwind', 'React', 'Testing'],
    experienceYears: 3,
    status: 'Pending'
  }
];

const seed = async () => {
  await connectDB();
  const hashedPassword = await bcrypt.hash('Password123!', 10);

  let hrUser = null;
  let mgmtUser = null;

  for (const u of DEMO_USERS) {
    let existing = await User.findOne({ email: u.email });
    if (!existing) {
      existing = await User.create({ ...u, password: hashedPassword });
      console.log(`Seeded user: ${u.email} (${u.role})`);
    }
    if (u.role === 'HR') hrUser = existing;
    if (u.role === 'Management') mgmtUser = existing;
  }

  for (const v of DEMO_VACANCIES) {
    const existing = await Vacancy.findOne({ title: v.title });
    if (!existing) {
      await Vacancy.create({
        ...v,
        createdBy: hrUser?._id,
        approvedBy: v.status === 'Published' ? mgmtUser?._id : null,
        approvedAt: v.status === 'Published' ? new Date() : null
      });
      console.log(`Seeded vacancy: ${v.title} (${v.status})`);
    }
  }

  console.log('Demo seed completed.');
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
