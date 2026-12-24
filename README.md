# Apartment Complaint Management (Frontend)

> **Repository:** `aquib-0/apartment-complaint-manager` (frontend)  
> **Template:** React + Vite

---

## Project Description & Features

A web-based platform for residents to submit, track, and manage maintenance/complaint requests for apartments. It provides a unified interface for **public**, **customer (resident)**, and **admin** roles, covering everything from simple "maintenance requests" to detailed complaint reports.

### Core Features
- **Multi-role routing** — Public pages (`/`), customer/resident pages (`/dashboard`, `/help`, `/contact`, `/complaint`), and admin pages (`/admin`).
- **Ticket creation** — Title, description, category (Electrical, Plumbing, AC, Heat, Kitchen, Appliance, Other), priority (Low/Medium/High), progress, and creation date.
- **Tracking views** — Counts of total, open, pending, in-progress, resolved, and overdue (over 7 days) complaints; a pie-chart summary.
- **Forms** — Sign-in (email/password or Google OAuth), registration, and new complaint submission.
- **Protected areas** — `ProtectedRoute` guards role-based access (e.g., only residents/dashboard, admins on `/admin`).
- **Auth flows** — Session via `/auth/me`, login (`/auth/login`, `/auth/google`), registration (`/auth/register`), and logout.
- **Responsive design** — Tailwind CSS styling, mobile-friendly layouts, dark mode support.

---

## Technologies Used

### Frontend
- **React 19** + React DOM
- **Vite 8** (with `@vitejs/plugin-react`, `@tailwindcss/vite`)
- **Tailwind CSS 4**
- **React Router Dom 7** (`react-router-dom`)
- **Google OAuth** (`@react-oauth/google`)
- **Recharts 3** (data visualization)
- **ESLint** + `globals` + `eslint-plugin-react-hooks` / `react-refresh`

### Backend / API Layer
- Local HTTP client (`src/api/apiClient.js`) using native `fetch` against `BASE_URL` (default `http://localhost:5000/api`, override via `VITE_API_BASE_URL` env var).
- REST-style endpoints under `/complaint/*`, `/auth/*`, e.g.:
  - `GET /auth/me`
  - `POST /auth/login`, `/auth/google`, `/auth/register`
  - `GET /complaint/all`, `POST /complaint/new`, `PATCH /complaint/update`, `PUT /complaint/update`, `DELETE /complaint/update`
- Payloads sent as JSON; optional Bearer token from `localStorage` (`token`).

### Tooling
- **Vite** dev server with hot module replacement (`npm run dev`).
- **ESLint** for linting/formatting.

---

## Application Architecture

```
┌──────────────────────────────┐
│  src/index.jsx                │  entry point, creates root, wraps with StrictMode
├──────────────────────────────┤
│  App.jsx                      │  Routes definition, state hooks (useAuth, useNavbar, useComplaint)
│                              │  ── Routes ──
│  ├─ Providers (stacked)       │  ── Provider chain ──
│  │  • GoogleOAuthProvider     │  │  AuthProvider ──► useAuth()
│  │  • BrowserRouter           │  │  ComplaintProvider ──► useComplaint()
│  │  • NavbarProvider          │  │  NavbarProvider ──► useNavbar()
│  │  • AuthProvider            │  │
│  └─ Pages (pages/)            │  │  ── Page components ──
│      Home, CustomerDashboard, │  │  ResidentDashboard, Help, ContactUs, NewRequest, AdminDashboard, Complaints…
│      AdminDashboard, …        │  │
│                              │  ── Components ──
│  ├─ Components/              │  │  Navbar, ProtectedRoute, Unauthorized, LoginForm, RegisterForm, ComplaintForm,
│  │  • Navbar.jsx              │  │  ComplaintCard, NumberCard, PieLabelColorsExample, …
│  │  • ComplaintForm.jsx      │  │  LoginForm.jsx, RegisterForm.jsx
│  └─ src/api/                 │  │  apiClient.js  (HTTP wrapper, request() helper)
│      apiClient.js             │  ── Service layer ──
└──────────────────────────────┘
```

**Data Flow**
1. User fills form → `handleSubmit` → `api.post(...)` → server responds.
2. Response updates provider state (e.g., `myComplaints`, `allComplaints`) → re-render.
3. Auth context loads `/auth/me` on mount (via `useEffect`) and refreshes when token changes.
4. Route matching (`<Routes>`) dispatches to the correct page component based on `location.pathname`.

---

## Installation & Execution Instructions

### Prerequisites
- Node.js (≥14) and npm (or yarn).
- Optional: a running backend at `http://localhost:5000/api` (the API client falls back to `http://localhost:5000/api` if `VITE_API_BASE_URL` isn’t set).

### Step-by-Step Setup

1. **Clone / navigate to the frontend checkout**
   ```bash
   cd aquib-0/apartment-complaint-manager-backend   # or the frontend path
   ```
   *(In this machine the checkout is `C:\Users\winne\OneDrive\Desktop\Web_dev\Solve My Root\frontend`.)*

2. **Install dependencies**
   ```bash
   npm ci   # or npm install
   ```

3. **(Optional) Configure API base URL**
   ```bash
   export VITE_API_BASE_URL=http://your-server/api   # e.g., production URL
   ```

4. **Start the development server (Hot Module Replacement)**
   ```bash
   npm run dev   # runs `vite`
   ```

5. **Run linter / style checks**
   ```bash
   npm run lint
   ```

6. **Build the production bundle**
   ```bash
   npm run build   # runs `vite build`
   ```

7. **Preview locally**
   ```bash
   npm run preview
   ```

8. **Deploy to Vercel** (configured via `vercel.json`: rewrites `/((?!api/|.*\..*)*)` → `/index.html`).  
   After deploy, restart the dev server and verify the site serves `/index.html`.

### Quick Reference Commands

| Action | Command |
|--------|---------|
| Dev server | `npm run dev` |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Preview | `npm run preview` |

---

*This frontend is part of the larger `apartment-complaint-manager` monorepo alongside its backend (`aquib-0/apartment-complaint-manager-backend`).*
