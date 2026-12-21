# Surge Global — AI-Assisted Hiring Copilot

An enterprise full-stack recruitment platform built on **Node.js, Express.js, MongoDB, React.js (Vite), and Tailwind CSS**. The existing `backend/` has been preserved, secured, and extended to cover all nine functional requirements (`FR01`–`FR09`), paired with a complete five-role React frontend (`frontend/`).

---

## Project Structure

```
ai_assisted_hiring_copilot/
├── backend/                  # Preserved & updated Node.js/Express/MongoDB backend
│   ├── config/               # database.js, multer.js (PDF/DOCX), aiConfig.js
│   ├── controllers/          # auth, vacancy, application, screening, interview, feedback, dashboard, notification, report
│   ├── logs/                 # Centralized error log output
│   ├── middleware/           # authMiddleware, roleMiddleware, uploadMiddleware, errorMiddleware
│   ├── models/               # User, Vacancy, Application, Interview, Feedback, Notification, AuditLog
│   ├── routes/               # 9 REST API route modules
│   ├── services/             # emailService, notificationService, pdfService, reportService
│   │   └── ai/               # cvParsing, anonymization, promptInjection, biasDetection, cvMatching, interviewQuestion, feedbackSummary, aiClient
│   ├── tests/                # Unit, security, AI, and E2E FR01-FR09 verification tests
│   ├── uploads/cvs/          # Protected CV storage (never exposed statically)
│   ├── utils/                # apiResponse, asyncHandler, generateToken, seedDemoData
│   ├── validators/           # Request validation middleware
│   └── server.js             # Express 5 app with Helmet, CORS, rate limiting, and API routes
├── frontend/                 # React + Vite + Tailwind CSS application
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/       # common, dashboard, forms, tables, charts
│       ├── context/          # AuthContext, ToastContext
│       ├── data/             # Role-based navigation config
│       ├── hooks/            # useAuth, useToast
│       ├── layouts/          # PublicLayout, DashboardLayout
│       ├── pages/            # public, auth, candidate, hr, interviewer, hiring-manager, management
│       ├── routes/           # ProtectedRoute, AppRoutes
│       ├── services/         # Centralized Axios API client (api.js)
│       └── utils/            # constants, formatters
└── README.md
```

---

## Functional Requirements Implemented

| ID | Requirement | Key Implementation |
|---|---|---|
| **FR01** | Vacancy Creation | `POST /api/vacancies` (`HR`, `HiringManager`, `Management`, `Admin`) creates requisitions in `Pending` status with audit logging & approver notifications. |
| **FR02** | Vacancy Approval & Publishing | `PUT /api/vacancies/:id/status` allows `Management` / `HiringManager` / `Admin` to approve/reject and `HR` to publish; public `GET /api/vacancies` only exposes `Published` roles. |
| **FR03** | Candidate Applications | `POST /api/applications` accepts PDF & DOCX CVs (up to 5MB), validates fields, stores files privately outside static web paths, and emails confirmation. |
| **FR04** | AI CV Screening | Extracts PDF/DOCX text, detects & sanitizes prompt injections, anonymizes PII, checks bias indicators, and produces explainable skill matching (`openai` or explicitly labelled `development-mock`). Never auto-shortlists or auto-rejects. |
| **FR05** | HR Shortlisting | `PUT /api/applications/:id/status` enables human HR decisions (`Shortlisted`, `OnHold`, `Rejected`) with notes and candidate notifications. |
| **FR06** | Interviews & Assessments | `POST /api/interviews` schedules panels and generates tailored AI interview question packs (`POST /api/interviews/:id/questions` to refresh). |
| **FR07** | Feedback & Progression | `POST /api/feedback` records technical, communication, and culture-fit scores, and generates an AI feedback summary with pass/fail threshold evaluation. |
| **FR08** | Final Hiring Decision | `PUT /api/interviews/:id/decision` records `Hired` or `Rejected` (by `HiringManager`, `Management`, or `Admin`), updates application status, and generates an employment offer letter. |
| **FR09** | Notifications & Reports | Role-scoped notifications (`GET /api/notifications`), live KPIs (`GET /api/dashboard/stats`), hiring reports (`GET /api/reports/hiring`), and CSV/PDF/JSON exports (`GET /api/reports/export`). |

---

## Security & Ethical AI Controls

- **Protected CV Storage**: `/uploads` is **not** exposed as static files; CVs are downloaded solely via `GET /api/applications/:id/cv` with JWT verification, role/ownership checks, and `AuditLog` tracking.
- **HTTP & Auth Hardening**: `helmet`, `cors`, `express-rate-limit` on `/api` and `/api/auth`, `bcryptjs` password hashing, JWT RBAC (`protect` + `authorizeRoles`), and centralized error handling.
- **Untrusted CV Handling**: CV contents are sanitized for adversarial instructions (`promptInjectionService.js`), anonymized (`anonymizationService.js`), and delimited as untrusted candidate data when calling OpenAI.
- **Explicit Mock Fallback**: When `OPENAI_API_KEY` is unavailable or `AI_MODEL_PROVIDER` is set to mock/rule-based, responses explicitly return `aiMode: "development-mock"` and `isMock: true`.

---

## Environment Configuration

### Backend (`backend/.env`)
Preserve your existing `.env` credentials. Required keys:
- `PORT=5000`
- `MONGO_URI=<your-mongodb-connection-string>`
- `JWT_SECRET=<your-jwt-secret>`
- `JWT_EXPIRE=7d`
- `NODE_ENV=development`
- `AI_MODEL_PROVIDER=rule-based-or-openai`
- `OPENAI_API_KEY=` *(optional; leave empty for explicitly labelled development mock mode)*
- `SMTP_HOST=`, `SMTP_PORT=`, `SMTP_USER=`, `SMTP_PASS=` *(optional; logs mock emails when unconfigured)*

### Frontend (`frontend/.env`, optional)
- `VITE_API_URL=http://localhost:5000/api` (defaults to `http://localhost:5000/api`)

---

## Setup & Running Locally

### 1. Backend
```bash
cd backend
npm install
npm run seed    # Seeds 6 demo role accounts and 3 sample vacancies
npm start       # Starts Express server on http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev     # Starts Vite dev server on http://localhost:5173
```

### Seeded Demo Accounts (`Password123!` for all)
| Role | Email |
|---|---|
| Candidate | `candidate@surgeglobal.demo` |
| HR | `hr@surgeglobal.demo` |
| Interviewer | `interviewer@surgeglobal.demo` |
| HiringManager | `hiringmanager@surgeglobal.demo` |
| Management | `management@surgeglobal.demo` |
| Admin | `admin@surgeglobal.demo` |

---

## API Reference Summary

- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/auth/profile`, `PUT /api/auth/profile`, `GET /api/auth/users`
- **Vacancies**: `GET /api/vacancies`, `GET /api/vacancies/:id`, `POST /api/vacancies`, `PUT /api/vacancies/:id`, `PUT /api/vacancies/:id/status`, `DELETE /api/vacancies/:id`
- **Applications**: `POST /api/applications`, `GET /api/applications`, `GET /api/applications/my`, `GET /api/applications/:id`, `GET /api/applications/:id/cv`, `PUT /api/applications/:id/status`
- **Screening**: `POST /api/screening/rescreen/:applicationId`, `GET /api/screening/vacancy/:vacancyId`, `POST /api/screening/batch/:vacancyId`
- **Interviews**: `POST /api/interviews`, `GET /api/interviews`, `GET /api/interviews/:id`, `PUT /api/interviews/:id`, `POST /api/interviews/:id/questions`, `PUT /api/interviews/:id/feedback`, `PUT /api/interviews/:id/decision`
- **Feedback**: `GET /api/feedback`, `POST /api/feedback`, `GET /api/feedback/:interviewId`
- **Dashboard & Notifications**: `GET /api/dashboard/stats`, `GET /api/notifications`, `PUT /api/notifications/read-all`, `PUT /api/notifications/:id/read`
- **Reports**: `GET /api/reports/hiring`, `GET /api/reports/export?format=csv|pdf|json`, `GET /api/reports/audit-logs`

---

## Verified Test Results

- `backend`: `npm test` (`tests/runAllTests.js`) passed all 5 suites:
  - `auth.test.js`
  - `vacancy.test.js`
  - `application.test.js`
  - `screening.test.js`
  - `securityAndAI.test.js` (AI anonymization, prompt-injection sanitization, bias flagging, skill extraction, question generation, feedback summarization, `/uploads` blocked at 404, protected endpoints return 401 when unauthenticated)
- `backend`: `node tests/e2eFR.test.js` connected to MongoDB Atlas and passed end-to-end verification of `FR01` through `FR09` (vacancy creation, approval/publishing, PDF CV submission & AI screening without auto-shortlisting, protected CV download, HR shortlisting, interview scheduling, interviewer feedback, final hiring decision + offer letter generation, notifications, and JSON/CSV/PDF report exports).
- `frontend`: `npm run build` (`vite build`) succeeded (`dist/` generated with 2123 modules transformed).
