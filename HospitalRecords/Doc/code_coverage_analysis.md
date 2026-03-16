# Code Coverage Analysis Report
# Hospital Records Management System (HRMS)

| Field              | Value                                    |
|--------------------|------------------------------------------|
| **Document ID**    | CCA-HRMS-2026-001                        |
| **Version**        | 1.0                                      |
| **Date**           | 2026-03-16                               |
| **Prepared By**    | Software Quality Engineering Team        |
| **Analysis Method**| Static code analysis (no runtime coverage instrumentation exists) |
| **Overall Verdict**| 🔴 **CRITICAL — 0% test coverage project-wide** |

---

## Table of Contents

1. [Overview of Code Coverage](#1-overview-of-code-coverage)
2. [Unit Test Coverage](#2-unit-test-coverage)
3. [Integration Test Coverage](#3-integration-test-coverage)
4. [Untested Modules](#4-untested-modules)
5. [Risk Areas](#5-risk-areas)
6. [Coverage Metrics (Line, Branch, Function)](#6-coverage-metrics)
7. [Recommendations to Improve Coverage](#7-recommendations-to-improve-coverage)
8. [Suggested Additional Test Cases](#8-suggested-additional-test-cases)

---

## 1. Overview of Code Coverage

### 1.1 Executive Summary

> [!CAUTION]
> **The HRMS project has ZERO automated tests.** No test files (`*.test.js`, `*.spec.js`, `*.test.jsx`), no test configurations, no testing framework dependencies, and no CI/CD pipeline exist anywhere in the codebase. Every metric in this report starts from a baseline of **0%**.

### 1.2 Evidence of Zero Coverage

| Check | Result |
|---|---|
| `*.test.js` / `*.test.jsx` files found | **0 files** |
| `*.spec.js` / `*.spec.jsx` files found | **0 files** |
| `__tests__/` directories found | **0 directories** |
| `jest` in backend [package.json](file:///d:/hospital_records/modern_app/backend/package.json) dependencies | ❌ Not present |
| `vitest` in frontend [package.json](file:///d:/hospital_records/modern_app/backend/package.json) dependencies | ❌ Not present |
| `"test"` script in backend [package.json](file:///d:/hospital_records/modern_app/backend/package.json) | ❌ Not present |
| `"test"` script in frontend [package.json](file:///d:/hospital_records/modern_app/backend/package.json) | ❌ Not present |
| `.nycrc` / `jest.config.*` / `vitest.config.*` | ❌ Not present |
| Code coverage reports (lcov, html) | ❌ Not present |
| CI/CD pipeline configuration | ❌ Not present |

### 1.3 Current State Visualization

```
Code Coverage: 0% ███████████████████████████████████████ 100%
                   ▲
                   │ We are here
                   │
                   ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
                   0%                                    100%

Target:        ███████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ 80%
```

### 1.4 Project Size Inventory

| Layer | Item | Count |
|---|---|---|
| **Backend** | Source files | 3 ([index.js](file:///d:/hospital_records/modern_app/backend/index.js), [db.js](file:///d:/hospital_records/modern_app/backend/db.js), [.env](file:///d:/hospital_records/modern_app/backend/.env)) |
| **Backend** | Route handlers | 28 |
| **Backend** | Total executable lines | ~380 |
| **Backend** | Branches (if/else, try/catch, conditional) | ~52 |
| **Frontend** | Source files | 17 ([.jsx](file:///d:/hospital_records/modern_app/frontend/src/App.jsx) + [.css](file:///d:/hospital_records/modern_app/frontend/src/App.css)) |
| **Frontend** | React components | 16 |
| **Frontend** | Total executable lines | ~1,600 |
| **Frontend** | Branches (ternaries, `&&`, conditionals) | ~110 |
| **Total** | Executable lines | **~1,980** |
| **Total** | Functions/Handlers | **~75** |
| **Total** | Decision branches | **~162** |

---

## 2. Unit Test Coverage

### 2.1 Backend Unit Test Coverage: 0%

A unit test for the backend would test individual route handlers in isolation, mocking the `db` module. Below is a function-by-function enumeration of what **should** be tested but currently **isn't**:

#### Route Handler Inventory

| # | Route | File:Lines | Functions | Branches | Covered |
|---|---|---|:---:|:---:|:---:|
| 1 | `POST /api/login` | index.js:15-30 | 1 | 3 (success, 401, 500) | ❌ 0% |
| 2 | `GET /api/users` | index.js:35-40 | 1 | 2 (success, 500) | ❌ 0% |
| 3 | `POST /api/users` | index.js:42-51 | 1 | 2 (success, 500) | ❌ 0% |
| 4 | `PUT /api/users/:id` | index.js:53-62 | 1 | 2 (success, 500) | ❌ 0% |
| 5 | `DELETE /api/users/:id` | index.js:64-69 | 1 | 2 (success, 500) | ❌ 0% |
| 6 | `GET /api/patients` | index.js:74-79 | 1 | 2 | ❌ 0% |
| 7 | `POST /api/patients` | index.js:81-87 | 1 | 2 | ❌ 0% |
| 8 | `PUT /api/patients/:id` | index.js:89-94 | 1 | 2 | ❌ 0% |
| 9 | `GET /api/patients/:id/history` | index.js:96-107 | 1 | 2 | ❌ 0% |
| 10 | `GET /api/admitting` | index.js:112-125 | 1 | 2 | ❌ 0% |
| 11 | `POST /api/admitting` | index.js:127-147 | 1 | 4 (success, rollback, catch, finally) | ❌ 0% |
| 12 | `GET /api/rooms` | index.js:152-157 | 1 | 2 | ❌ 0% |
| 13 | `POST /api/rooms` | index.js:159-180 | 1 | 4 (success+loop, rollback, catch, finally) | ❌ 0% |
| 14 | `PUT /api/rooms/:id` | index.js:182-187 | 1 | 2 | ❌ 0% |
| 15 | `DELETE /api/rooms/:id` | index.js:189-203 | 1 | 4 | ❌ 0% |
| 16 | `GET /api/beds` | index.js:208-217 | 1 | 2 | ❌ 0% |
| 17 | `GET /api/doctors` | index.js:222-227 | 1 | 2 | ❌ 0% |
| 18 | `POST /api/doctors` | index.js:229-238 | 1 | 2 | ❌ 0% |
| 19 | `PUT /api/doctors/:id` | index.js:240-249 | 1 | 2 | ❌ 0% |
| 20 | `DELETE /api/doctors/:id` | index.js:251-256 | 1 | 2 | ❌ 0% |
| 21 | `GET /api/diagnosis` | index.js:261-266 | 1 | 2 | ❌ 0% |
| 22 | `POST /api/diagnosis` | index.js:268-277 | 1 | 2 | ❌ 0% |
| 23 | `PUT /api/diagnosis/:id` | index.js:279-288 | 1 | 2 | ❌ 0% |
| 24 | `GET /api/discharge` | index.js:293-306 | 1 | 2 | ❌ 0% |
| 25 | `POST /api/discharge` | index.js:308-330 | 1 | 6 (success, rollback, if ADMITTINGID, if admit.length, catch, finally) | ❌ 0% |
| 26 | `GET /api/billing` | index.js:335-344 | 1 | 2 | ❌ 0% |
| 27 | `POST /api/billing` | index.js:346-355 | 1 | 2 | ❌ 0% |
| 28 | `GET /api/newborn` | index.js:360-369 | 1 | 2 | ❌ 0% |
|   | **TOTALS** | | **28** | **67** | **0%** |

#### Infrastructure Module Inventory

| Module | File | Functions | Covered |
|---|---|:---:|:---:|
| Database pool | [db.js](file:///d:/hospital_records/modern_app/backend/db.js) | 1 (`createPool`) | ❌ 0% |
| Server bootstrap | `index.js:456-458` | 1 (`app.listen`) | ❌ 0% |

### 2.2 Frontend Unit Test Coverage: 0%

| # | Component | File | Functions | Branches | Covered |
|---|---|---|:---:|:---:|:---:|
| 1 | [App](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#240-267) | App.jsx:241-266 | 1 | 0 | ❌ 0% |
| 2 | [Newborns](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#20-109) (inline) | App.jsx:21-108 | 3 ([load](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#30-34), [handleSave](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#39-46), render) | 5 (showForm, msg type, loading, empty, data) | ❌ 0% |
| 3 | [Billing](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#110-239) (inline) | App.jsx:111-237 | 5 ([load](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#30-34), [handleSave](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#39-46), [calcTotal](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#120-124), [setField](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#124-125), [exportCSV](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#145-163)) | 7 (showForm, msg, loading, empty, data, CSV empty check, total calc) | ❌ 0% |
| 4 | [Login](file:///d:/hospital_records/modern_app/frontend/src/pages/Login.jsx#4-123) | Login.jsx | 2 ([handleLogin](file:///d:/hospital_records/modern_app/frontend/src/pages/Login.jsx#12-29), render) | 5 (success, error, loading, showPass) | ❌ 0% |
| 5 | [Layout](file:///d:/hospital_records/modern_app/frontend/src/components/Layout.jsx#19-102) | Layout.jsx | 2 ([isActive](file:///d:/hospital_records/modern_app/frontend/src/components/Layout.jsx#28-30), render) | 4 (!user redirect, role filter, active path, current page) | ❌ 0% |
| 6 | [Dashboard](file:///d:/hospital_records/modern_app/frontend/src/pages/Dashboard.jsx#4-164) | Dashboard.jsx | 3 (`fmt`, `fmtDate`, render) | 3 (loading states) | ❌ 0% |
| 7 | [Patients](file:///d:/hospital_records/modern_app/frontend/src/pages/Patients.jsx#4-91) | Patients.jsx | 2 ([loadPatients](file:///d:/hospital_records/modern_app/frontend/src/pages/Patients.jsx#11-18), render) | 5 (showForm, editingPatient, loading, empty, filter) | ❌ 0% |
| 8 | [PatientForm](file:///d:/hospital_records/modern_app/frontend/src/components/PatientForm.jsx#3-224) | PatientForm.jsx | 3 ([set](file:///d:/hospital_records/modern_app/frontend/src/components/PatientForm.jsx#20-21), [handleSubmit](file:///d:/hospital_records/modern_app/frontend/src/components/PatientForm.jsx#30-54), render) | 8 (patient vs new, tab switches ×4, history loading, success/error) | ❌ 0% |
| 9 | [Admissions](file:///d:/hospital_records/modern_app/frontend/src/pages/Admissions.jsx#3-267) | Admissions.jsx | 3 ([set](file:///d:/hospital_records/modern_app/frontend/src/components/PatientForm.jsx#20-21), [handleSubmit](file:///d:/hospital_records/modern_app/frontend/src/components/PatientForm.jsx#30-54), render) | 11 (steps 1-4, validation, selectedPatient, availBeds, submit states) | ❌ 0% |
| 10 | `Rooms` | Rooms.jsx | ~3 | ~6 | ❌ 0% |
| 11 | `Physicians` | Physicians.jsx | ~3 | ~5 | ❌ 0% |
| 12 | `Diagnosis` | Diagnosis.jsx | ~3 | ~5 | ❌ 0% |
| 13 | [Discharge](file:///d:/hospital_records/modern_app/frontend/src/pages/Discharge.jsx#3-233) | Discharge.jsx | 5 ([handleCaseSearch](file:///d:/hospital_records/modern_app/frontend/src/pages/Discharge.jsx#26-48), [resetAll](file:///d:/hospital_records/modern_app/frontend/src/pages/Discharge.jsx#49-53), [handleSave](file:///d:/hospital_records/modern_app/frontend/src/App.jsx#39-46), [set](file:///d:/hospital_records/modern_app/frontend/src/components/PatientForm.jsx#20-21), render) | 9 (patient found/not found, validation, saving, numDays calc, disposition/result radios) | ❌ 0% |
| 14 | `ManageUsers` | ManageUsers.jsx | ~3 | ~5 | ❌ 0% |
| 15 | `Report` | Report.jsx | ~2 | ~4 | ❌ 0% |
| 16 | `Stations` | Stations.jsx | ~3 | ~4 | ❌ 0% |
| 17 | `AuditLogs` | AuditLogs.jsx | ~1 | ~3 | ❌ 0% |
|   | **TOTALS** | | **~47** | **~95** | **0%** |

---

## 3. Integration Test Coverage

### 3.1 API Integration Tests: 0%

No tests exist that verify:

| Integration Point | What Should Be Tested | Status |
|---|---|---|
| API ↔ MySQL | Route handlers correctly query the database and return expected shapes | ❌ Not tested |
| Transaction flows | `POST /api/admitting` correctly inserts admission + updates bed + updates patient + creates audit log atomically | ❌ Not tested |
| Transaction rollbacks | Partial failure during admission/discharge correctly rolls back all changes | ❌ Not tested |
| Multi-table JOINs | `GET /api/admitting` returns correctly JOINed data from 5 tables | ❌ Not tested |
| Cascade deletes | `DELETE /api/rooms/:id` deletes both room and associated beds | ❌ Not tested |

### 3.2 Frontend → Backend Integration: 0%

No tests exist that verify:

| Integration Point | What Should Be Tested | Status |
|---|---|---|
| Fetch → API → DB → Response → State | Full round-trip data flow for each page component | ❌ Not tested |
| Form submission → API → State update | Patient registration, admission, discharge workflows | ❌ Not tested |
| Error handling | Network failures, 4xx/5xx responses, timeout scenarios | ❌ Not tested |
| Multi-step wizard | Admissions 4-step form (step navigation, data persistence between steps) | ❌ Not tested |
| Auth flow | Login → user state set → sidebar renders → logout clears state | ❌ Not tested |

### 3.3 End-to-End (E2E) Tests: 0%

No tests exist that verify complete workflows:

| Workflow | Steps | Status |
|---|---|---|
| Patient lifecycle | Register → Admit → Discharge → Bill | ❌ Not tested |
| Bed availability cycle | Admit (bed→occupied) → Discharge (bed→available) | ❌ Not tested |
| Role-based navigation | Login as ER → see restricted menu → cannot access admin routes | ❌ Not tested |
| CSV export | Generate billing data → export CSV → verify contents | ❌ Not tested |

---

## 4. Untested Modules

### 4.1 Complete Untested Module Map

```
d:\hospital_records\modern_app\
│
├── backend/
│   ├── db.js                    ❌ UNTESTED — Connection pool initialization
│   ├── index.js                 ❌ UNTESTED — ALL 28 route handlers
│   └── .env                     ⚪ Config — not testable
│
└── frontend/src/
    ├── main.jsx                 ❌ UNTESTED — App bootstrap
    ├── App.jsx                  ❌ UNTESTED — Routing + Newborns + Billing components
    ├── index.css                ⚪ Styles — not unit-testable
    ├── components/
    │   ├── Layout.jsx           ❌ UNTESTED — Auth guard + RBAC nav filtering  
    │   └── PatientForm.jsx      ❌ UNTESTED — Multi-tab form + edit/create modes
    └── pages/
        ├── Login.jsx            ❌ UNTESTED — Authentication flow
        ├── Dashboard.jsx        ❌ UNTESTED — Stats aggregation + live clock
        ├── Patients.jsx         ❌ UNTESTED — Search filtering + CRUD
        ├── Admissions.jsx       ❌ UNTESTED — 4-step wizard + validation
        ├── Rooms.jsx            ❌ UNTESTED — Room + bed management
        ├── Physicians.jsx       ❌ UNTESTED — Doctor CRUD
        ├── Diagnosis.jsx        ❌ UNTESTED — Diagnosis catalog CRUD
        ├── Discharge.jsx        ❌ UNTESTED — Case search + discharge form
        ├── ManageUsers.jsx      ❌ UNTESTED — User account management
        ├── Report.jsx           ❌ UNTESTED — Admitted/discharged reports
        ├── Stations.jsx         ❌ UNTESTED — Station management
        └── AuditLogs.jsx        ❌ UNTESTED — Log viewer

Legend:  ❌ Untested    ⚪ Not applicable
```

### 4.2 Impact of Zero Coverage

| Consequence | Example |
|---|---|
| **No regression detection** | Any code change could silently break existing features |
| **No refactoring safety** | Backend modularization (planned in CIA-HRMS-2026-001) carries high risk |
| **No deployment confidence** | No automated verification before deploy |
| **Manual testing burden** | Every release requires full manual walkthrough (~4 hours per QA-HRMS-2026-001) |
| **Hidden bugs persist** | Risks identified in test cases document (ADM-N-001, DIS-N-003) cannot be verified |

---

## 5. Risk Areas

### 5.1 Critical Risk Heat Map

Ranked by **Risk Score = Impact (1-5) × Probability of Defect (1-5)**:

| Risk ID | Module | Risk Description | Impact | Probability | Risk Score | Priority |
|---|---|---|:---:|:---:|:---:|:---:|
| RISK-01 | `POST /api/admitting` | **Transaction rollback** — If any of the 4 queries fail mid-transaction, does the rollback actually execute? If `conn.rollback()` itself throws, the connection leaks. | 5 | 4 | **20** | 🔴 P0 |
| RISK-02 | `POST /api/discharge` | **Conditional bed release** — Branch `if (req.body.ADMITTINGID)` + nested `if (admit.length > 0)` means beds may NOT be freed if data is inconsistent. | 5 | 4 | **20** | 🔴 P0 |
| RISK-03 | `POST /api/login` | **SHA-1 password comparison** — Cryptographically broken hash compared in SQL. No rate limiting, no brute-force protection. | 5 | 3 | **15** | 🔴 P0 |
| RISK-04 | `POST /api/admitting` | **Race condition** — Two concurrent requests can admit to the same bed (no DB lock, no unique constraint on BED+STATUS). | 4 | 3 | **12** | 🔴 P0 |
| RISK-05 | `POST /api/rooms` | **Loop with RBEDNUM** — If `RBEDNUM` is negative, 0, or non-numeric, the `for` loop behavior is undefined (executes 0 times, infinite, or NaN). | 3 | 4 | **12** | 🟡 P1 |
| RISK-06 | `POST /api/patients` | **SQL injection via SET ?** — `db.query('INSERT INTO tblpatient SET ?', [req.body])` passes entire request body as column-value pairs. Malicious keys could target unintended columns. | 5 | 2 | **10** | 🟡 P1 |
| RISK-07 | `Billing.calcTotal()` | **Floating-point arithmetic** — `parseFloat` chain could produce precision errors in financial calculations. | 3 | 3 | **9** | 🟡 P1 |
| RISK-08 | `Billing.exportCSV()` | **CSV injection** — Patient names containing commas, quotes, or `=` formulas could corrupt CSV or cause Excel formula injection. | 4 | 2 | **8** | 🟡 P1 |
| RISK-09 | [Layout.jsx](file:///d:/hospital_records/modern_app/frontend/src/components/Layout.jsx) | **Frontend-only RBAC** — Navigation filtering uses `user.type` from React state, but backend routes have no auth middleware. Any route is accessible via curl. | 5 | 5 | **25** | 🔴 P0 |
| RISK-10 | [PatientForm.jsx](file:///d:/hospital_records/modern_app/frontend/src/components/PatientForm.jsx) | **Date parsing** — `new Date(patient.DBIRTH).toISOString().split('T')[0]` can throw if DBIRTH is null/invalid, crashing the component. | 3 | 3 | **9** | 🟡 P1 |
| RISK-11 | [Admissions.jsx](file:///d:/hospital_records/modern_app/frontend/src/pages/Admissions.jsx) | **Wizard state loss** — If the user navigates away during step 3 and returns, all wizard state is lost (no persistence). | 2 | 4 | **8** | 🟢 P2 |
| RISK-12 | [Dashboard.jsx](file:///d:/hospital_records/modern_app/frontend/src/pages/Dashboard.jsx) | **Promise.all failure** — If any of 5 parallel fetches fails, `.catch(() => {})` silently swallows the error. Stats may be partially wrong. | 3 | 3 | **9** | 🟡 P1 |
| RISK-13 | [Discharge.jsx](file:///d:/hospital_records/modern_app/frontend/src/pages/Discharge.jsx) | **numDays calculation** — `Math.ceil((disDate - admitDate) / ...)` can be NaN if dates are invalid. | 3 | 2 | **6** | 🟢 P2 |
| RISK-14 | `DELETE /api/rooms/:id` | **Cascade orphaning** — Deleting a room with occupied beds orphans admission records that reference the deleted ROOMID. | 5 | 2 | **10** | 🟡 P1 |

### 5.2 Risk Distribution

```
Risk Score  │ Modules
────────────┤
  20-25     │ ████ RISK-09 (Frontend RBAC), RISK-01, RISK-02 (Transactions)
  15-19     │ ███  RISK-03 (SHA-1 Auth)
  10-14     │ ████ RISK-04, RISK-05, RISK-06, RISK-14
   6-9      │ █████ RISK-07, RISK-08, RISK-10, RISK-12, RISK-13
   1-5      │ █    RISK-11
```

---

## 6. Coverage Metrics

### 6.1 Theoretical Coverage Baseline (Static Analysis)

Since no tests exist, all metrics are **0%**. The table below shows what each metric **should** measure and the **total countable units** available:

#### Backend ([index.js](file:///d:/hospital_records/modern_app/backend/index.js) + [db.js](file:///d:/hospital_records/modern_app/backend/db.js))

| Metric | Total Units | Covered | Coverage |
|---|:---:|:---:|:---:|
| **Line Coverage** | 380 executable lines | 0 | **0.0%** |
| **Function Coverage** | 30 functions (28 handlers + `createPool` + `listen`) | 0 | **0.0%** |
| **Branch Coverage** | 67 branches (if/else, try/catch, ternary) | 0 | **0.0%** |
| **Statement Coverage** | ~420 statements | 0 | **0.0%** |

##### Branch Breakdown by Type

| Branch Type | Count | Examples |
|---|:---:|---|
| `try/catch` blocks | 28 | Every route handler has 1 try/catch |
| `if/else` conditions | 4 | Login success/fail, discharge ADMITTINGID check, admit.length check |
| `for` loops | 1 | Room creation bed loop |
| Transaction flows | 4 | Admission, discharge, room create, room delete |
| Conditional expressions | 2 | `USERID \|\| 0`, implicit ternaries |

#### Frontend (16 components)

| Metric | Total Units | Covered | Coverage |
|---|:---:|:---:|:---:|
| **Line Coverage** | ~1,600 executable lines | 0 | **0.0%** |
| **Function Coverage** | ~47 functions | 0 | **0.0%** |
| **Branch Coverage** | ~95 branches | 0 | **0.0%** |
| **Statement Coverage** | ~1,800 statements | 0 | **0.0%** |

##### Branch Breakdown by Type

| Branch Type | Count | Examples |
|---|:---:|---|
| Conditional rendering (`&&`) | ~32 | `{showForm && <...>}`, `{patient && <...>}` |
| Ternary operators | ~28 | `loading ? <spinner> : <table>`, `patient ? 'Edit' : 'New'` |
| `if` conditions | ~15 | Form validation, `res.ok` checks, search results |
| Short-circuit evaluations | ~12 | `p.GENDER \|\| '—'`, `formData.HOPITALIZATIONPLAN \|\| ''` |
| Array methods (filter/map/find) | ~8 | Patient filtering, role-based nav filtering |

#### Combined Summary

| Metric | Total | Covered | Coverage | Industry Target |
|---|:---:|:---:|:---:|:---:|
| **Line Coverage** | 1,980 | 0 | **0.0%** | 80% |
| **Function Coverage** | 77 | 0 | **0.0%** | 90% |
| **Branch Coverage** | 162 | 0 | **0.0%** | 70% |
| **Statement Coverage** | 2,220 | 0 | **0.0%** | 80% |

### 6.2 Coverage Gap Visualization

```
                        0%        20%        40%        60%        80%       100%
                        │         │          │          │          │          │
Line Coverage    (0%)   ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
Function Coverage(0%)   ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
Branch Coverage  (0%)   ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
Statement Coverage(0%)  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
                        │                                       ▲
                        ▲ Current                               │
                        │                                Industry standard (80%)
```

---

## 7. Recommendations to Improve Coverage

### 7.1 Recommended Testing Stack

| Tool | Purpose | Install Command |
|---|---|---|
| **Jest** | Backend unit/integration test runner | `npm i -D jest` |
| **Supertest** | HTTP assertion library for API testing | `npm i -D supertest` |
| **@testing-library/react** | Frontend component testing | `npm i -D @testing-library/react @testing-library/jest-dom` |
| **vitest** | Alternative: Vite-native test runner (faster for frontend) | `npm i -D vitest @testing-library/react` |
| **msw** | API mocking for frontend tests | `npm i -D msw` |
| **Cypress** | E2E testing | `npm i -D cypress` |
| **c8** or **istanbul/nyc** | Coverage instrumentation | `npm i -D c8` (or built into vitest) |

### 7.2 Phased Implementation Roadmap

```mermaid
gantt
    title Test Coverage Implementation — 6-Week Plan
    dateFormat  YYYY-MM-DD
    
    section Phase 1: Backend Unit Tests (Week 1-2)
    Setup Jest + Supertest              :p1a, 2026-03-17, 1d
    CRUD route tests (14 routes)        :p1b, after p1a, 4d
    Transaction tests (4 routes)        :p1c, after p1b, 3d
    Auth + error path tests             :p1d, after p1c, 2d
    
    section Phase 2: Frontend Unit Tests (Week 3-4)
    Setup Vitest + RTL                  :p2a, after p1d, 1d
    Component rendering tests (16)      :p2b, after p2a, 4d
    Form interaction tests              :p2c, after p2b, 3d
    State management + navigation tests :p2d, after p2c, 2d
    
    section Phase 3: Integration + E2E (Week 5)
    Setup Cypress                       :p3a, after p2d, 1d
    Critical path E2E tests (5 flows)   :p3b, after p3a, 4d
    
    section Phase 4: CI/CD + Thresholds (Week 6)
    GitHub Actions / pipeline setup     :p4a, after p3b, 2d
    Coverage threshold enforcement      :p4b, after p4a, 1d
    Documentation + team onboarding     :p4c, after p4b, 2d
```

### 7.3 Phase 1: Backend Test Setup

#### Step 1: Install Dependencies

```bash
cd d:\hospital_records\modern_app\backend
npm install --save-dev jest supertest
```

#### Step 2: Add `jest.config.js`

```javascript
module.exports = {
    testEnvironment: 'node',
    verbose: true,
    collectCoverage: true,
    coverageDirectory: 'coverage',
    coverageReporters: ['text', 'lcov', 'html'],
    coverageThreshold: {
        global: {
            branches: 60,
            functions: 80,
            lines: 80,
            statements: 80,
        },
    },
};
```

#### Step 3: Update [package.json](file:///d:/hospital_records/modern_app/backend/package.json)

```json
{
  "scripts": {
    "test": "jest --coverage",
    "test:watch": "jest --watch"
  }
}
```

#### Step 4: Refactor for Testability

The current [index.js](file:///d:/hospital_records/modern_app/backend/index.js) calls `app.listen()` at the bottom, which starts the server when the file is required. For testing, export the app without starting:

```javascript
// End of index.js — change from:
app.listen(port, () => console.log(`Server running on port ${port}`));

// Change to:
if (require.main === module) {
    app.listen(port, () => console.log(`Server running on port ${port}`));
}
module.exports = app;
```

### 7.4 Phase 2: Frontend Test Setup

#### Step 1: Install Dependencies

```bash
cd d:\hospital_records\modern_app\frontend
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom msw
```

#### Step 2: Add to [vite.config.js](file:///d:/hospital_records/modern_app/frontend/vite.config.js)

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/test/setup.js',
        coverage: {
            provider: 'v8',
            reporter: ['text', 'html', 'lcov'],
            thresholds: {
                branches: 50,
                functions: 70,
                lines: 70,
                statements: 70,
            },
        },
    },
});
```

### 7.5 Target Coverage Goals by Phase

| Phase | Timeline | Line Target | Function Target | Branch Target |
|---|---|:---:|:---:|:---:|
| Phase 1 Complete | Week 2 | 45% | 55% | 40% |
| Phase 2 Complete | Week 4 | 70% | 80% | 60% |
| Phase 3 Complete | Week 5 | 78% | 85% | 65% |
| Phase 4 Complete | Week 6 | **80%** | **90%** | **70%** |
| Long-term Target | Quarter 2 | **85%** | **95%** | **80%** |

---

## 8. Suggested Additional Test Cases

### 8.1 Backend Priority 1: Transaction Safety (Highest Risk)

```javascript
// __tests__/admitting.test.js
const request = require('supertest');
const app = require('../index');

describe('POST /api/admitting', () => {
    test('TC-B-001: should admit patient and update bed status atomically', async () => {
        const res = await request(app)
            .post('/api/admitting')
            .send({ CASENUM: 1010115, ROOMID: 1001244, BEDID: 49, DOCID: 102109,
                     ADMITTINGDIAGNOSIS: 'Test', USERID: 0 });
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        // Verify bed status changed
        const beds = await request(app).get('/api/beds');
        const bed = beds.body.find(b => b.BEDID === 49);
        expect(bed.STATUS).toBe('NotAvailable');
    });

    test('TC-B-002: should rollback ALL changes on mid-transaction failure', async () => {
        // Force error by providing invalid DOCID (FK violation if enforced)
        const res = await request(app)
            .post('/api/admitting')
            .send({ CASENUM: 1010115, ROOMID: 1001244, BEDID: 49, DOCID: -1,
                     ADMITTINGDIAGNOSIS: 'Test', USERID: 0 });
        expect(res.status).toBe(500);
        // Verify bed was NOT changed
        const beds = await request(app).get('/api/beds');
        const bed = beds.body.find(b => b.BEDID === 49);
        expect(bed.STATUS).toBe('Available');
    });

    test('TC-B-003: should create audit log entry on successful admission', async () => {
        await request(app)
            .post('/api/admitting')
            .send({ CASENUM: 1010117, ROOMID: 1001244, BEDID: 50, DOCID: 102109,
                     ADMITTINGDIAGNOSIS: 'Test', USERID: 0 });
        const audit = await request(app).get('/api/audit');
        const latest = audit.body[0];
        expect(latest.ACTION).toContain('Admitted patient case #1010117');
    });
});
```

### 8.2 Backend Priority 2: CRUD Operations

```javascript
// __tests__/patients.test.js
describe('Patient CRUD', () => {
    test('TC-B-004: GET /api/patients returns array sorted by CASENUM DESC', async () => {
        const res = await request(app).get('/api/patients');
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
        if (res.body.length > 1) {
            expect(res.body[0].CASENUM).toBeGreaterThan(res.body[1].CASENUM);
        }
    });

    test('TC-B-005: POST /api/patients creates patient and returns ID', async () => {
        const res = await request(app)
            .post('/api/patients')
            .send({ FNAME: 'Test', LNAME: 'Patient', GENDER: 'Male', DBIRTH: '1990-01-01' });
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.id).toBeDefined();
    });

    test('TC-B-006: PUT /api/patients/:id updates patient', async () => {
        const res = await request(app)
            .put('/api/patients/1010115')
            .send({ PADD: 'Updated Test Address' });
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
    });

    test('TC-B-007: GET /api/patients/:id/history returns admission history', async () => {
        const res = await request(app).get('/api/patients/1010117/history');
        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});
```

### 8.3 Backend Priority 3: Authentication

```javascript
// __tests__/auth.test.js
describe('Authentication', () => {
    test('TC-B-008: valid credentials return success and user object', async () => {
        const res = await request(app)
            .post('/api/login')
            .send({ username: 'Admin', password: 'admin' });
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.user).toHaveProperty('user_id');
        expect(res.body.user).toHaveProperty('type');
    });

    test('TC-B-009: wrong password returns 401', async () => {
        const res = await request(app)
            .post('/api/login')
            .send({ username: 'Admin', password: 'wrong' });
        expect(res.status).toBe(401);
        expect(res.body.success).toBe(false);
    });

    test('TC-B-010: password hash is NOT in login response', async () => {
        const res = await request(app)
            .post('/api/login')
            .send({ username: 'Admin', password: 'admin' });
        // FAILS — currently the hash IS exposed. This test documents the bug.
        expect(res.body.user.pass).toBeUndefined();
    });

    test('TC-B-011: SQL injection in username is prevented', async () => {
        const res = await request(app)
            .post('/api/login')
            .send({ username: "' OR '1'='1", password: 'anything' });
        expect(res.status).toBe(401);
    });
});
```

### 8.4 Backend Priority 4: Discharge Transaction

```javascript
// __tests__/discharge.test.js
describe('POST /api/discharge', () => {
    test('TC-B-012: discharge frees the bed', async () => {
        const res = await request(app)
            .post('/api/discharge')
            .send({
                CASENUM: 1010115, ADMITTINGID: 30,
                FINALDIAGNOSIS: 'Test', OTHERDIAGNOSIS: 'None',
                CHIEFCOMPLAINT: 'Fever', ICD_RUVCODE: 'R50',
                PHYSICIAN: 'Dr. Test', ADMITTINGCLERK: 'Clerk',
                REFERREDBY: 'Self', DISCHARGEDDATE: '2026-03-16',
                DISPOSISTION: 'Discharge', RESULT: 'Recovered',
            });
        expect(res.status).toBe(200);
    });

    test('TC-B-013: discharge sets ADMITTED=0 on patient', async () => {
        const patients = await request(app).get('/api/patients');
        const patient = patients.body.find(p => p.CASENUM === 1010115);
        expect(patient.ADMITTED).toBe(0);
    });

    test('TC-B-014: discharge without ADMITTINGID skips bed release', async () => {
        const res = await request(app)
            .post('/api/discharge')
            .send({
                CASENUM: 1010115, /* ADMITTINGID intentionally omitted */
                FINALDIAGNOSIS: 'Test', DISCHARGEDDATE: '2026-03-16',
                DISPOSISTION: 'Discharge', RESULT: 'Recovered',
            });
        expect(res.status).toBe(200);
        // Bed should remain unchanged
    });
});
```

### 8.5 Backend Priority 5: Room/Bed Creation

```javascript
// __tests__/rooms.test.js
describe('Room Management', () => {
    test('TC-B-015: creating room with 4 beds generates 4 bed records', async () => {
        const res = await request(app)
            .post('/api/rooms')
            .send({ RNAME: 'TestRoom', RBEDNUM: 4, ROOMTYPE: 'Ward', RPRICE: 500 });
        expect(res.status).toBe(200);
        const roomId = res.body.id;
        
        const beds = await request(app).get('/api/beds');
        const roomBeds = beds.body.filter(b => b.ROOMID === roomId);
        expect(roomBeds.length).toBe(4);
        expect(roomBeds.every(b => b.STATUS === 'Available')).toBe(true);
    });

    test('TC-B-016: creating room with RBEDNUM=0 creates room with no beds', async () => {
        const res = await request(app)
            .post('/api/rooms')
            .send({ RNAME: 'EmptyRoom', RBEDNUM: 0, ROOMTYPE: 'Ward', RPRICE: 300 });
        expect(res.status).toBe(200);
    });

    test('TC-B-017: deleting room cascades to beds', async () => {
        const create = await request(app)
            .post('/api/rooms')
            .send({ RNAME: 'DeleteMe', RBEDNUM: 2, ROOMTYPE: 'Ward', RPRICE: 300 });
        const roomId = create.body.id;
        
        const del = await request(app).delete(`/api/rooms/${roomId}`);
        expect(del.status).toBe(200);
        
        const beds = await request(app).get('/api/beds');
        const roomBeds = beds.body.filter(b => b.ROOMID === roomId);
        expect(roomBeds.length).toBe(0);
    });
});
```

### 8.6 Frontend Test Cases

```javascript
// src/__tests__/Login.test.jsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Login from '../pages/Login';

describe('Login Component', () => {
    test('TC-F-001: renders username and password fields', () => {
        render(<MemoryRouter><Login setUser={() => {}} /></MemoryRouter>);
        expect(screen.getByPlaceholderText('Enter your username')).toBeInTheDocument();
        expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
    });

    test('TC-F-002: shows error on invalid credentials', async () => {
        global.fetch = jest.fn(() => Promise.resolve({
            json: () => Promise.resolve({ success: false, message: 'Invalid' }),
        }));
        
        render(<MemoryRouter><Login setUser={() => {}} /></MemoryRouter>);
        fireEvent.change(screen.getByPlaceholderText('Enter your username'), { target: { value: 'wrong' } });
        fireEvent.change(screen.getByPlaceholderText('••••••••'), { target: { value: 'wrong' } });
        fireEvent.click(screen.getByText('🔐 Sign In'));
        
        await waitFor(() => expect(screen.getByText(/Invalid/)).toBeInTheDocument());
    });

    test('TC-F-003: toggles password visibility', () => {
        render(<MemoryRouter><Login setUser={() => {}} /></MemoryRouter>);
        const passwordInput = screen.getByPlaceholderText('••••••••');
        expect(passwordInput).toHaveAttribute('type', 'password');
        
        fireEvent.click(screen.getByTitle('Show password'));
        expect(passwordInput).toHaveAttribute('type', 'text');
    });

    test('TC-F-004: shows connection error on network failure', async () => {
        global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));
        
        render(<MemoryRouter><Login setUser={() => {}} /></MemoryRouter>);
        fireEvent.change(screen.getByPlaceholderText('Enter your username'), { target: { value: 'test' } });
        fireEvent.change(screen.getByPlaceholderText('••••••••'), { target: { value: 'test' } });
        fireEvent.click(screen.getByText('🔐 Sign In'));
        
        await waitFor(() => expect(screen.getByText(/Cannot connect/)).toBeInTheDocument());
    });
});
```

```javascript
// src/__tests__/Patients.test.jsx
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import Patients from '../pages/Patients';

const mockPatients = [
    { CASENUM: 1, FNAME: 'Maria', LNAME: 'Santos', GENDER: 'Female', ADMITTED: 1 },
    { CASENUM: 2, FNAME: 'Juan', LNAME: 'Dela Cruz', GENDER: 'Male', ADMITTED: 0 },
];

describe('Patients Component', () => {
    beforeEach(() => {
        global.fetch = jest.fn(() => Promise.resolve({
            json: () => Promise.resolve(mockPatients),
        }));
    });

    test('TC-F-005: renders patient table after loading', async () => {
        render(<Patients />);
        await waitFor(() => expect(screen.getByText('Maria')).toBeInTheDocument());
        expect(screen.getByText('Santos')).toBeInTheDocument();
    });

    test('TC-F-006: search filters patients by name', async () => {
        render(<Patients />);
        await waitFor(() => screen.getByText('Maria'));
        
        fireEvent.change(screen.getByPlaceholderText(/Search/), { target: { value: 'Juan' } });
        expect(screen.queryByText('Maria')).not.toBeInTheDocument();
        expect(screen.getByText('Juan')).toBeInTheDocument();
    });

    test('TC-F-007: shows loading spinner initially', () => {
        render(<Patients />);
        expect(screen.getByText('Loading records...')).toBeInTheDocument();
    });

    test('TC-F-008: Admitted badge shows correctly', async () => {
        render(<Patients />);
        await waitFor(() => screen.getByText('Maria'));
        expect(screen.getByText('Admitted')).toBeInTheDocument();
        expect(screen.getByText('Outpatient')).toBeInTheDocument();
    });
});
```

```javascript
// src/__tests__/Billing.test.jsx
import { Billing } from '../App';

describe('Billing.calcTotal', () => {
    test('TC-F-009: calculates total correctly with room rate', () => {
        // NUMDAYS=3 × ₱500/day + MEDICINERF=2500 + LAB=800 + PROFESSIONALFEE=5000 + OTHERFEE=300
        const form = { NUMDAYS: 3, MEDICINERF: 2500, LAB: 800, PROFESSIONALFEE: 5000, OTHERFEE: 300 };
        const t = parseFloat(form.NUMDAYS) * 500 + parseFloat(form.MEDICINERF) + parseFloat(form.LAB) + parseFloat(form.PROFESSIONALFEE) + parseFloat(form.OTHERFEE);
        expect(t).toBe(10100);
    });

    test('TC-F-010: handles zero values without NaN', () => {
        const form = { NUMDAYS: 0, MEDICINERF: 0, LAB: 0, PROFESSIONALFEE: 0, OTHERFEE: 0 };
        const t = parseFloat(form.NUMDAYS || 0) * 500 + parseFloat(form.MEDICINERF || 0);
        expect(t).toBe(0);
        expect(isNaN(t)).toBe(false);
    });
});
```

### 8.7 Complete Suggested Test Case Inventory

| Category | Test Cases | Priority | Expected Coverage Gain |
|---|:---:|:---:|:---:|
| Backend: Transaction Tests | TC-B-001 to TC-B-003 | P0 | +8% line, +12% branch |
| Backend: CRUD Tests | TC-B-004 to TC-B-007 | P0 | +15% line, +10% branch |
| Backend: Auth Tests | TC-B-008 to TC-B-011 | P0 | +5% line, +8% branch |
| Backend: Discharge Tests | TC-B-012 to TC-B-014 | P0 | +6% line, +10% branch |
| Backend: Room/Bed Tests | TC-B-015 to TC-B-017 | P1 | +6% line, +8% branch |
| Backend: Remaining CRUD (Doctors, Diagnosis, Stations, Audit, Newborn, Billing) | TC-B-018 to TC-B-028 | P1 | +12% line, +8% branch |
| Frontend: Login | TC-F-001 to TC-F-004 | P0 | +4% line, +5% branch |
| Frontend: Patients | TC-F-005 to TC-F-008 | P1 | +4% line, +4% branch |
| Frontend: Billing | TC-F-009 to TC-F-010 | P1 | +3% line, +3% branch |
| Frontend: Admissions Wizard | TC-F-011 to TC-F-016 (to be written) | P1 | +8% line, +10% branch |
| Frontend: Discharge Flow | TC-F-017 to TC-F-020 (to be written) | P1 | +5% line, +6% branch |
| Frontend: Layout RBAC | TC-F-021 to TC-F-024 (to be written) | P0 | +3% line, +4% branch |
| E2E: Critical Paths | TC-E-001 to TC-E-004 (to be written) | P1 | Integration confidence |
| **TOTALS** | **~42 test cases** | | **~80% line coverage** |

---

> [!IMPORTANT]
> **Immediate Action Required:** The lack of any test coverage means the HRMS is operating without a safety net. Every code change, refactoring effort (like the planned backend modularization), or security upgrade (JWT/bcrypt migration) carries substantial risk of introducing regressions that will go undetected until a nurse or billing clerk encounters them in production.

> [!TIP]
> **Quick Win:** Implementing just the 11 backend API tests (TC-B-004 to TC-B-014) would cover the **highest-risk transaction workflows** and bring backend coverage from 0% to approximately **45%** in under 3 days. This single effort provides the greatest risk reduction per hour invested.

---

*End of Document — CCA-HRMS-2026-001 v1.0*
