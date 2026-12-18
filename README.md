# HireSmart — MERN Recruitment Management System

HireSmart is a full-stack recruitment platform that connects candidates with recruiters. Recruiters can publish and manage vacancies, review applications and update candidate statuses. Candidates can discover roles, upload a resume and track their applications.

> **Assessment note:** This repository is a runnable implementation starter for the Frigga Cloud MERN assessment. Before submission, install dependencies, run it locally, test the workflows, capture your own screenshots and complete the Code0 activity log with real activities. Do not claim unperformed testing or Code0 usage.

## Features

### Candidate
- Register and sign in with a candidate account.
- Browse and search open jobs.
- View role details, skills, location and compensation.
- Apply with a PDF, DOC or DOCX resume (maximum 5 MB).
- Add an optional cover letter.
- Track application status from the dashboard.

### Recruiter
- Register and sign in with a recruiter account.
- Publish roles with department, location, type, experience, salary, description and skills.
- View job posts and candidate applications.
- Update application status: Submitted, Under Review, Shortlisted, Rejected or Hired.
- Close and reopen job posts.

### Engineering
- React single-page application with protected dashboard route.
- Express REST API and Mongoose data models.
- JWT authentication and bcrypt password hashing.
- Role-based authorization.
- Request validation, centralized error handling, upload size/type restrictions.
- Helmet security headers, CORS configuration and rate limiting on authentication endpoints.

## Technology stack
- React 18, React Router, Vite, Axios, Lucide
- Node.js, Express
- MongoDB, Mongoose
- JWT, bcryptjs, Multer, express-validator

## Architecture

```text
HireSmart-MERN/
├── client/
│   └── src/
│       ├── components/   # Shared navigation/layout
│       ├── pages/        # Home, auth, job details, dashboard
│       ├── api.js        # Axios client and token interceptor
│       ├── AuthContext.jsx
│       └── styles.css
├── server/
│   └── src/
│       ├── middleware/   # Authentication and error handling
│       ├── models/       # User, Job, Application
│       ├── routes/       # Auth, jobs, applications
│       ├── utils/
│       └── index.js
└── README.md
```

## Prerequisites
- Node.js 20 or later (LTS recommended)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Visual Studio Code
- Code0 VS Code extension for the assessment's AI-tool requirement

## Installation

1. Clone the repository and open its root folder:
   ```bash
   git clone YOUR_PUBLIC_GITHUB_REPOSITORY_URL
   cd HireSmart-MERN
   ```
2. Install root and application dependencies:
   ```bash
   npm install
   npm run install:all
   ```
3. Create the backend environment file:
   ```bash
   cp server/.env.example server/.env
   ```
   On Windows PowerShell, use:
   ```powershell
   Copy-Item server/.env.example server/.env
   ```
4. Edit `server/.env`:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/hiresmart
   JWT_SECRET=use_a_long_random_secret_value
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```
   For Atlas, replace `MONGODB_URI` with your own Atlas connection string. Never commit `.env`.
5. Start MongoDB.
6. Start both applications from the repository root:
   ```bash
   npm run dev
   ```
7. Open `http://localhost:5173`. The API health endpoint is `http://localhost:5000/api/health`.

You can also run the server and client in separate terminals using `npm run dev --prefix server` and `npm run dev --prefix client`.

## First-use workflow
1. Create an account and select **I'm hiring talent** to register as a recruiter.
2. Open Dashboard and publish a job. Use a description of at least 30 characters.
3. Open a private/incognito browser session and register as a candidate.
4. Browse the role, open its details and apply with a PDF/DOC/DOCX resume.
5. Return to the recruiter session and open Dashboard to review the application and change its status.
6. Return to the candidate dashboard to verify the updated status.

## API overview

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | API health check |
| POST | `/auth/register` | Public | Register account |
| POST | `/auth/login` | Public | Sign in |
| GET | `/jobs` | Public | List/search open jobs |
| GET | `/jobs/:id` | Public | Job details |
| POST | `/jobs` | Recruiter | Create job |
| GET | `/jobs/mine` | Recruiter | Recruiter's jobs |
| PATCH | `/jobs/:id/status` | Recruiter owner | Close/reopen job |
| POST | `/applications` | Candidate | Apply with multipart resume |
| GET | `/applications/mine` | Candidate | Candidate's applications |
| GET | `/applications/recruiter` | Recruiter | Applications to recruiter's jobs |
| PATCH | `/applications/:id/status` | Recruiter owner | Update candidate status |

Protected endpoints require `Authorization: Bearer <JWT>`. Application submission uses `multipart/form-data` fields `jobId`, `resume`, and optional `coverLetter`.

## Testing checklist

Complete these checks locally and record actual outcomes before submission:
- [ ] API health endpoint responds with status `ok`.
- [ ] Register candidate and recruiter accounts.
- [ ] Duplicate email is rejected with HTTP 409.
- [ ] Login succeeds with correct credentials and rejects incorrect credentials.
- [ ] Candidate cannot create a job or access recruiter-only endpoints.
- [ ] Recruiter can publish a valid job; invalid/short description is rejected.
- [ ] Search returns matching open roles.
- [ ] Candidate can apply with an allowed resume file.
- [ ] Unsupported resume type and file larger than 5 MB are rejected.
- [ ] Duplicate application for the same job is rejected by the database unique index.
- [ ] Recruiter can update application status; candidate cannot.
- [ ] Candidate dashboard reflects the updated status.
- [ ] Closed jobs no longer appear in public job listings.

## Screenshots / demonstration
Add screenshots from your running local application to `docs/screenshots/` and embed them here. Suggested screenshots: home/job listings, registration, job details/application form, recruiter dashboard, candidate dashboard.

A short screen recording can be uploaded to Google Drive or unlisted YouTube; add the actual share link here. Do not add placeholder or fabricated links.

## Code0 AI development experience — complete this honestly
Install the [Code0 VS Code extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0). Keep a record of the prompts you actually submit, the files affected, your verification and the result. The examples below are suggested tasks, not claims that they have already happened.

| Activity | Suggested Code0 task | What you must independently verify | Actual outcome |
|---|---|---|---|
| 1. Architecture review | Ask Code0 to explain the client/server structure and request flow. | Confirm route, model and component responsibilities in source. | Fill after doing it. |
| 2. API development review | Ask it to review validation and REST API behavior. | Test valid/invalid payloads and HTTP status codes. | Fill after doing it. |
| 3. Database integration | Ask it to inspect Mongoose models and relationships. | Verify documents and unique application constraint in MongoDB. | Fill after doing it. |
| 4. Debugging | Ask it to help diagnose one real error encountered during local run. | Reproduce before/after and explain the root cause. | Fill after doing it. |
| 5. Refactoring/testing | Ask it to review a component or propose test cases. | Run the workflow manually and inspect the code changes. | Fill after doing it. |

Include the actual Code0 prompts, relevant screenshots if permitted, the suggested changes, what you accepted/rejected and the tests you performed. Do not state that Code0 generated or fixed code unless that happened.

## Known limitations and production hardening
- Resume files are stored on the local server filesystem. For production, use private object storage (e.g. S3) and authenticated download routes; do not expose sensitive resumes as public static files.
- The current demo uses JWT in browser localStorage. For production, consider secure, HttpOnly cookies, refresh-token rotation and a stricter content security policy.
- Resume validation checks extension and upload size; production should also inspect MIME signatures, scan files for malware and enforce access control on downloads.
- No email notifications, password reset, pagination, automated resume parsing or external AI model integration is included. The product name describes the recruitment workflow; resume screening is not represented as AI functionality.
- Add automated API/UI tests and deployment configuration before production use.

## Security reminder
Use a strong unique JWT secret, keep `.env` private, restrict database network access and never commit real resumes or personal candidate data to GitHub.
