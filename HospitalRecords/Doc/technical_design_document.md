# Hospital Records Management System — Technical Design Document

| Field            | Value                                        |
|------------------|----------------------------------------------|
| **Document ID**  | TDD-HRMS-2026-001                            |
| **Version**      | 1.0                                          |
| **Date**         | 2026-03-16                                   |
| **Status**       | Approved                                     |
| **Author**       | Engineering Team                             |
| **Reviewers**    | —                                            |

---

## Table of Contents

1. [System Overview](#1-system-overview)
2. [Architecture Diagram](#2-architecture-diagram)
3. [Technology Stack](#3-technology-stack)
4. [Module Breakdown](#4-module-breakdown)
5. [Data Flow Explanation](#5-data-flow-explanation)
6. [Database Design](#6-database-design)
7. [API Design](#7-api-design)
8. [Error Handling Strategy](#8-error-handling-strategy)
9. [Security Considerations](#9-security-considerations)
10. [Scalability Considerations](#10-scalability-considerations)
11. [Logging and Monitoring](#11-logging-and-monitoring)
12. [Deployment Architecture](#12-deployment-architecture)
13. [Future Enhancements](#13-future-enhancements)

---

## 1. System Overview

### 1.1 Purpose

The **Hospital Records Management System (HRMS)** is a full-stack web application that digitizes and manages the complete operational and clinical workflow of a hospital. It replaces a legacy VB.NET desktop application with a modern, browser-accessible platform.

### 1.2 Scope

The system manages the following hospital functions:

| Domain                     | Capabilities                                                                 |
|----------------------------|-----------------------------------------------------------------------------|
| **Patient Management**     | Registration, demographics, insurance (PhilHealth), admission status        |
| **Admissions & ER**        | Admit patients, assign rooms/beds, track admission status                   |
| **Room & Bed Allocation**  | Ward/private room inventory, real-time bed availability                     |
| **Medical Records**        | BP records, IVF tracking, nurse notes, medications, PRN drugs, lab orders   |
| **Physician Directory**    | Roster with specializations and contact information                         |
| **Newborn Registry**       | Birth records including type, weight, attending physician, family details   |
| **Billing**                | Itemized charges (medicine, lab, professional fees), total computation      |
| **Discharge Summaries**    | Final diagnosis, ICD codes, disposition, bed release                        |
| **Diagnosis Catalog**      | Maintain a master list of diagnoses                                         |
| **User & Access Control**  | Role-based access (Administrator, ER, Station 1/2)                          |
| **Audit Trail**            | Track all critical user actions with timestamps                             |
| **Reporting**              | Admitted/discharged patient reports, CSV export                             |

### 1.3 Key Stakeholders

- **Hospital Administrators** — Full system access, user management, reports
- **ER Staff** — Patient admission and emergency triage
- **Nursing Stations** — Vitals logging, medication tracking, nurse notes
- **Billing Department** — Financial record generation and export

### 1.4 Legacy Context

The system was migrated from a VB.NET WinForms desktop app (`.NET Framework 4.7.2`) that used `MySql.Data` and SAP Crystal Reports 13. The existing `hospitaldb` MySQL schema was preserved in its entirety to ensure data continuity and zero-downtime migration.

---

## 2. Architecture Diagram

The HRMS follows a **three-tier client-server architecture** with a clear separation of concerns.

```
┌──────────────────────────────────────────────────────────────────────┐
│                        CLIENT TIER (Browser)                        │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │              React 19 SPA  (Vite Dev Server :5173)            │  │
│  │                                                                │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │  │
│  │  │  Login   │ │Dashboard │ │ Patients │ │  Admissions      │  │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────────────┘  │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │  │
│  │  │  Rooms   │ │Physicians│ │ Billing  │ │  Discharge       │  │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────────────┘  │  │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │  │
│  │  │ Newborns │ │Diagnosis │ │  Report  │ │  Audit Logs      │  │  │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────────────┘  │  │
│  │  ┌──────────┐ ┌──────────┐                                    │  │
│  │  │ Stations │ │  Users   │        react-router-dom v7         │  │
│  │  └──────────┘ └──────────┘                                    │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                          │  HTTP/JSON (fetch)                        │
└──────────────────────────┼───────────────────────────────────────────┘
                           │
┌──────────────────────────┼───────────────────────────────────────────┐
│                    API TIER (Server :5000)                            │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │                     Express.js v5 REST API                    │  │
│  │                                                                │  │
│  │  Middleware Pipeline:                                          │  │
│  │  ┌──────┐  ┌──────────┐  ┌────────────────┐  ┌────────────┐  │  │
│  │  │ CORS │─▸│ JSON Body│─▸│ Route Handlers │─▸│ Error Resp │  │  │
│  │  └──────┘  └──────────┘  └────────────────┘  └────────────┘  │  │
│  │                                                                │  │
│  │  Route Groups:                                                 │  │
│  │  /api/login  /api/users  /api/patients  /api/admitting         │  │
│  │  /api/rooms  /api/beds   /api/doctors   /api/diagnosis         │  │
│  │  /api/discharge  /api/billing  /api/newborn  /api/stations     │  │
│  │  /api/report/admitted  /api/report/discharged  /api/audit      │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                          │  mysql2/promise                            │
└──────────────────────────┼───────────────────────────────────────────┘
                           │
┌──────────────────────────┼───────────────────────────────────────────┐
│                    DATA TIER (MySQL 5.5+)                             │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │                    Database: hospitaldb                        │  │
│  │                                                                │  │
│  │  Core Tables:        Medical Tables:       Support Tables:     │  │
│  │  ├─ tblpatient       ├─ tblbprecord        ├─ tblroom         │  │
│  │  ├─ tbladmitting     ├─ tblivfrecord       ├─ tblbed          │  │
│  │  ├─ tbldischarge..   ├─ tblmedication      ├─ tbldoctor       │  │
│  │  ├─ tblbiling        ├─ tblprnmedication   ├─ tbldiagnosis    │  │
│  │  ├─ tblnewborn       ├─ tblnursenotes      ├─ tblautonumber   │  │
│  │  └─ user             ├─ tbllaboratory      ├─ tblstation      │  │
│  │                      └─ tbltransfuseon      └─ tblauditlog     │  │
│  └────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

### Component Interaction Summary

| From → To          | Protocol           | Purpose                              |
|---------------------|--------------------|--------------------------------------|
| Browser → API       | HTTP/JSON (REST)   | All data operations via `fetch()`    |
| API → MySQL         | TCP (mysql2 pool)  | Parameterized queries, transactions  |
| API → API (internal)| In-process         | Audit log writes on critical actions |

---

## 3. Technology Stack

### 3.1 Frontend

| Technology          | Version  | Purpose                                       |
|---------------------|----------|-----------------------------------------------|
| React               | 19.2     | UI component library                          |
| Vite                | 7.3      | Build tool and dev server                     |
| react-router-dom    | 7.13     | Client-side routing (SPA)                     |
| lucide-react        | 0.577    | Icon library                                  |
| Vanilla CSS         | —        | Styling (glassmorphism, gradients, animations)|
| ESLint              | 9.39     | Code linting                                  |

### 3.2 Backend

| Technology  | Version | Purpose                                  |
|-------------|---------|------------------------------------------|
| Node.js     | 18+     | Server runtime                           |
| Express     | 5.2     | HTTP framework and routing               |
| mysql2      | 3.19    | MySQL driver (promise-based, pooling)    |
| dotenv      | 17.3    | Environment variable management          |
| cors        | 2.8     | Cross-origin request support             |

### 3.3 Database

| Technology | Version | Purpose                  |
|------------|---------|--------------------------|
| MySQL      | 5.5+    | Relational data storage  |

### 3.4 Legacy (Reference Only)

| Technology          | Purpose                        |
|---------------------|--------------------------------|
| VB.NET / WinForms   | Original desktop client        |
| .NET Framework 4.7.2| Runtime                        |
| SAP Crystal Reports  | Report generation (replaced)  |

---

## 4. Module Breakdown

### 4.1 Frontend Modules

| Module / Page      | File                              | Responsibility                                       |
|--------------------|-----------------------------------|------------------------------------------------------|
| **Login**          | `pages/Login.jsx`                 | SHA-1 credential authentication, session init        |
| **Dashboard**      | `pages/Dashboard.jsx`             | Summary cards, quick actions, navigation hub         |
| **Patients**       | `pages/Patients.jsx`              | CRUD for patient demographics, admission history     |
| **Patient Form**   | `components/PatientForm.jsx`      | Reusable form for patient registration/edit          |
| **Admissions**     | `pages/Admissions.jsx`            | Admit patients, assign rooms/beds/doctors            |
| **Rooms & Beds**   | `pages/Rooms.jsx`                 | Room inventory, bed status, CRUD operations          |
| **Physicians**     | `pages/Physicians.jsx`            | Doctor roster CRUD with specialization               |
| **Newborns**       | Inline in [App.jsx](file:///d:/hospital_records/modern_app/frontend/src/App.jsx)               | Delivery record management                           |
| **Billing**        | Inline in [App.jsx](file:///d:/hospital_records/modern_app/frontend/src/App.jsx)               | Billing entry, total computation, CSV export         |
| **Diagnosis**      | `pages/Diagnosis.jsx`             | Diagnosis master list management                     |
| **Discharge**      | `pages/Discharge.jsx`             | Discharge summaries, bed release, status update      |
| **Manage Users**   | `pages/ManageUsers.jsx`           | User CRUD with role assignment                       |
| **Reports**        | `pages/Report.jsx`                | Admitted/discharged patient reports                   |
| **Stations**       | `pages/Stations.jsx`              | Nursing station management                           |
| **Audit Logs**     | `pages/AuditLogs.jsx`             | System activity trail viewer                         |
| **Layout**         | `components/Layout.jsx`           | Sidebar nav, header, MDI-style wrapper               |

### 4.2 Backend Modules

The backend is a **monolithic Express application** organized into 14 logical route groups within a single [index.js](file:///d:/hospital_records/modern_app/backend/index.js) file:

| Route Group     | Endpoint Prefix          | Tables Accessed                                    |
|-----------------|--------------------------|---------------------------------------------------|
| Auth            | `POST /api/login`        | `user`                                            |
| Users           | `/api/users`             | `user`                                            |
| Patients        | `/api/patients`          | `tblpatient`, `tblauditlog`                       |
| Admitting       | `/api/admitting`         | `tbladmitting`, `tblpatient`, `tblbed`, `tblroom`, `tbldoctor`, `tblauditlog` |
| Rooms           | `/api/rooms`             | `tblroom`, `tblbed`                               |
| Beds            | `/api/beds`              | `tblbed`, `tblroom`                               |
| Doctors         | `/api/doctors`           | `tbldoctor`                                       |
| Diagnosis       | `/api/diagnosis`         | `tbldiagnosis`                                    |
| Discharge       | `/api/discharge`         | `tbldischargesummary`, `tblpatient`, `tbladmitting`, `tblbed`, `tblauditlog` |
| Billing         | `/api/billing`           | `tblbiling`, `tblpatient`                         |
| Newborn         | `/api/newborn`           | `tblnewborn`, `tbldoctor`                         |
| Reports         | `/api/report/*`          | `tblpatient`, `tbladmitting`, `tblroom`, `tbldoctor`, `tbldischargesummary` |
| Stations        | `/api/stations`          | `tblstation`                                      |
| Audit           | `/api/audit`             | `tblauditlog`                                     |

### 4.3 Database Module

| File     | Purpose                                                          |
|----------|------------------------------------------------------------------|
| [db.js](file:///d:/hospital_records/modern_app/backend/db.js)  | Creates and exports a `mysql2/promise` connection pool (limit: 10) configured via [.env](file:///d:/hospital_records/modern_app/backend/.env) |

---

## 5. Data Flow Explanation

### 5.1 Patient Admission Flow (Critical Path)

This is the most complex transactional flow in the system, involving 4 tables within a single database transaction:

```mermaid
sequenceDiagram
    participant U as User (Browser)
    participant API as Express API
    participant DB as MySQL

    U->>API: POST /api/admitting<br/>{CASENUM, ROOMID, BEDID, DOCID, DIAGNOSIS}
    API->>DB: BEGIN TRANSACTION
    API->>DB: INSERT INTO tbladmitting (...)
    API->>DB: UPDATE tblbed SET STATUS='NotAvailable' WHERE BEDID=?
    API->>DB: UPDATE tblpatient SET ADMITTED=1 WHERE CASENUM=?
    API->>DB: INSERT INTO tblauditlog (...)
    API->>DB: COMMIT
    API-->>U: { success: true }

    Note over API,DB: On error → ROLLBACK + release connection
```

### 5.2 Patient Discharge Flow

```mermaid
sequenceDiagram
    participant U as User (Browser)
    participant API as Express API
    participant DB as MySQL

    U->>API: POST /api/discharge<br/>{CASENUM, ADMITTINGID, FINALDIAGNOSIS, ...}
    API->>DB: BEGIN TRANSACTION
    API->>DB: INSERT INTO tbldischargesummary (...)
    API->>DB: UPDATE tblpatient SET ADMITTED=0 WHERE CASENUM=?
    API->>DB: SELECT BEDID FROM tbladmitting WHERE ADMITTINGID=?
    API->>DB: UPDATE tblbed SET STATUS='Available' WHERE BEDID=?
    API->>DB: INSERT INTO tblauditlog (...)
    API->>DB: COMMIT
    API-->>U: { success: true }
```

### 5.3 Standard CRUD Flow (e.g., Patients, Doctors)

```
Browser ──fetch()──▸ Express Route Handler ──db.query()──▸ MySQL
                                                             │
Browser ◂──JSON──── Express Route Handler ◂──[rows]──────────┘
```

### 5.4 Room Creation Flow (with cascading bed generation)

When a room is created, the system auto-generates bed records based on `RBEDNUM`:

```
POST /api/rooms { RNAME: "ICU-1", RBEDNUM: 6, ... }
  → BEGIN TRANSACTION
  → INSERT tblroom → get ROOMID
  → LOOP 1..6: INSERT tblbed (BEDNUM=i, STATUS='Available', ROOMID)
  → COMMIT
```

---

## 6. Database Design

### 6.1 Entity Relationship Overview

```mermaid
erDiagram
    tblpatient ||--o{ tbladmitting : "CASENUM"
    tbladmitting ||--o| tbldischargesummary : "ADMITTINGID"
    tbladmitting }o--|| tblroom : "ROOMID"
    tbladmitting }o--|| tblbed : "BEDID"
    tbladmitting }o--|| tbldoctor : "DOCID"
    tblroom ||--o{ tblbed : "ROOMID"
    tblpatient ||--o{ tblbiling : "CASENUM"
    tblpatient ||--o{ tblbprecord : "CASENUM"
    tblpatient ||--o{ tblivfrecord : "CASENUM"
    tblpatient ||--o{ tblmedication : "CASENUM"
    tblpatient ||--o{ tblnursenotes : "CASENUM"
    tblpatient ||--o{ tblprnmedication : "CASENUM"
    tblmedication }o--|| tbldoctor : "DOCID"
    tblnewborn }o--|| tbldoctor : "DOCID"
    tblmedication ||--o{ tbllaboratory : "MEDICATIONID"
    tblmedication ||--o{ tbltransfuseon : "MEDICATIONID"
```

### 6.2 Table Definitions

#### Core Tables

| Table                    | PK             | Key Columns                                                     | Engine  |
|--------------------------|----------------|------------------------------------------------------------------|---------|
| `tblpatient`             | `CASENUM`      | FNAME, LNAME, MNAME, GENDER, DBIRTH, PADD, CIVILSTATUS, ADMITTED, PHILHEALTH | InnoDB  |
| `tbladmitting`           | `ADMITTINGID`  | CASENUM→FK, ROOMID→FK, BEDID→FK, DOCID→FK, DATEADMIT, ADMITTINGSTATUS | InnoDB  |
| `tbldischargesummary`    | `DISCHARGEID`  | CASENUM→FK, ADMITTINGID→FK, FINALDIAGNOSIS, ICD_RUVCODE, DISPOSISTION, RESULT | InnoDB  |
| `tblbiling`              | `BILLINGID`    | CASENUM, NUMDAYS, OR/DRFEE, MEDICINERF, LAB, PROFESSIONALFEE, TOTAL | InnoDB  |
| `user`                   | `user_id`      | name, user_name, pass (SHA1), type                               | MyISAM  |

#### Medical Tracking Tables

| Table                | PK             | Key Columns                                                    |
|----------------------|----------------|----------------------------------------------------------------|
| `tblbprecord`        | `BPID`         | CASENUM, ADMITTINGID, BPDATE, BP, PR, RR                      |
| `tblivfrecord`       | `IVFID`        | CASENUM, ADDMITINGID, KINDOFSOLUTION, IVFRATE, STARTNURSE     |
| `tblmedication`      | `MEDICATIONID` | CASENUM, ADMITTINGID, DOCID→FK, MEDECATION, TREATMENT          |
| `tblprnmedication`   | `PRN_MED_ID`   | CASENUM, ADMITTINGID, DRUGSNAME, DOSAGE, ROUTE                 |
| `tblnursenotes`      | `NOTESID`      | CASENUM, ADDMITINGID, FOCUS, NOTESDATA, NOTESACTION            |
| `tbllaboratory`      | `LABID`        | MEDICATIONID→FK, LABDATE, LABDESC                              |
| `tbltransfuseon`     | `FUSEONID`     | MEDICATIONID→FK, FUSEONDATE, FUSEONDESC                        |

#### Infrastructure Tables

| Table              | PK           | Key Columns                                        |
|--------------------|--------------|---------------------------------------------------|
| `tblroom`          | `ROOMID`     | RNAME, RBEDNUM, STATION, ROOMTYPE, RPRICE          |
| `tblbed`           | `BEDID`      | BEDNUM, STATUS (Available/NotAvailable), ROOMID→FK  |
| `tbldoctor`        | `DOCID`      | DOCNAME, DOCFIELDS (specialization), CONTACTNUM     |
| `tbldiagnosis`     | `DIAGNOSISID`| DIAGNOSIS, DESCRIPTION                              |
| `tblnewborn`       | `NEWBORNID`  | CASENUM, CNAME, CSEX, DBIRTH, TYPOFBIRTH, DOCID→FK |
| `tblautonumber`    | `ID`         | STRT, END, INCREMENT, DESCRIPTION                   |
| `tblauditlog`      | Auto         | USER_NAME, ACTION, TIMESTAMP                        |

### 6.3 Key Relationships

- **`tblpatient.CASENUM`** is the central foreign key referenced by `tbladmitting`, `tblbiling`, and all medical record tables.
- **`tbladmitting`** acts as a junction entity linking patients → rooms → beds → doctors.
- **`tblbed.STATUS`** is dynamically toggled between `Available` and `NotAvailable` during admission/discharge transactions.
- **`tblroom` → `tblbed`** is a one-to-many relationship; beds are auto-created when rooms are added.

---

## 7. API Design

### 7.1 Base Configuration

| Property      | Value                        |
|---------------|------------------------------|
| Base URL      | `http://localhost:5000/api`   |
| Content-Type  | `application/json`           |
| Auth          | Session-based (no JWT yet)   |

### 7.2 Endpoint Reference

#### Authentication

```
POST /api/login
```
**Request:**
```json
{ "username": "Admin", "password": "admin123" }
```
**Response (200):**
```json
{ "success": true, "user": { "user_id": 531326, "name": "Admin", "user_name": "Admin", "type": "Administrator" } }
```
**Response (401):**
```json
{ "success": false, "message": "Invalid username or password" }
```

#### Patients

| Method   | Endpoint                      | Description                    |
|----------|-------------------------------|--------------------------------|
| `GET`    | `/api/patients`               | List all patients (DESC)       |
| `POST`   | `/api/patients`               | Register new patient           |
| `PUT`    | `/api/patients/:id`           | Update patient demographics    |
| `GET`    | `/api/patients/:id/history`   | Get admission/diagnosis history|

**POST /api/patients — Request:**
```json
{
  "FNAME": "Maria", "LNAME": "Santos", "MNAME": "C.", "GENDER": "Female",
  "DBIRTH": "1990-05-15", "PADD": "Brgy. 1, Kabankalan City",
  "CIVILSTATUS": "Single", "PHILHEALTH": 1
}
```
**Response (200):**
```json
{ "success": true, "id": 1010120 }
```

#### Admitting

| Method | Endpoint          | Description                              |
|--------|-------------------|------------------------------------------|
| `GET`  | `/api/admitting`  | List all admissions with JOINed details  |
| `POST` | `/api/admitting`  | Admit patient (transactional)            |

#### Rooms & Beds

| Method   | Endpoint           | Description                            |
|----------|--------------------|----------------------------------------|
| `GET`    | `/api/rooms`       | List all rooms                         |
| `POST`   | `/api/rooms`       | Create room + auto-generate beds       |
| `PUT`    | `/api/rooms/:id`   | Update room details                    |
| `DELETE` | `/api/rooms/:id`   | Delete room + cascade delete beds      |
| `GET`    | `/api/beds`        | List all beds with room info           |

#### Doctors, Diagnosis, Discharge, Billing, Newborn, Stations, Audit

All follow standard REST CRUD patterns. Key notes:

- **Discharge** (`POST /api/discharge`): Transactional — inserts summary, marks patient as not admitted, releases bed.
- **Billing** (`POST /api/billing`): Calculates `TOTAL = (NUMDAYS × 500) + MEDICINERF + LAB + PROFESSIONALFEE + OTHERFEE`.
- **Reports** (`GET /api/report/admitted`, `GET /api/report/discharged`): Read-only aggregate queries with multi-table JOINs.
- **Audit** (`GET /api/audit`): Returns last 100 audit log entries ordered by timestamp DESC.

---

## 8. Error Handling Strategy

### 8.1 Backend Error Handling

| Layer            | Strategy                                                    |
|------------------|-------------------------------------------------------------|
| **Route Level**  | Every route handler wraps DB calls in `try/catch`           |
| **Transactions** | Multi-table operations use `conn.beginTransaction()` → `conn.rollback()` on error → `conn.release()` in `finally` |
| **Response**     | Errors return `{ error: err.message }` with HTTP 500        |
| **Auth**         | Invalid credentials return HTTP 401 with descriptive message|

### 8.2 Frontend Error Handling

| Pattern                 | Implementation                                             |
|-------------------------|------------------------------------------------------------|
| **API Errors**          | `.catch()` on fetch; display `alert-error` banners         |
| **User Feedback**       | Emoji-prefixed status messages (✅ success, ❌ error)       |
| **Loading States**      | Spinner components during async operations                 |
| **Empty States**        | "No records found" messages in table bodies                |

### 8.3 Error Response Format

```json
{
  "error": "Duplicate entry '1010115' for key 'PRIMARY'"
}
```

> [!IMPORTANT]
> In production, raw database error messages should be sanitized before sending to clients to avoid information leakage.

---

## 9. Security Considerations

### 9.1 Current Implementation

| Area                  | Status   | Details                                           |
|-----------------------|----------|---------------------------------------------------|
| **Password Storage**  | ⚠️ Basic | SHA-1 hashing (legacy compatibility)              |
| **SQL Injection**     | ✅ Safe  | Parameterized queries (`?` placeholders) via mysql2|
| **CORS**              | ⚠️ Open  | `cors()` with default config (allows all origins)  |
| **Auth State**        | ⚠️ Basic | Client-side React state; no token/session mechanism|
| **Input Validation**  | ⚠️ Minimal| Frontend `required` attributes; no server-side validation |
| **HTTPS**             | ❌ None  | HTTP-only in development                           |

### 9.2 Recommended Security Hardening

| Priority | Recommendation                                                   |
|----------|------------------------------------------------------------------|
| **P0**   | Replace SHA-1 with `bcrypt` (cost factor ≥ 12) for password hashing |
| **P0**   | Implement JWT or session-based authentication with httpOnly cookies|
| **P0**   | Add server-side input validation and sanitization (e.g., `joi`, `express-validator`) |
| **P1**   | Restrict CORS to specific allowed origins                         |
| **P1**   | Enable HTTPS via TLS/SSL certificates                            |
| **P1**   | Add rate limiting (`express-rate-limit`) to auth endpoints        |
| **P2**   | Implement RBAC middleware to enforce role permissions per route    |
| **P2**   | Add CSP (Content-Security-Policy) and other security headers (`helmet`) |
| **P2**   | Encrypt sensitive patient data at rest (HIPAA/Data Privacy Act compliance) |

---

## 10. Scalability Considerations

### 10.1 Current Capacity

| Component          | Configuration           | Estimated Limit              |
|--------------------|-------------------------|------------------------------|
| DB Connection Pool | 10 connections           | ~100 concurrent users        |
| API Server         | Single-process Node.js   | ~1000 req/sec (CRUD)         |
| Frontend           | Static SPA               | Unlimited (CDN-distributable)|

### 10.2 Scaling Strategy

```
                    PHASE 1 (Current)          PHASE 2                PHASE 3
                    ┌───────────┐        ┌──────────────┐      ┌──────────────────┐
  Frontend          │ Vite Dev  │   ──▸  │ Nginx Static │ ──▸  │ CDN (CloudFront) │
                    └───────────┘        └──────────────┘      └──────────────────┘
                    ┌───────────┐        ┌──────────────┐      ┌──────────────────┐
  API               │ Single    │   ──▸  │ PM2 Cluster  │ ──▸  │ K8s + HPA        │
                    │ Process   │        │ (4 workers)  │      │ (auto-scale)     │
                    └───────────┘        └──────────────┘      └──────────────────┘
                    ┌───────────┐        ┌──────────────┐      ┌──────────────────┐
  Database          │ Single    │   ──▸  │ Read Replica │ ──▸  │ Vitess / Aurora  │
                    │ MySQL     │        │ + Primary    │      │ Cluster          │
                    └───────────┘        └──────────────┘      └──────────────────┘
```

### 10.3 Key Optimizations

| Optimization               | Impact                                          |
|----------------------------|--------------------------------------------------|
| Add indexes on FK columns  | 5–10x faster JOIN queries                        |
| Redis caching              | Cache room/bed availability, doctor lists         |
| Connection pool tuning     | Increase to 25–50 based on load testing           |
| API response pagination    | Prevent large payload transfers on patient lists  |
| Lazy-load frontend routes  | Reduce initial JS bundle size by ~40%             |

---

## 11. Logging and Monitoring

### 11.1 Application-Level Audit Logging

The system maintains an `tblauditlog` table that records critical user actions:

| Action Type           | Trigger                        | Log Entry Example                    |
|-----------------------|--------------------------------|--------------------------------------|
| Patient Registration  | `POST /api/patients`           | `Registered new patient: Maria Santos`|
| Patient Admission     | `POST /api/admitting`          | `Admitted patient case #1010120`     |
| Patient Discharge     | `POST /api/discharge`          | `Discharged patient case #1010117`   |

**Audit endpoint:** `GET /api/audit` — Returns the 100 most recent log entries.

### 11.2 Recommended Monitoring Stack

| Layer        | Tool                  | Purpose                                    |
|--------------|-----------------------|--------------------------------------------|
| Application  | `winston` / `pino`    | Structured JSON logging with log levels    |
| Process      | PM2                   | Process health, restart on crash, log rotation |
| Infrastructure| Prometheus + Grafana | CPU, memory, request latency dashboards    |
| Error Tracking| Sentry               | Frontend + backend exception tracking       |
| Uptime       | UptimeRobot / Pingdom | Endpoint availability alerting              |
| DB           | MySQL Slow Query Log  | Identify queries exceeding 1s threshold     |

### 11.3 Recommended Log Format

```json
{
  "timestamp": "2026-03-16T10:12:00.000Z",
  "level": "info",
  "service": "hrms-api",
  "method": "POST",
  "path": "/api/admitting",
  "statusCode": 200,
  "responseTime": 45,
  "userId": 531326,
  "action": "ADMIT_PATIENT",
  "metadata": { "casenum": 1010120, "roomId": 1001244 }
}
```

---

## 12. Deployment Architecture

### 12.1 Current (Development)

```
Developer Machine (Windows)
├── MySQL Server (localhost:3306) ── hospitaldb
├── Backend: node index.js (localhost:5000)
└── Frontend: npm run dev (localhost:5173)
```

### 12.2 Recommended Production Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Cloud Provider (AWS / GCP / Azure)       │
│                                                                  │
│  ┌─────────────┐     ┌─────────────────────────────────────┐   │
│  │   Nginx     │     │          Application Server          │   │
│  │   Reverse   │────▸│                                     │   │
│  │   Proxy     │     │  ┌─────────────────────────────┐    │   │
│  │   + SSL     │     │  │   PM2 Cluster Mode          │    │   │
│  │             │     │  │   ├── Worker 1 (Express)     │    │   │
│  │  Serves     │     │  │   ├── Worker 2 (Express)     │    │   │
│  │  React      │     │  │   ├── Worker 3 (Express)     │    │   │
│  │  Static     │     │  │   └── Worker 4 (Express)     │    │   │
│  │  Bundle     │     │  └─────────────────────────────┘    │   │
│  └─────────────┘     └──────────────┬──────────────────────┘   │
│                                      │                          │
│                        ┌─────────────┴──────────────┐          │
│                        │    MySQL 8.0 (RDS/Cloud)    │          │
│                        │    ├── Primary (Write)      │          │
│                        │    └── Replica (Read)       │          │
│                        └────────────────────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

### 12.3 Deployment Checklist

| Step | Action                                                        |
|------|---------------------------------------------------------------|
| 1    | Build frontend: `npm run build` → outputs to `dist/`         |
| 2    | Configure [.env](file:///d:/hospital_records/modern_app/backend/.env) for production DB credentials                |
| 3    | Set `NODE_ENV=production`                                     |
| 4    | Start backend with PM2: `pm2 start index.js -i max`          |
| 5    | Configure Nginx to serve `dist/` and proxy `/api` to PM2     |
| 6    | Provision SSL certificate (Let's Encrypt / ACM)               |
| 7    | Set up MySQL backups (daily automated snapshots)              |
| 8    | Configure firewall rules (only 80/443 public)                |

---

## 13. Future Enhancements

### 13.1 Short-Term (Next Release)

| Enhancement                      | Impact     | Effort  |
|----------------------------------|------------|---------|
| JWT authentication + RBAC middleware | Security   | Medium  |
| Server-side input validation     | Security   | Low     |
| API pagination + search filters  | Performance| Low     |
| Extract Newborns/Billing into standalone page files | Maintainability | Low |
| Password upgrade to bcrypt       | Security   | Low     |

### 13.2 Medium-Term (3–6 Months)

| Enhancement                          | Impact        | Effort  |
|--------------------------------------|---------------|---------|
| Modularize backend into route files  | Maintainability| Medium |
| Add real-time bed board (WebSocket)  | UX            | Medium  |
| PDF report generation (replacing Crystal Reports) | Feature | Medium |
| PhilHealth integration module        | Compliance    | High    |
| Responsive mobile-first UI overhaul  | Accessibility | Medium  |
| Automated testing (Jest + Cypress)   | Reliability   | Medium  |

### 13.3 Long-Term (6–12 Months)

| Enhancement                                | Impact         | Effort |
|--------------------------------------------|----------------|--------|
| Migrate to TypeScript (frontend + backend) | Maintainability| High   |
| EHR (Electronic Health Records) compliance | Compliance     | High   |
| Multi-hospital / multi-tenant support      | Scalability    | High   |
| Analytics dashboard with charts            | Business Intel | Medium |
| Integration with lab equipment APIs        | Automation     | High   |
| Mobile companion app (React Native)        | Accessibility  | High   |
| Data Privacy Act / HIPAA audit compliance  | Legal          | High   |

---

> [!NOTE]
> This document reflects the system as of **v1.0 (2026-03-16)**. It should be updated as the architecture evolves. All database table definitions are sourced directly from the production [hospitaldb.sql](file:///d:/hospital_records/hospitaldb.sql) schema dump.

---

*End of Document — TDD-HRMS-2026-001*
