# Software Requirements Specification (SRS)
# Hospital Records Management System (HRMS)

| Field              | Value                                          |
|--------------------|------------------------------------------------|
| **Document ID**    | SRS-HRMS-2026-001                              |
| **Version**        | 1.0                                            |
| **Date**           | 2026-03-16                                     |
| **Status**         | Approved                                       |
| **Prepared By**    | Product & Engineering Team                     |
| **Classification** | Internal — Confidential                        |

---

## Revision History

| Version | Date       | Author            | Description                |
|---------|------------|-------------------|----------------------------|
| 0.1     | 2026-02-16 | Engineering Team  | Initial draft              |
| 0.9     | 2026-03-06 | Engineering Team  | Production readiness review|
| 1.0     | 2026-03-16 | Engineering Team  | Final release              |

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Objectives](#3-objectives)
4. [Stakeholders](#4-stakeholders)
5. [User Personas](#5-user-personas)
6. [Functional Requirements](#6-functional-requirements)
7. [Non-Functional Requirements](#7-non-functional-requirements)
8. [System Features](#8-system-features)
9. [User Stories](#9-user-stories)
10. [Acceptance Criteria](#10-acceptance-criteria)
11. [Assumptions](#11-assumptions)
12. [Constraints](#12-constraints)
13. [Success Metrics](#13-success-metrics)

---

## 1. Project Overview

### 1.1 Product Name

**Hospital Records Management System (HRMS)**

### 1.2 Product Description

HRMS is a full-stack web application that digitizes and manages the complete operational, clinical, and financial workflow of a hospital. It serves as the central system of record for patient demographics, admissions, room/bed allocation, medical interventions (vitals, medications, IVF, lab orders), physician management, newborn delivery records, billing, and discharge summaries.

The system was modernized from a legacy VB.NET Windows Forms desktop application into a browser-accessible React + Node.js web platform, preserving full backward compatibility with the existing `hospitaldb` MySQL database and all historical data.

### 1.3 Product Scope

| In Scope | Out of Scope |
|----------|-------------|
| Patient registration & demographics | Pharmacy inventory management |
| Admission, transfer, discharge (ATD) workflow | Medical imaging (PACS) |
| Room and bed real-time availability | Appointment scheduling calendaring |
| Vitals monitoring (BP, PR, RR) logging | Telemedicine / virtual visits |
| Medication and PRN drug tracking | Insurance claim submission (e-claims) |
| IVF (IV fluid) administration records | Payroll and HR management |
| Nurse notes and clinical observations | Supply chain / procurement |
| Physician directory & specialization | External lab system integration |
| Newborn delivery registry | Radiology requests |
| Billing (itemized charges & totals) | Third-party payment gateway |
| Discharge summaries with ICD codes | |
| Role-based access control | |
| Audit trail logging | |
| Admitted/discharged patient reporting | |

### 1.4 Intended Audience

This SRS is intended for:

- **Development engineers** — to understand what to build and how
- **QA engineers** — to derive test cases from requirements
- **Project managers** — to track feature completeness
- **Hospital administrators** — to validate the system meets operational needs
- **Compliance officers** — to review data handling practices

### 1.5 Definitions & Acronyms

| Term / Acronym | Definition |
|----------------|-----------|
| **CASENUM**    | Unique patient case number (primary identifier) |
| **ATD**        | Admission, Transfer, Discharge — core hospital workflow |
| **BP / PR / RR** | Blood Pressure / Pulse Rate / Respiratory Rate |
| **IVF**        | Intravenous Fluid |
| **PRN**        | *Pro re nata* — medication given as needed |
| **ICD Code**   | International Classification of Diseases code |
| **PhilHealth** | Philippine Health Insurance Corporation |
| **PHIC**       | PhilHealth Insurance Card number |
| **MDI**        | Multiple Document Interface |
| **OB-GYNE**    | Obstetrics and Gynecology |
| **RBAC**       | Role-Based Access Control |
| **SPA**        | Single Page Application |

---

## 2. Problem Statement

### 2.1 Background

The hospital previously operated on a **VB.NET Windows Forms desktop application** built on .NET Framework 4.7.2, connecting directly to a MySQL server via `MySql.Data`. Report generation depended on SAP Crystal Reports 13. This legacy system presented the following critical problems:

### 2.2 Core Problems

| # | Problem | Impact | Severity |
|---|---------|--------|----------|
| P1 | **Platform Lock-in** — Application runs only on Windows machines with .NET Framework installed | Staff can only access records from specific workstations; no mobile/tablet access | 🔴 High |
| P2 | **No Remote Access** — Desktop-only architecture requires physical presence | Physicians cannot review patient records from home or during rounds on mobile devices | 🔴 High |
| P3 | **Scalability Bottleneck** — Monolithic client-server with direct DB connections | Each workstation opens a direct MySQL connection; >10 concurrent users degrade performance | 🟡 Medium |
| P4 | **Maintenance Burden** — VB.NET codebase with tightly coupled UI and data access logic | Any change requires recompiling and redeploying to every workstation | 🔴 High |
| P5 | **Report Dependency** — SAP Crystal Reports requires per-machine licensing | Report generation fails if Crystal Reports runtime is missing or outdated | 🟡 Medium |
| P6 | **No Audit Trail** — Legacy system lacks activity logging | No accountability for who performed critical actions (admits, discharges, data changes) | 🔴 High |
| P7 | **Dated User Interface** — WinForms UI is visually outdated | Staff resistance to adoption; increased training time for new employees | 🟡 Medium |

### 2.3 Opportunity

By migrating to a modern web-based architecture, the hospital can achieve universal browser access, eliminate per-machine software installation, enable mobile-friendly clinical workflows, and establish a foundation for future interoperability with national health systems (PhilHealth e-claims, EHR standards).

---

## 3. Objectives

### 3.1 Primary Objectives

| ID    | Objective | Measurable Target |
|-------|-----------|-------------------|
| OBJ-1 | **Universal Access** — Enable browser-based access from any device | 100% of features accessible via Chrome/Edge/Firefox on desktop, tablet, and mobile |
| OBJ-2 | **Feature Parity** — Replicate all legacy desktop functionality | All 7 core modules (Patients, Admissions, Rooms, Medical Records, Billing, Discharge, Newborn) operational |
| OBJ-3 | **Data Continuity** — Preserve all existing database records and schema | Zero data loss during migration; backward-compatible with `hospitaldb` |
| OBJ-4 | **Modern UX** — Deliver a premium, intuitive interface | User satisfaction score ≥ 4.0/5.0 in post-launch survey |
| OBJ-5 | **Audit Compliance** — Track all critical user actions | 100% of admissions, discharges, and patient registrations logged |

### 3.2 Secondary Objectives

| ID    | Objective | Measurable Target |
|-------|-----------|-------------------|
| OBJ-6 | **Reduced Training Time** — Intuitive UI reduces onboarding | New staff proficient within 2 hours (vs. 8 hours for legacy) |
| OBJ-7 | **Operational Efficiency** — Faster data entry and retrieval | Average task completion time reduced by 40% |
| OBJ-8 | **Report Accessibility** — CSV export without Crystal Reports | Reports generated in <3 seconds, downloadable as CSV |

---

## 4. Stakeholders

### 4.1 Stakeholder Register

| Stakeholder | Role | Interest | Influence | Engagement Level |
|-------------|------|----------|-----------|-----------------|
| **Hospital Director** | Executive Sponsor | Budget approval, strategic alignment | 🔴 High | Monitor |
| **Hospital Administrator** | Primary User / Product Owner | System configuration, user management, reporting | 🔴 High | Collaborate |
| **Chief Medical Officer** | Medical Authority | Clinical workflow accuracy, medical record integrity | 🔴 High | Consult |
| **ER Department Head** | Department Lead | Emergency admission speed, bed availability | 🟡 Medium | Collaborate |
| **Nursing Station Supervisors** | Department Leads | Vitals logging, medication tracking, nurse notes | 🟡 Medium | Collaborate |
| **Billing Department** | Operational User | Billing accuracy, revenue tracking, report export | 🟡 Medium | Collaborate |
| **IT Department** | Technical Owner | Deployment, maintenance, security, backups | 🔴 High | Collaborate |
| **Physicians** | Clinical Users | Patient history access, medical record review | 🟡 Medium | Inform |
| **Patients** | Indirect Beneficiaries | Accurate records, timely care, correct billing | 🔴 High | Inform |
| **PhilHealth (Government)** | Regulatory Body | Insurance data compliance, PHIC integration | 🟡 Medium | Monitor |

### 4.2 RACI Matrix (Key Decisions)

| Decision | Hospital Dir. | Admin | CMO | IT Dept | Dev Team |
|----------|:---:|:---:|:---:|:---:|:---:|
| Feature Prioritization | A | R | C | I | C |
| Database Schema Changes | I | C | C | C | R |
| Security Policy | A | I | I | R | C |
| Go-Live Approval | A | R | C | R | I |
| User Training | I | R | I | C | C |

*R = Responsible, A = Accountable, C = Consulted, I = Informed*

---

## 5. User Personas

### 5.1 Persona: Administrator Admin ("Dr. Reyes")

| Attribute | Detail |
|-----------|--------|
| **Role** | Hospital Administrator |
| **Age** | 45 |
| **Tech Proficiency** | Moderate |
| **Goals** | Manage all system users, configure rooms and stations, generate operational reports, oversee billing summaries |
| **Frustrations** | Legacy system required IT support for basic config changes; reports required Crystal Reports installation |
| **Access Level** | Full system access — all modules, user CRUD, diagnosis management |
| **Devices** | Office desktop (primary), personal laptop (occasional) |
| **Key Workflows** | User management → Room configuration → Reporting → Billing oversight |

### 5.2 Persona: ER Nurse ("Nurse Santos")

| Attribute | Detail |
|-----------|--------|
| **Role** | Emergency Room Staff |
| **Age** | 32 |
| **Tech Proficiency** | High |
| **Goals** | Rapidly register walk-in patients, admit to available beds, assign attending physician |
| **Frustrations** | Needs real-time bed availability without calling nursing stations; legacy system was slow during peak hours |
| **Access Level** | Patient registration, admission, bed/room viewing |
| **Devices** | Station desktop, nursing tablet |
| **Key Workflows** | Patient lookup → Register if new → Check bed availability → Admit → Assign doctor |

### 5.3 Persona: Station Nurse ("Nurse Garcia")

| Attribute | Detail |
|-----------|--------|
| **Role** | Nursing Station Staff (Station 1 or 2) |
| **Age** | 28 |
| **Tech Proficiency** | Moderate |
| **Goals** | Log patient vitals (BP/PR/RR), record medications administered, write nurse notes, manage IVF records |
| **Frustrations** | Paper forms are lost or illegible; wants immediate digital entry during rounds |
| **Access Level** | Station-specific admitted patients, medical records, vitals, nurse notes, medication tracking |
| **Devices** | Hallway station desktop, mobile phone (read-only access desired) |
| **Key Workflows** | View station patients → Log vitals → Record medication → Write nurse notes |

### 5.4 Persona: Billing Clerk ("Maria")

| Attribute | Detail |
|-----------|--------|
| **Role** | Billing Department Staff |
| **Age** | 35 |
| **Tech Proficiency** | Moderate |
| **Goals** | Generate accurate bills for discharged patients, track total revenue, export billing data for accounting |
| **Frustrations** | Manual calculation errors in the legacy system; no easy way to export data |
| **Access Level** | Billing module, patient lookup (read-only), discharge summaries (read-only) |
| **Devices** | Office desktop |
| **Key Workflows** | Select patient → Review days admitted → Enter itemized charges → Auto-calculate total → Export CSV |

### 5.5 Persona: Physician ("Dr. Castillon")

| Attribute | Detail |
|-----------|--------|
| **Role** | Attending Physician (Internal Medicine) |
| **Age** | 50 |
| **Tech Proficiency** | Low to Moderate |
| **Goals** | Review patient admission history, see current medications, write medical orders |
| **Frustrations** | Cannot access patient data outside the hospital; wants a simple read-only view |
| **Access Level** | Patient search, admission history, medical records (read-only) |
| **Devices** | Personal laptop, smartphone |
| **Key Workflows** | Search patient → View admission history → Review vitals/medications |

---

## 6. Functional Requirements

### 6.1 Authentication & Authorization

| FR-ID   | Requirement | Priority | Status |
|---------|-------------|----------|--------|
| FR-1.1  | The system SHALL allow users to log in with a username and password | P0 | ✅ Implemented |
| FR-1.2  | The system SHALL hash passwords using a one-way hash function before storage | P0 | ✅ Implemented (SHA-1) |
| FR-1.3  | The system SHALL return user role information (type) upon successful login | P0 | ✅ Implemented |
| FR-1.4  | The system SHALL reject invalid credentials with a descriptive error message | P0 | ✅ Implemented |
| FR-1.5  | The system SHALL support at minimum 4 user roles: Administrator, ER, Station 1, Station 2 | P0 | ✅ Implemented |
| FR-1.6  | The system SHOULD enforce role-based access restrictions on the frontend navigation | P1 | 🔶 Partial |
| FR-1.7  | The system SHOULD enforce role-based access restrictions via backend middleware | P1 | ❌ Planned |

### 6.2 Patient Management

| FR-ID   | Requirement | Priority | Status |
|---------|-------------|----------|--------|
| FR-2.1  | The system SHALL allow registration of new patients with demographics (name, gender, DOB, address, civil status) | P0 | ✅ Implemented |
| FR-2.2  | The system SHALL auto-generate a unique CASENUM for each patient | P0 | ✅ Implemented |
| FR-2.3  | The system SHALL capture insurance information (PhilHealth status, PHIC number) | P0 | ✅ Implemented |
| FR-2.4  | The system SHALL capture family contact information (father, mother, spouse) | P1 | ✅ Implemented |
| FR-2.5  | The system SHALL capture employer information | P2 | ✅ Implemented |
| FR-2.6  | The system SHALL allow editing of patient demographic data | P0 | ✅ Implemented |
| FR-2.7  | The system SHALL display all patients sorted by CASENUM descending | P0 | ✅ Implemented |
| FR-2.8  | The system SHALL show admission/diagnosis history for a given patient | P1 | ✅ Implemented |
| FR-2.9  | The system SHALL track the `ADMITTED` flag (0 or 1) for each patient | P0 | ✅ Implemented |

### 6.3 Admission & ER

| FR-ID   | Requirement | Priority | Status |
|---------|-------------|----------|--------|
| FR-3.1  | The system SHALL allow admitting a patient by selecting CASENUM, Room, Bed, and Doctor | P0 | ✅ Implemented |
| FR-3.2  | Upon admission, the system SHALL automatically mark the assigned bed as `NotAvailable` | P0 | ✅ Implemented |
| FR-3.3  | Upon admission, the system SHALL set the patient's `ADMITTED` flag to 1 | P0 | ✅ Implemented |
| FR-3.4  | The system SHALL record the admission date/time automatically | P0 | ✅ Implemented |
| FR-3.5  | Admission operations SHALL be transactional (all-or-nothing) | P0 | ✅ Implemented |
| FR-3.6  | The system SHALL display all admissions with patient name, room, bed, and doctor details | P0 | ✅ Implemented |
| FR-3.7  | The system SHALL log admission events to the audit trail | P0 | ✅ Implemented |

### 6.4 Room & Bed Management

| FR-ID   | Requirement | Priority | Status |
|---------|-------------|----------|--------|
| FR-4.1  | The system SHALL allow creation of rooms with name, bed count, station, type (Ward/Private), and daily rate | P0 | ✅ Implemented |
| FR-4.2  | When a room is created, the system SHALL auto-generate the corresponding number of bed records | P0 | ✅ Implemented |
| FR-4.3  | The system SHALL display real-time bed availability status (Available/NotAvailable) | P0 | ✅ Implemented |
| FR-4.4  | The system SHALL allow editing room details | P1 | ✅ Implemented |
| FR-4.5  | The system SHALL allow deletion of rooms, cascading deletion to all associated beds | P1 | ✅ Implemented |
| FR-4.6  | The system SHALL list beds with their associated room name, type, and station | P0 | ✅ Implemented |

### 6.5 Physician Management

| FR-ID   | Requirement | Priority | Status |
|---------|-------------|----------|--------|
| FR-5.1  | The system SHALL maintain a physician directory with name, specialization, and contact number | P0 | ✅ Implemented |
| FR-5.2  | The system SHALL allow CRUD operations on physician records | P0 | ✅ Implemented |
| FR-5.3  | Physicians SHALL be selectable during patient admission | P0 | ✅ Implemented |

### 6.6 Billing

| FR-ID   | Requirement | Priority | Status |
|---------|-------------|----------|--------|
| FR-6.1  | The system SHALL allow creation of billing records linked to a patient CASENUM | P0 | ✅ Implemented |
| FR-6.2  | The system SHALL capture itemized charges: medicine, lab, professional fee, and other fees | P0 | ✅ Implemented |
| FR-6.3  | The system SHALL auto-calculate TOTAL = (Days × ₱500 room rate) + all itemized fees | P0 | ✅ Implemented |
| FR-6.4  | The system SHALL display total revenue across all billing records | P1 | ✅ Implemented |
| FR-6.5  | The system SHALL export billing records to CSV format | P1 | ✅ Implemented |

### 6.7 Discharge

| FR-ID   | Requirement | Priority | Status |
|---------|-------------|----------|--------|
| FR-7.1  | The system SHALL allow creation of discharge summaries with final diagnosis, ICD code, disposition, and result | P0 | ✅ Implemented |
| FR-7.2  | Upon discharge, the system SHALL set the patient's `ADMITTED` flag to 0 | P0 | ✅ Implemented |
| FR-7.3  | Upon discharge, the system SHALL release the assigned bed (set status to `Available`) | P0 | ✅ Implemented |
| FR-7.4  | Discharge operations SHALL be transactional (all-or-nothing) | P0 | ✅ Implemented |
| FR-7.5  | The system SHALL log discharge events to the audit trail | P0 | ✅ Implemented |

### 6.8 Newborn Registry

| FR-ID   | Requirement | Priority | Status |
|---------|-------------|----------|--------|
| FR-8.1  | The system SHALL allow recording newborn deliveries with child name, sex, date/time of birth, type of birth, weight, and attending physician | P0 | ✅ Implemented |
| FR-8.2  | The system SHALL link newborn records to the mother's CASENUM | P0 | ✅ Implemented |
| FR-8.3  | The system SHALL display newborn records with attending physician name | P1 | ✅ Implemented |

### 6.9 Diagnosis Catalog

| FR-ID   | Requirement | Priority | Status |
|---------|-------------|----------|--------|
| FR-9.1  | The system SHALL maintain a master list of diagnoses with name and description | P1 | ✅ Implemented |
| FR-9.2  | The system SHALL allow CRUD operations on diagnosis entries | P1 | ✅ Implemented |

### 6.10 User Management

| FR-ID    | Requirement | Priority | Status |
|----------|-------------|----------|--------|
| FR-10.1  | The system SHALL allow Administrators to create, read, update, and delete user accounts | P0 | ✅ Implemented |
| FR-10.2  | The system SHALL assign a role type to each user | P0 | ✅ Implemented |
| FR-10.3  | The system SHALL not expose password hashes in user listing API responses | P0 | ✅ Implemented |

### 6.11 Reporting

| FR-ID    | Requirement | Priority | Status |
|----------|-------------|----------|--------|
| FR-11.1  | The system SHALL generate a report of all currently admitted patients with their room and doctor | P0 | ✅ Implemented |
| FR-11.2  | The system SHALL generate a report of all discharged patients with final diagnosis and disposition | P0 | ✅ Implemented |

### 6.12 Audit Trail

| FR-ID    | Requirement | Priority | Status |
|----------|-------------|----------|--------|
| FR-12.1  | The system SHALL automatically log patient registration, admission, and discharge events | P0 | ✅ Implemented |
| FR-12.2  | Each audit entry SHALL include the username and action description | P0 | ✅ Implemented |
| FR-12.3  | Each audit entry SHALL be timestamped automatically by the database | P0 | ✅ Implemented |
| FR-12.4  | The system SHALL display the 100 most recent audit entries | P0 | ✅ Implemented |

---

## 7. Non-Functional Requirements

### 7.1 Performance

| NFR-ID  | Requirement | Target |
|---------|-------------|--------|
| NFR-1.1 | Page load time for any view SHALL be under 2 seconds on a standard broadband connection | < 2s |
| NFR-1.2 | API response time for CRUD operations SHALL be under 500ms | < 500ms |
| NFR-1.3 | The system SHALL support at least 50 concurrent users without degradation | 50 users |
| NFR-1.4 | CSV export SHALL complete within 5 seconds for up to 10,000 records | < 5s |
| NFR-1.5 | Database connection pool SHALL maintain up to 10 persistent connections | 10 conns |

### 7.2 Reliability & Availability

| NFR-ID  | Requirement | Target |
|---------|-------------|--------|
| NFR-2.1 | The system SHALL target 99.5% uptime during hospital operating hours (6 AM – 10 PM) | 99.5% |
| NFR-2.2 | All multi-table write operations SHALL use database transactions with rollback on failure | 100% |
| NFR-2.3 | The system SHALL gracefully handle MySQL connection drops and auto-reconnect via pool | Auto-reconnect |
| NFR-2.4 | Database backups SHALL be performed daily | Daily |

### 7.3 Security

| NFR-ID  | Requirement | Target |
|---------|-------------|--------|
| NFR-3.1 | All database queries SHALL use parameterized statements to prevent SQL injection | 100% |
| NFR-3.2 | Passwords SHALL be hashed before storage (currently SHA-1; upgrade to bcrypt planned) | Enforced |
| NFR-3.3 | The system SHOULD enforce HTTPS in production environments | Planned |
| NFR-3.4 | CORS policy SHOULD be restricted to known frontend origins in production | Planned |
| NFR-3.5 | The system SHOULD implement rate limiting on authentication endpoints | Planned |

### 7.4 Usability

| NFR-ID  | Requirement | Target |
|---------|-------------|--------|
| NFR-4.1 | The UI SHALL provide visual feedback (loading spinners) during async operations | All views |
| NFR-4.2 | Success/error messages SHALL be clearly distinguishable (color-coded banners) | ✅/❌ system |
| NFR-4.3 | Forms SHALL validate required fields before submission | Client-side |
| NFR-4.4 | The system SHALL use a modern, premium visual design with gradients and micro-animations | Implemented |
| NFR-4.5 | Navigation SHALL be accessible via a persistent sidebar with labeled icons | Implemented |

### 7.5 Maintainability

| NFR-ID  | Requirement | Target |
|---------|-------------|--------|
| NFR-5.1 | Frontend SHALL use component-based architecture (React) for modularity | Enforced |
| NFR-5.2 | Backend SHALL separate database configuration from business logic | [db.js](file:///d:/hospital_records/modern_app/backend/db.js) separated |
| NFR-5.3 | Environment-specific configuration SHALL be managed via [.env](file:///d:/hospital_records/modern_app/backend/.env) files | Implemented |
| NFR-5.4 | The codebase SHOULD include inline comments for complex business logic | Partial |

### 7.6 Compatibility

| NFR-ID  | Requirement | Target |
|---------|-------------|--------|
| NFR-6.1 | The frontend SHALL work on Chrome 90+, Firefox 90+, Edge 90+, Safari 15+ | Tested |
| NFR-6.2 | The frontend SHALL be responsive for screen widths ≥ 768px | Implemented |
| NFR-6.3 | The database schema SHALL maintain backward compatibility with the legacy VB.NET application | Guaranteed |

---

## 8. System Features

### 8.1 Feature Matrix by User Role

| Feature | Administrator | ER Staff | Station 1 | Station 2 |
|---------|:---:|:---:|:---:|:---:|
| Login / Logout | ✅ | ✅ | ✅ | ✅ |
| Dashboard | ✅ | ✅ | ✅ | ✅ |
| Patient Registration | ✅ | ✅ | ❌ | ❌ |
| Patient Edit | ✅ | ✅ | ❌ | ❌ |
| Admit Patient | ✅ | ✅ | ❌ | ❌ |
| View Admissions | ✅ | ✅ | ✅ | ✅ |
| Room/Bed CRUD | ✅ | ❌ | ❌ | ❌ |
| View Bed Availability | ✅ | ✅ | ✅ | ✅ |
| Physician CRUD | ✅ | ❌ | ❌ | ❌ |
| Diagnosis CRUD | ✅ | ❌ | ❌ | ❌ |
| Discharge Patient | ✅ | ❌ | ✅ | ✅ |
| Billing Entry/Export | ✅ | ❌ | ❌ | ❌ |
| Newborn Records | ✅ | ❌ | ✅ | ✅ |
| Reports | ✅ | ✅ | ✅ | ✅ |
| User Management | ✅ | ❌ | ❌ | ❌ |
| Audit Logs | ✅ | ❌ | ❌ | ❌ |
| Station Management | ✅ | ❌ | ❌ | ❌ |

### 8.2 Feature Dependency Map

```mermaid
graph TD
    A["FR-1: Authentication"] --> B["FR-2: Patient Management"]
    B --> C["FR-3: Admissions"]
    C --> D["FR-4: Room/Bed Management"]
    C --> E["FR-5: Physician Selection"]
    C --> F["FR-7: Discharge"]
    F --> G["FR-6: Billing"]
    B --> H["FR-8: Newborn Registry"]
    E --> H
    C --> I["FR-11: Reports"]
    F --> I
    A --> J["FR-10: User Management"]
    C --> K["FR-12: Audit Trail"]
    F --> K
    B --> K
```

---

## 9. User Stories

### 9.1 Authentication

| US-ID  | As a... | I want to... | So that... | Priority |
|--------|---------|-------------|-----------|----------|
| US-001 | User | log in with my username and password | I can access the system securely | P0 |
| US-002 | User | see my role displayed after login | I know what features are available to me | P1 |
| US-003 | User | log out of the system | my session is terminated and data is protected | P0 |

### 9.2 Patient Management

| US-ID  | As a... | I want to... | So that... | Priority |
|--------|---------|-------------|-----------|----------|
| US-004 | ER Nurse | register a new walk-in patient quickly | they can be admitted without delay | P0 |
| US-005 | ER Nurse | search for existing patients | I don't create duplicate records | P0 |
| US-006 | Administrator | edit patient demographic information | records stay accurate over time | P0 |
| US-007 | Physician | view a patient's admission history | I understand their medical background | P1 |

### 9.3 Admissions

| US-ID  | As a... | I want to... | So that... | Priority |
|--------|---------|-------------|-----------|----------|
| US-008 | ER Nurse | admit a patient to a specific room and bed | they receive appropriate care in the right ward | P0 |
| US-009 | ER Nurse | see which beds are currently available | I can assign patients efficiently | P0 |
| US-010 | ER Nurse | assign an attending physician during admission | the doctor is notified and recorded | P0 |
| US-011 | ER Nurse | have the admission recorded automatically with the current timestamp | the record is accurate without manual entry | P0 |

### 9.4 Room & Bed Management

| US-ID  | As a... | I want to... | So that... | Priority |
|--------|---------|-------------|-----------|----------|
| US-012 | Administrator | add new rooms with a specified number of beds | the hospital can expand capacity | P0 |
| US-013 | Administrator | see real-time bed occupancy across all wards | I can plan resource allocation | P0 |
| US-014 | Administrator | delete a room and its beds | decommissioned rooms are removed from the system | P1 |

### 9.5 Billing

| US-ID  | As a... | I want to... | So that... | Priority |
|--------|---------|-------------|-----------|----------|
| US-015 | Billing Clerk | create a billing entry with itemized charges | the patient receives an accurate bill | P0 |
| US-016 | Billing Clerk | have the total auto-calculated | I avoid manual calculation errors | P0 |
| US-017 | Billing Clerk | export all billing data to CSV | I can share it with accounting software | P1 |
| US-018 | Administrator | see total revenue across all bills | I can monitor hospital financial health | P1 |

### 9.6 Discharge

| US-ID  | As a... | I want to... | So that... | Priority |
|--------|---------|-------------|-----------|----------|
| US-019 | Station Nurse | discharge a patient with a final diagnosis | the medical record is complete | P0 |
| US-020 | Station Nurse | have the bed automatically freed upon discharge | the bed becomes available for new patients | P0 |
| US-021 | Administrator | see all discharged patients with ICD codes | I can generate compliance reports | P1 |

### 9.7 Newborn Registry

| US-ID  | As a... | I want to... | So that... | Priority |
|--------|---------|-------------|-----------|----------|
| US-022 | Station Nurse (OB) | record a newborn delivery | the birth is officially registered in the hospital system | P0 |
| US-023 | Station Nurse (OB) | link the newborn to the mother's case number | the family relationship is tracked | P1 |

### 9.8 Administration

| US-ID  | As a... | I want to... | So that... | Priority |
|--------|---------|-------------|-----------|----------|
| US-024 | Administrator | create and manage user accounts with roles | only authorized staff access the system | P0 |
| US-025 | Administrator | view the audit log of system activities | I can investigate incidents and ensure accountability | P0 |
| US-026 | Administrator | manage the diagnosis master list | physicians have standardized options when recording diagnoses | P1 |

---

## 10. Acceptance Criteria

### 10.1 AC for US-008: Admit a Patient

```gherkin
Feature: Patient Admission

  Scenario: Successfully admit a patient
    Given a registered patient with CASENUM "1010120" exists
    And room "SURGICAL WARD" has bed #3 with status "Available"
    And Dr. Castillon (DOCID 102109) is in the physician directory
    When the ER nurse submits the admission form with:
      | CASENUM | ROOMID  | BEDID | DOCID  | DIAGNOSIS |
      | 1010120 | 1001244 | 49    | 102109 | Post-OP   |
    Then the system creates an admission record with ADMITTINGSTATUS = 1
    And bed #3 in SURGICAL WARD is marked "NotAvailable"
    And patient CASENUM 1010120 has ADMITTED = 1
    And an audit log entry is created: "Admitted patient case #1010120"
    And a success message is displayed to the user

  Scenario: Admission fails mid-transaction
    Given a registered patient with CASENUM "1010120" exists
    And the database encounters an error during bed status update
    When the ER nurse submits the admission form
    Then the entire transaction is rolled back
    And no admission record is created
    And the bed status remains unchanged
    And an error message is displayed to the user
```

### 10.2 AC for US-015: Create Billing Entry

```gherkin
Feature: Billing Entry

  Scenario: Auto-calculate total
    Given the billing form is open
    When the clerk enters:
      | NUMDAYS | MEDICINERF | LAB  | PROFESSIONALFEE | OTHERFEE |
      | 3       | 2500.00    | 800  | 5000.00         | 300.00   |
    Then the TOTAL field auto-calculates: (3 × 500) + 2500 + 800 + 5000 + 300 = ₱10,100.00
    And the TOTAL field is read-only and displays in green

  Scenario: Export billing to CSV
    Given there are 5 billing records in the system
    When the clerk clicks "Export to CSV"
    Then a CSV file is downloaded with filename "Billing_Report_YYYY-MM-DD.csv"
    And the CSV contains headers: Bill ID, Case No., Patient Name, Days, Medicine, Lab, Prof. Fee, Total
    And the CSV contains 5 data rows matching the displayed table
```

### 10.3 AC for US-020: Bed Release on Discharge

```gherkin
Feature: Discharge with Bed Release

  Scenario: Successfully discharge patient
    Given patient CASENUM "1010117" is admitted to bed #11 (BEDID 11)
    When the nurse submits a discharge summary with ADMITTINGID 33
    Then a discharge summary record is created
    And patient CASENUM "1010117" has ADMITTED = 0
    And bed #11 status is set to "Available"
    And an audit log entry is created: "Discharged patient case #1010117"
```

### 10.4 AC for US-012: Create Room with Auto-Generated Beds

```gherkin
Feature: Room Creation

  Scenario: Create room with 6 beds
    When the administrator creates a room with:
      | RNAME  | RBEDNUM | STATION | ROOMTYPE | RPRICE |
      | ICU-1  | 6       | 3       | Ward     | 800    |
    Then a new room record is created with ROOMID auto-assigned
    And 6 bed records are created with BEDNUM 1 through 6
    And all 6 beds have STATUS = "Available"
    And all 6 beds reference the new ROOMID
```

---

## 11. Assumptions

| ID   | Assumption | Risk if Invalid |
|------|-----------|----------------|
| A-01 | The existing `hospitaldb` MySQL database will remain the single source of truth | Schema mismatch would break the entire API layer |
| A-02 | MySQL Server 5.5+ is installed and accessible on the deployment host | Backend cannot start without database connectivity |
| A-03 | Users have access to modern web browsers (Chrome 90+, Firefox 90+, Edge 90+) | UI/UX may degrade on older browsers |
| A-04 | The hospital's local network provides reliable connectivity between client machines and the server | Page loads and API calls will fail on network outages |
| A-05 | Hospital staff have basic computer literacy sufficient to operate web forms | Training requirements may increase without this |
| A-06 | The legacy VB.NET application may continue to run in parallel during the transition period | Both systems may write to the same database; conflict resolution needed |
| A-07 | The daily room rate is fixed at ₱500 for billing calculations | Billing will be inaccurate if rates vary by room type in practice |
| A-08 | SHA-1 password hashing is acceptable during the transition period | Must be upgraded to bcrypt before production hardening |
| A-09 | A single Node.js process is sufficient for current hospital load (<50 concurrent users) | Performance degradation beyond this threshold |
| A-10 | All hospital departments will adopt the new system within the same timeline | Partial adoption creates data fragmentation |

---

## 12. Constraints

### 12.1 Technical Constraints

| ID   | Constraint | Impact |
|------|-----------|--------|
| C-01 | **Database schema is frozen** — The `hospitaldb` schema must be preserved exactly as-is to maintain backward compatibility with the legacy VB.NET application during the transition period | Cannot add foreign key constraints, rename columns, or normalize tables without breaking legacy compatibility |
| C-02 | **MySQL 5.5 compatibility** — Some deployments may run MySQL 5.5 which lacks JSON column types, CTEs, and window functions | Queries must use compatible SQL syntax only |
| C-03 | **No ORM** — The backend uses raw SQL queries via `mysql2` rather than an ORM (Sequelize, Prisma) | Higher development effort for complex queries; manual migration management |
| C-04 | **Single-file backend** — All 14 route groups reside in a single [index.js](file:///d:/hospital_records/modern_app/backend/index.js) file (459 lines) | Reduced maintainability as the API grows; refactoring needed at scale |

### 12.2 Business Constraints

| ID   | Constraint | Impact |
|------|-----------|--------|
| C-05 | **Rapid delivery timeline** — The modernization was completed in 1–2 days | Limited test coverage; some edge cases may not be handled |
| C-06 | **No dedicated QA team** — Testing is performed by the development team | Potential for undetected bugs in complex workflows |
| C-07 | **Budget limitations** — The project operates with minimal infrastructure budget | No paid monitoring, logging, or cloud services initially |
| C-08 | **Compliance uncertainty** — Philippine Data Privacy Act and PhilHealth requirements may impose additional constraints | Architecture may need adaptation for compliance |

### 12.3 Operational Constraints

| ID   | Constraint | Impact |
|------|-----------|--------|
| C-09 | **No dedicated DevOps** — Deployment and server maintenance handled by the development team | Slower incident response; manual deployment process |
| C-10 | **Single-server deployment** — No load balancer or failover in initial release | Single point of failure for the entire system |

---

## 13. Success Metrics

### 13.1 Key Performance Indicators (KPIs)

| Metric | Measurement Method | Baseline (Legacy) | Target (v1.0) | Stretch Goal |
|--------|-------------------|-------------------|---------------|-------------|
| **Feature Parity** | Checklist of legacy features replicated | 0% (new system) | 100% of 7 core modules | + new features (audit, CSV export) |
| **System Uptime** | Monitoring tool / manual tracking | N/A (desktop app) | 99.5% during operating hours | 99.9% |
| **Average Page Load** | Browser DevTools / Lighthouse | N/A | < 2 seconds | < 1 second |
| **API Response Time (p95)** | Server-side logging | N/A | < 500ms | < 200ms |
| **Concurrent Users** | Load testing | ~5 (desktop limit) | 50 users | 100 users |
| **Patient Registration Time** | Timed user testing | ~5 minutes (legacy) | < 2 minutes | < 1 minute |
| **Admission Workflow Time** | Timed user testing | ~8 minutes (legacy + phone calls for beds) | < 3 minutes | < 1.5 minutes |
| **Billing Error Rate** | Manual audit of billing records | ~5% (manual calculations) | < 1% (auto-calc) | 0% |
| **User Adoption Rate** | % of staff actively using the system weekly | 0% (pre-launch) | 80% within 1 month | 95% within 2 months |
| **Staff Satisfaction** | Post-launch survey (1–5 scale) | 2.5 (legacy frustration) | ≥ 4.0 | ≥ 4.5 |
| **Training Time** | Time to proficiency for new staff | ~8 hours | ≤ 2 hours | ≤ 1 hour |
| **Audit Coverage** | % of critical actions logged | 0% (no audit trail) | 100% (admit, discharge, register) | 100% of all write operations |

### 13.2 Success Criteria for Go-Live

| Criterion | Condition | Status |
|-----------|----------|--------|
| All P0 functional requirements are implemented and tested | FR-1.1 through FR-12.4 (P0 items) | ✅ Met |
| Zero data loss from legacy database migration | SELECT COUNT(*) matches on all tables | ✅ Met |
| System handles 50 concurrent users in load testing | Response times remain < 500ms under load | 🔶 Pending |
| Administrator, ER, and Station roles can complete end-to-end workflows | Walkthrough testing with real staff | 🔶 Pending |
| Database backups are automated and verified | Daily backup job configured and restored successfully | ❌ Not Started |
| All transactional operations roll back correctly on failure | Simulated failure testing for admissions and discharges | ✅ Met |

### 13.3 Post-Launch Review Schedule

| Review | Timing | Focus |
|--------|--------|-------|
| Week 1 Check-in | 7 days post-launch | Bug triage, critical issues, user feedback |
| Month 1 Review | 30 days post-launch | Adoption metrics, performance baseline, training gaps |
| Quarter 1 Review | 90 days post-launch | Feature requests, scalability assessment, security audit |

---

> [!NOTE]
> This SRS is a living document. It should be updated as requirements evolve, new modules are added, and stakeholder feedback is incorporated. All changes must be version-tracked in the Revision History table.

> [!IMPORTANT]
> Requirements marked as **P0** are launch-blocking. Requirements marked as **P1** are expected in the initial release but will not block go-live. Requirements marked as **P2** are deferred to a future release.

---

*End of Document — SRS-HRMS-2026-001 v1.0*
