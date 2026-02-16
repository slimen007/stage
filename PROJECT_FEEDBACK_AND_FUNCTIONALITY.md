# STAGIERE — Project Feedback & Functionality Guide

This document explains **how the platform works** (exact functionality) and gives **feedback** for improvement.

---

## 0. Connexion Admin (كي تدخل بلاصة Admin)

1. شغّل الـ **backend** و الـ **frontend** (مثلاً `npm run dev` في كل واحد).
2. روح على الصفحة ديال الـ login: **http://localhost:5173/login**
3. ادخل بالـ **compte admin**:
   - **Email:** `admin@stagiere.com`
   - **Password:** `Admin@12345`
4. اضغط **Connexion** — ولات تدخل كـ Admin و تشوف القائمة ديال Admin (Utilisateurs, Entreprises, Stages, Analytics).

**تبدّل الإيميل أو الموت دي پاس:** ضيف في ملف `.env` ديال الـ backend:
- `ADMIN_EMAIL=ton-email@example.com`
- `ADMIN_PASSWORD=TonMotDePasse`
و شغّل الـ backend من جديد (الـ admin يتخلق أول مرة يدار فيها الـ backend).

---

## 1. How It Works (Exact Functionality)

### 1.1 Roles

| Role     | Who                    | Access |
|----------|------------------------|--------|
| **ADMIN**   | Platform administrator  | Users, Companies, Internships, Analytics |
| **INTERN**  | Student                 | Search offers, apply, attendance, reports, documents |
| **COMPANY** | Company / Supervisor    | Publish offers, approve applications, manage internships, evaluate interns |

---

### 1.2 Student (Intern) Flow

1. **Register** as Intern → can log in.
2. **Dashboard** → sees message if no internship, or stats if active.
3. **Rechercher des stages** (`/intern/search`):
   - Search internships by keyword.
   - **View Details** → modal with full description, requirements, company, location.
   - **Apply Now** → dialog to enter **start date** and **end date** → submits application.
   - Application creates an internship in **DRAFT** (pending company approval).
4. **Status messages** (on search page):
   - **DRAFT**: "Application pending approval" (waiting for company).
   - **ACTIVE**: "Your internship is active!" (company approved).
   - **CANCELLED**: "Application rejected".
5. **Présence** (`/intern/attendance`): Mark attendance (requires active internship).
6. **Rapports hebdo** (`/intern/weekly-reports`): Submit weekly reports.
7. **Documents** (`/intern/documents`): Upload documents (convention, report, attestation, etc.).

**Important:** The student **does not** "accept" the stage. The company **approves** the application; then the internship becomes ACTIVE automatically.

---

### 1.3 Company (Supervisor) Flow

1. **Register** as Company → can log in (company may need admin approval).
2. **Mes offres** (`/company/offers`): Create internship offers (title, description, requirements, type, location). Can close offers.
3. **Stages** (`/company/internships`):
   - **Pending Applications**: List of DRAFT internships (students who applied). For each: **Approve** or **Reject**.
   - **Active Internships**: List of ACTIVE internships. For each: link to **Evaluate**.
4. **Approve** → internship status becomes ACTIVE, supervisor is assigned.
5. **Reject** → internship status becomes CANCELLED.
6. **Évaluations** (`/company/evaluations`): Evaluate interns (per internship).

---

### 1.4 Admin Flow

1. **Utilisateurs** (`/admin/users`): Manage users (including roles).
2. **Entreprises** (`/admin/companies`): Approve/reject companies.
3. **Stages** (`/admin/internships`): Create/edit/delete internships manually (assign intern, company, dates, status).
4. **Analytics** (`/admin/analytics`): Charts (internships per company, by status, attendance, evaluations).

---

### 1.5 Main API Endpoints (Summary)

| Purpose                    | Method | Endpoint                    | Who        |
|---------------------------|--------|-----------------------------|------------|
| List offers               | GET    | `/offers`                   | All        |
| Offer details             | GET    | `/offers/:id`               | All        |
| Apply for offer           | POST   | `/offers/:id/apply`         | INTERN     |
| List internships          | GET    | `/internships`              | By role    |
| My internship             | GET    | `/internships/me`           | INTERN     |
| Approve application       | PUT    | `/internships/:id/approve`  | COMPANY    |
| Reject application        | PUT    | `/internships/:id/reject`   | COMPANY    |
| Attendance, reports, docs | CRUD   | `/attendance`, `/weekly-reports`, `/documents` | By role |
| Evaluations               | CRUD   | `/evaluations`              | COMPANY    |

---

## 2. Feedback & Suggestions

### 2.1 What Works Well

- Clear separation: Admin / Intern / Company with role-based routes and sidebar.
- Full flow: Offer → Apply (DRAFT) → Company Approve/Reject → ACTIVE.
- Company sees pending applications and active internships in one place (Stages page).
- Search, filters, and apply with dates are implemented.
- Dashboard and analytics are role-specific.
- JWT + protected routes; backend checks role and ownership where needed.

### 2.2 Bugs to Fix

1. **MyInternship.jsx**  
   - Uses `data.topic` and `data.supervisor_id` but API returns `title` and `supervisor_user_id`.  
   - **Fix:** Use `data.title` and `data.supervisor_user_id` (and show company name from `data.company` if included).

2. **Company listInternships**  
   - Backend uses `company_id` from JWT; if the token is created before `company_id` is set (e.g. after first offer), company might not see pending applications.  
   - **Fix:** Ensure login/register returns updated token with `company_id`, or always resolve `company_id` from User in backend (you already have a fallback in some controllers).

### 2.3 UX / Functionality Improvements

1. **"My Internship" page**  
   - `MyInternship.jsx` exists but is **not in the sidebar or App.jsx routes**, so students cannot open it.  
   - **Suggestion:** Add a route (e.g. `/intern/my-internship`) and a sidebar link "Mon stage" for interns so they have one clear page for their current internship (title, company, dates, status).

2. **Notifications**  
   - Students have no in-app notification when their application is approved or rejected.  
   - **Suggestion:** Add a simple notifications table (e.g. `user_id`, `message`, `read`, `created_at`) and a bell icon in the header, or at least show a clear status on Dashboard and Search page (you already show status on the search page).

3. **Email (optional)**  
   - Sending an email when an application is approved/rejected would improve clarity.  
   - **Suggestion:** Use a service (Nodemailer + SMTP or SendGrid) and trigger on approve/reject.

4. **Internship status labels**  
   - Use consistent, user-friendly labels (e.g. "En attente" for DRAFT, "Accepté" for ACTIVE, "Refusé" for CANCELLED) in both French and English if you support both.

5. **Company: see only own company’s applications**  
   - Backend already filters by `company_id` (with fallback from User). Ensure every company user has `company_id` set after first offer creation so the list is correct.

6. **Error handling**  
   - Replace some `alert()` with snackbars (e.g. MUI Snackbar) for a cleaner UX.

7. **Loading and empty states**  
   - You already have loaders; add explicit empty states (e.g. "No pending applications", "No offers match your search") everywhere so the flow is clear.

### 2.4 Security & Data

- Keep validating on backend: role, `company_id`, and `intern_user_id` so a user cannot approve/reject or see others’ data.
- Consider rate limiting on login and on apply endpoint to avoid abuse.

### 2.5 Optional Features (Later)

- **Application deadline** on offers.
- **Multiple applications**: allow applying to several offers and withdraw before approval (would require an explicit "application" entity and logic to allow only one ACTIVE internship per intern).
- **Student profile**: CV, skills, so companies can see more than email when approving.
- **Comments** on applications (company ↔ student).
- **Export** of attendance/reports for admin or company.

---

## 3. Quick Reference: Who Does What

| Action                    | Who      | Where / How |
|--------------------------|----------|-------------|
| Register (Intern/Company)| Guest    | `/register` |
| Login                    | Anyone   | `/login` |
| Create offer             | Company  | Mes offres → form |
| Search & view offers     | Intern   | Rechercher des stages |
| Apply (with dates)       | Intern   | View Details → Apply Now |
| Approve / Reject         | Company  | Stages → Pending Applications |
| Mark attendance          | Intern   | Présence |
| Weekly reports           | Intern   | Rapports hebdo |
| Upload documents         | Intern   | Documents |
| Evaluate intern          | Company  | Stages → Evaluate (or Évaluations) |
| Manage users/companies   | Admin    | Admin menus |
| Analytics                | Admin    | Analytics |

---

**Summary:** The project is coherent and the main flow (offer → apply → company approve/reject → active internship) works. Fix the MyInternship field names and expose "Mon stage" in the UI; then add notifications and small UX improvements for a more complete product.
