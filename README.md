# Surge Global — AI-Assisted Hiring Copilot

An enterprise full-stack recruitment platform built on **Node.js, Express.js, MongoDB, React.js (Vite), and Tailwind CSS**. This Sprint 1 release implements the five core functional requirements (`FR01`–`FR05`) with role-isolated portals for **Candidate**, **HR**, and **Admin**.

---

## Project Structure

```
ai_assisted_hiring_copilot/
├── backend/                  # Preserved & updated Node.js/Express/MongoDB backend
│   ├── config/               # database.js, multer.js (PDF/DOCX), aiConfig.js
│   ├── controllers/          # auth, vacancy, application, screening
│   ├── logs/                 # Centralized error log output
│   ├── middleware/           # authMiddleware, roleMiddleware, uploadMiddleware, errorMiddleware
│   ├── models/               # User, Vacancy, Application, Notification, AuditLog
│   ├── routes/               # 4 REST API route modules (auth, vacancies, applications, screening)
│   ├── services/             # emailService, notificationService
│   │   └── ai/               # cvParsing, anonymization, promptInjection, biasDetection, cvMatching, aiClient
│   ├── tests/                # Unit, security, AI, and E2E FR01-FR05 verification tests
│   ├── uploads/cvs/          # Protected CV storage (never exposed statically)
│   ├── utils/                # apiResponse, asyncHandler, generateToken, seedDemoData
│   ├── validators/           # Request validation middleware
│   └── server.js             # Express 5 app with Helmet, CORS, rate limiting, and API routes
├── frontend/                 # React + Vite + Tailwind CSS application
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/       # common, dashboard, forms, tables
│       ├── context/          # AuthContext, ToastContext
│       ├── data/             # Role-based navigation config
│       ├── hooks/            # useAuth, useToast
│       ├── layouts/          # PublicLayout, DashboardLayout
│       ├── pages/            # public, auth, candidate, hr
│       ├── routes/           # ProtectedRoute, AppRoutes
│       ├── services/         # Centralized Axios API client (api.js)
│       └── utils/            # constants, formatters
└── README.md
```

---

## Functional Requirements Implemented

| ID | Requirement | Key Implementation |
|---|---|---|
| **FR01** | Vacancy Creation | `POST /api/vacancies` & `PUT /api/vacancies/:id` (`HR`, `Admin`) create and update requisitions in `Pending` status with audit logging & approver notifications. |
| **FR02** | Vacancy Approval & Publishing | `PUT /api/vacancies/:id/status` allows `Admin` (authorised approver) to approve/reject and `HR` to publish; public `GET /api/vacancies` only exposes `Published` roles. |
| **FR03** | Candidate Applications | `POST /api/applications` (authenticated `Candidate`) accepts PDF & DOCX CVs (up to 5MB), validates fields, stores files privately outside static web paths, and emails confirmation. |
| **FR04** | AI CV Screening | Extracts PDF/DOCX text, detects & sanitizes prompt injections, anonymizes PII, checks bias indicators, and produces explainable skill matching (`gemini` / `openai` or explicitly labelled `development-mock`). Never auto-shortlists or auto-rejects. |
| **FR05** | HR Shortlisting | `PUT /api/applications/:id/status` enables human HR decisions (`Shortlisted`, `OnHold`, `Rejected`) with notes and candidate status updates. |

---

## Security & Ethical AI Controls

- **Protected CV Storage**: `/uploads` is **not** exposed as static files; CVs are downloaded solely via `GET /api/applications/:id/cv` with JWT verification, role/ownership checks, and `AuditLog` tracking.
- **HTTP & Auth Hardening**: `helmet`, `cors`, `express-rate-limit` on `/api` and `/api/auth`, `bcryptjs` password hashing, JWT RBAC (`protect` + `authorizeRoles`), and centralized error handling.
- **Untrusted CV Handling**: CV contents are sanitized for adversarial instructions (`promptInjectionService.js`), anonymized (`anonymizationService.js`), and delimited as untrusted candidate data when calling OpenAI.
- **Explicit Mock Fallback**: When no AI API key (`GEMINI_API_KEY` / `OPENAI_API_KEY`) is configured or `AI_MODEL_PROVIDER` is set to mock/rule-based, responses explicitly return `aiMode: "development-mock"` and `isMock: true`.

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
npm run seed    # Seeds 3 demo role accounts and 3 sample vacancies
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
| Admin | `admin@surgeglobal.demo` |

---

## API Reference Summary

- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/forgot-password`, `POST /api/auth/reset-password`, `GET /api/auth/profile`, `PUT /api/auth/profile`, `PUT /api/auth/change-password`, `GET /api/auth/users`, `POST /api/auth/users`, `PUT /api/auth/users/:id`
- **Vacancies**: `GET /api/vacancies`, `GET /api/vacancies/:id`, `POST /api/vacancies`, `PUT /api/vacancies/:id`, `PUT /api/vacancies/:id/status`, `DELETE /api/vacancies/:id`
- **Applications**: `POST /api/applications`, `GET /api/applications`, `GET /api/applications/my`, `GET /api/applications/:id`, `GET /api/applications/:id/cv`, `PUT /api/applications/:id/status`
- **Screening**: `POST /api/screening/rescreen/:applicationId`, `GET /api/screening/vacancy/:vacancyId`, `POST /api/screening/batch/:vacancyId`

---

## Verified Test Results

- `backend`: `npm test` (`tests/runAllTests.js`) passed all 5 suites:
  - `auth.test.js`
  - `vacancy.test.js`
  - `application.test.js`
  - `screening.test.js`
  - `securityAndAI.test.js` (AI anonymization, prompt-injection sanitization, bias flagging, skill extraction, `/uploads` blocked at 404, protected endpoints return 401 when unauthenticated)
- `backend`: `node tests/e2eFR.test.js` passed end-to-end verification of `FR01` through `FR05` (vacancy creation, approval/publishing, PDF CV submission & AI screening without auto-shortlisting, protected CV download, HR shortlisting, and staff provisioning).
- `frontend`: `npm run build` (`vite build`) succeeded (`dist/` generated with 1697 modules transformed).
