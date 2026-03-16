# Comprehensive Test Cases Document
# Hospital Records Management System (HRMS)

| Field              | Value                              |
|--------------------|------------------------------------|
| **Document ID**    | QA-HRMS-2026-001                   |
| **Version**        | 1.0                                |
| **Date**           | 2026-03-16                         |
| **Prepared By**    | QA Engineering Team                |
| **Total Cases**    | 120+                               |
| **Modules Covered**| Auth, Patients, Admissions, Rooms/Beds, Physicians, Discharge, Billing, Newborn, Diagnosis, Users, Reports, Audit |

---

## Table of Contents

1. [Module 1: Authentication](#module-1-authentication)
2. [Module 2: Patient Management](#module-2-patient-management)
3. [Module 3: Admissions & ER](#module-3-admissions--er)
4. [Module 4: Room & Bed Management](#module-4-room--bed-management)
5. [Module 5: Physician Management](#module-5-physician-management)
6. [Module 6: Discharge](#module-6-discharge)
7. [Module 7: Billing](#module-7-billing)
8. [Module 8: Newborn Registry](#module-8-newborn-registry)
9. [Module 9: Diagnosis Catalog](#module-9-diagnosis-catalog)
10. [Module 10: User Management](#module-10-user-management)
11. [Module 11: Reports](#module-11-reports)
12. [Module 12: Audit Trail](#module-12-audit-trail)
13. [Cross-Module: Integration Test Cases](#cross-module-integration-test-cases)

---

## Module 1: Authentication

**Endpoint:** `POST /api/login`

### Functional Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| AUTH-F-001 | Valid login | Verify successful login with correct credentials | User "Admin" exists with password "admin123" and type "Administrator" | 1. Navigate to `/login` 2. Enter username "Admin" 3. Enter password "admin123" 4. Click "Login" | Response 200: `{ success: true, user: { user_id, name, user_name, type: "Administrator" } }`. User redirected to Dashboard. | | |
| AUTH-F-002 | Role returned on login | Verify user role is included in login response | ER user exists | 1. Login as ER user | Response includes `type: "ER"` in user object | | |
| AUTH-F-003 | Station user login | Verify Station 1 user can log in | Station 1 user exists | 1. Login with Station 1 credentials | Response includes `type: "Station 1"` | | |
| AUTH-F-004 | Password hashing | Verify passwords are compared using SHA-1 hash | User exists with SHA-1 hashed password in DB | 1. Login with plaintext password | Backend compares `SHA1(input)` against stored hash; login succeeds | | |
| AUTH-F-005 | Logout | Verify user can log out | User is logged in | 1. Click "Logout" button in header | User state is cleared. User redirected to `/login`. | | |

### Negative Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| AUTH-N-001 | Wrong password | Reject login with incorrect password | User "Admin" exists | 1. Enter username "Admin" 2. Enter wrong password "wrong123" 3. Submit | Response 401: `{ success: false, message: "Invalid username or password" }` | | |
| AUTH-N-002 | Non-existent user | Reject login for unknown username | Username "ghost" does not exist | 1. Enter username "ghost" 2. Enter any password 3. Submit | Response 401: `{ success: false, message: "Invalid username or password" }` | | |
| AUTH-N-003 | Empty username | Reject login with blank username | — | 1. Leave username blank 2. Enter any password 3. Submit | Frontend validation prevents submission OR API returns 401 | | |
| AUTH-N-004 | Empty password | Reject login with blank password | — | 1. Enter valid username 2. Leave password blank 3. Submit | Frontend validation prevents submission OR API returns 401 | | |
| AUTH-N-005 | Both fields empty | Reject login with all fields blank | — | 1. Leave both fields blank 2. Submit | Frontend validation prevents submission | | |
| AUTH-N-006 | SQL injection in username | Verify SQL injection is blocked | — | 1. Enter username `' OR '1'='1` 2. Enter any password 3. Submit | Login fails with 401. No SQL error exposed. Parameterized query prevents injection. | | |
| AUTH-N-007 | SQL injection in password | Verify SQL injection is blocked in password field | — | 1. Enter valid username 2. Enter password `' OR '1'='1` 3. Submit | Login fails with 401. | | |

### Edge Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| AUTH-E-001 | Case sensitivity | Verify username comparison is case-sensitive | User "Admin" exists | 1. Login with username "admin" (lowercase) | Behavior depends on MySQL collation; if case-insensitive collation, login may succeed | | |
| AUTH-E-002 | Whitespace in username | Verify leading/trailing spaces are handled | User "Admin" exists | 1. Enter " Admin " with spaces 2. Submit | Login fails (spaces are part of comparison) unless trimmed | | |
| AUTH-E-003 | Very long password | Test with 500+ character password | — | 1. Enter valid username 2. Enter 500-character string as password 3. Submit | Login fails gracefully with 401; no server crash | | |
| AUTH-E-004 | Special characters | Login with special characters in password | User with password containing `!@#$%^&*()` exists | 1. Login with special character password | Login succeeds if hash matches | | |
| AUTH-E-005 | Concurrent logins | Same user logs in from two browsers | User "Admin" exists | 1. Login from Browser A 2. Login from Browser B | Both sessions are maintained (no session management currently) | | |

---

## Module 2: Patient Management

**Endpoints:** `GET /api/patients`, `POST /api/patients`, `PUT /api/patients/:id`, `GET /api/patients/:id/history`

### Functional Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| PAT-F-001 | List all patients | Verify all patients are returned sorted by CASENUM DESC | Patients exist in DB | 1. Send `GET /api/patients` | Array of patient objects returned, sorted by CASENUM descending | | |
| PAT-F-002 | Register new patient | Verify new patient is created with all fields | User is logged in | 1. Open patient form 2. Fill FNAME="Maria", LNAME="Santos", GENDER="Female", DBIRTH="1990-05-15" 3. Submit | Response: `{ success: true, id: <new_casenum> }`. Patient appears in list. | | |
| PAT-F-003 | Register with PhilHealth | Verify PhilHealth flag and PHIC number are saved | — | 1. Register patient with PHILHEALTH=1, PHIC="12345" 2. Submit | Patient record has PHILHEALTH=1 and PHIC="12345" in DB | | |
| PAT-F-004 | Edit patient | Verify patient demographics can be updated | Patient CASENUM 1010115 exists | 1. Open edit form for patient 1010115 2. Change PADD to "New Address" 3. Submit `PUT /api/patients/1010115` | Response: `{ success: true }`. Address updated in DB. | | |
| PAT-F-005 | View admission history | Verify patient history returns diagnosis and discharge data | Patient with past admissions exists | 1. Send `GET /api/patients/1010117/history` | Array with ADMITTINGDIAGNOSIS, FINALDIAGNOSIS, DISCHARGEDDATE from JOINed tables | | |
| PAT-F-006 | Audit log on registration | Verify audit entry is created on patient registration | — | 1. Register new patient "John Doe" | `tblauditlog` has entry: "Registered new patient: John Doe" | | |

### Negative Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| PAT-N-001 | Missing required fields | Reject registration with missing FNAME | — | 1. Submit form with FNAME blank | Frontend validation prevents submission; if bypassed, DB error returned | | |
| PAT-N-002 | Invalid date format | Submit invalid DBIRTH | — | 1. Enter DBIRTH="not-a-date" 2. Submit | API returns 500 with error message; no corrupt data written | | |
| PAT-N-003 | Update non-existent patient | PUT request for non-existent CASENUM | — | 1. Send `PUT /api/patients/9999999` with body | Response 200 but 0 rows affected (no error—silent no-op) | | |
| PAT-N-004 | XSS in patient name | Verify HTML/script tags in name fields are handled | — | 1. Register patient with FNAME=`<script>alert('xss')</script>` | Data is stored as plain text; frontend should escape output | | |

### Boundary Conditions

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| PAT-B-001 | Max length FNAME | Verify FNAME handles 30 chars (column limit) | — | 1. Enter 30-character first name 2. Submit | Patient created successfully | | |
| PAT-B-002 | Exceed FNAME limit | Submit FNAME with 31+ characters | — | 1. Enter 35-character first name 2. Submit | DB truncates or returns error (MySQL strict mode dependent) | | |
| PAT-B-003 | PADD max length | Verify PADD handles 90 chars | — | 1. Enter 90-character address 2. Submit | Saved successfully | | |
| PAT-B-004 | Empty optional fields | Register with only required fields | — | 1. Fill only FNAME, LNAME 2. Leave all optional fields blank 3. Submit | Patient created; optional fields default to empty strings | | |

---

## Module 3: Admissions & ER

**Endpoints:** `GET /api/admitting`, `POST /api/admitting`

### Functional Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| ADM-F-001 | List admissions | Verify all admissions returned with JOINed details | Admissions exist | 1. Send `GET /api/admitting` | Array with patient name, room name, bed number, doctor name, sorted by DATEADMIT DESC | | |
| ADM-F-002 | Admit patient successfully | Verify end-to-end admission transaction | Patient exists, bed is Available | 1. Select patient CASENUM 2. Select room and available bed 3. Select doctor 4. Submit | Admission record created. Bed marked NotAvailable. Patient ADMITTED=1. Audit log entry created. | | |
| ADM-F-003 | Bed status update | Verify bed is marked NotAvailable after admission | Bed #49 STATUS=Available | 1. Admit patient to Bed #49 | `tblbed` row for BEDID=49 has STATUS="NotAvailable" | | |
| ADM-F-004 | Patient flag update | Verify ADMITTED flag set to 1 | Patient ADMITTED=0 | 1. Admit the patient | `tblpatient` row has ADMITTED=1 | | |
| ADM-F-005 | Auto timestamp | Verify DATEADMIT uses NOW() | — | 1. Admit patient at 10:30 AM | DATEADMIT in DB matches server time (±1 minute tolerance) | | |
| ADM-F-006 | Audit logging | Verify audit trail entry created | — | 1. Admit patient case #1010120 | `tblauditlog` entry: "Admitted patient case #1010120" | | |

### Negative Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| ADM-N-001 | Admit to occupied bed | Attempt to admit patient to NotAvailable bed | Bed #47 STATUS=NotAvailable | 1. Submit admission with BEDID=47 | Admission may succeed (no server-side validation currently) — **flag as bug** if bed already occupied | | |
| ADM-N-002 | Invalid CASENUM | Admit with non-existent patient | — | 1. Submit with CASENUM=9999999 | Transaction should fail with FK constraint violation or allow orphaned record (depending on FK setup) | | |
| ADM-N-003 | Missing DOCID | Submit admission without selecting doctor | — | 1. Leave DOCID blank 2. Submit | Frontend validation prevents submission; if bypassed, DB may accept 0 or NULL | | |
| ADM-N-004 | Transaction rollback | Verify rollback on mid-transaction failure | — | 1. Simulate DB error after INSERT into tbladmitting but before bed update | All changes rolled back. No admission record. Bed unchanged. Error returned to client. | | |
| ADM-N-005 | Admit already-admitted patient | Admit a patient who is already ADMITTED=1 | Patient already admitted | 1. Submit admission for already-admitted patient | System should prevent double admission — **flag if no guard exists** | | |

### Edge Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| ADM-E-001 | Concurrent admissions | Two users admit to the same bed simultaneously | Bed #50 Available, two sessions open | 1. User A and User B both select bed #50 2. Both submit within 1 second | Only one admission should succeed; the other should fail or the bed double-booked — **potential race condition** | | |
| ADM-E-002 | Admit to deleted room | Admit patient to a room that was recently deleted | Room deleted after page load | 1. Load admission form (room appears) 2. Another admin deletes the room 3. Submit admission | FK error for ROOMID; transaction rolls back; error shown | | |

---

## Module 4: Room & Bed Management

**Endpoints:** `GET /api/rooms`, `POST /api/rooms`, `PUT /api/rooms/:id`, `DELETE /api/rooms/:id`, `GET /api/beds`

### Functional Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| ROOM-F-001 | List rooms | Verify all rooms returned sorted by ROOMID | Rooms exist | 1. Send `GET /api/rooms` | Array of room objects ordered by ROOMID ASC | | |
| ROOM-F-002 | Create room | Create room with auto-generated beds | — | 1. Submit POST with RNAME="ICU-1", RBEDNUM=4, ROOMTYPE="Ward", RPRICE=800 | Room created. 4 bed records created with BEDNUM 1–4, all STATUS="Available" | | |
| ROOM-F-003 | Edit room | Update room details | Room exists | 1. Send PUT with updated RPRICE=900 | Room price updated in DB | | |
| ROOM-F-004 | Delete room | Delete room with cascade bed deletion | Room with 4 beds exists, all Available | 1. Send `DELETE /api/rooms/:id` | Room deleted. All 4 associated beds deleted. | | |
| ROOM-F-005 | List beds | Verify beds returned with room info | Beds exist | 1. Send `GET /api/beds` | Array with BEDID, BEDNUM, STATUS, RNAME, ROOMTYPE, STATION | | |

### Negative Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| ROOM-N-001 | Delete room with occupied bed | Attempt to delete room that has NotAvailable beds | Room has bed with patient admitted | 1. Send `DELETE /api/rooms/:id` | **Risk**: Cascading delete succeeds, orphaning admission record. Should be blocked. | | |
| ROOM-N-002 | Create room with 0 beds | Submit RBEDNUM=0 | — | 1. POST room with RBEDNUM=0 | Room created but no bed records generated. May cause issues in admission. | | |
| ROOM-N-003 | Negative bed count | Submit RBEDNUM=-5 | — | 1. POST room with RBEDNUM=-5 | Loop `1..(-5)` does not execute. Room created with 0 beds. | | |
| ROOM-N-004 | Duplicate room name | Create two rooms with same RNAME | — | 1. Create "ICU-1" 2. Create another "ICU-1" | Both created (no unique constraint on RNAME) — acceptable but may confuse users | | |

### Boundary Conditions

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| ROOM-B-001 | Max bed count | Create room with 100 beds | — | 1. POST RBEDNUM=100 | Room created with 100 bed records. Transaction completes within 5s. | | |
| ROOM-B-002 | Room name max length | Submit RNAME with 40 chars (column limit) | — | 1. Enter 40-character room name | Saved successfully | | |
| ROOM-B-003 | RPRICE=0 | Free room rate | — | 1. POST room with RPRICE=0 | Room created with ₱0 rate | | |
| ROOM-B-004 | Very large RPRICE | Submit RPRICE=999999.99 | — | 1. POST room with RPRICE=999999.99 | Saved within DOUBLE precision limits | | |

---

## Module 5: Physician Management

**Endpoints:** `GET/POST/PUT/DELETE /api/doctors`

### Functional Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| DOC-F-001 | List physicians | Verify doctors sorted by DOCNAME | Doctors exist | 1. Send `GET /api/doctors` | Array sorted alphabetically by DOCNAME | | |
| DOC-F-002 | Create physician | Add new doctor | — | 1. POST DOCNAME="Dr. Test", DOCFIELDS="Surgeon", CONTACTNUM="0912345" | `{ success: true, id: <DOCID> }` | | |
| DOC-F-003 | Update physician | Edit doctor info | Doctor exists | 1. PUT with updated CONTACTNUM | Contact number updated in DB | | |
| DOC-F-004 | Delete physician | Remove doctor record | Doctor not assigned to any admission | 1. Send `DELETE /api/doctors/:id` | Doctor deleted successfully | | |

### Negative Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| DOC-N-001 | Delete assigned doctor | Delete doctor with active admissions | Doctor DOCID=102109 referenced in tbladmitting | 1. DELETE /api/doctors/102109 | **Risk**: FK constraint violation IF enforced; otherwise orphaned references | | |
| DOC-N-002 | Empty DOCNAME | Create doctor with blank name | — | 1. POST DOCNAME="" | Should be rejected; empty doctor name is invalid | | |

---

## Module 6: Discharge

**Endpoint:** `GET /api/discharge`, `POST /api/discharge`

### Functional Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| DIS-F-001 | List discharge summaries | Verify JOINed data returned | Discharges exist | 1. Send `GET /api/discharge` | Array with patient name, room, bed, admit date, sorted by discharge date DESC | | |
| DIS-F-002 | Create discharge summary | Full discharge transaction | Patient admitted, bed occupied | 1. POST with CASENUM, ADMITTINGID, FINALDIAGNOSIS="Pneumonia", ICD_RUVCODE="J18" | Discharge created. Patient ADMITTED=0. Bed STATUS="Available". Audit log created. | | |
| DIS-F-003 | Bed released | Verify bed status toggle | Bed NotAvailable | 1. Discharge patient assigned to that bed | Bed STATUS changes to "Available" | | |
| DIS-F-004 | Patient flag cleared | Verify ADMITTED flag reset | Patient ADMITTED=1 | 1. Discharge the patient | Patient ADMITTED=0 | | |
| DIS-F-005 | Audit logging | Verify discharge audit entry | — | 1. Discharge case #1010117 | tblauditlog entry: "Discharged patient case #1010117" | | |

### Negative Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| DIS-N-001 | Discharge non-admitted patient | Discharge patient not currently admitted | Patient ADMITTED=0 | 1. POST discharge | Discharge summary created but patient was already ADMITTED=0 — **ideally should be prevented** | | |
| DIS-N-002 | Invalid ADMITTINGID | Discharge with non-existent ADMITTINGID | — | 1. POST with ADMITTINGID=99999 | No bed found to release. Discharge summary still created. Bed unchanged. | | |
| DIS-N-003 | Duplicate discharge | Discharge same admission twice | Discharge already exists for ADMITTINGID=33 | 1. POST another discharge for ADMITTINGID=33 | Second discharge created (no unique constraint) — **flag as potential data integrity issue** | | |
| DIS-N-004 | Transaction rollback | Simulate failure during bed release | — | 1. Trigger error after patient status update | All operations rolled back. No discharge. Patient remains ADMITTED=1. | | |

---

## Module 7: Billing

**Endpoints:** `GET /api/billing`, `POST /api/billing`

### Functional Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| BILL-F-001 | List billing records | Verify patient names JOINed | Bills exist | 1. Send `GET /api/billing` | Array with BILLINGID, CASENUM, FNAME, LNAME, NUMDAYS, financial fields | | |
| BILL-F-002 | Create billing entry | Submit itemized billing | Patient exists | 1. POST with CASENUM, NUMDAYS=3, MEDICINERF=2500, LAB=800, PROFESSIONALFEE=5000 | `{ success: true, id: <BILLINGID> }`. TOTAL computed correctly. | | |
| BILL-F-003 | Auto-calculate total | Verify frontend total calculation | — | 1. Enter NUMDAYS=3, MEDICINERF=2500, LAB=800, PROFESSIONALFEE=5000, OTHERFEE=300 | TOTAL = (3×500)+2500+800+5000+300 = ₱10,100.00 | | |
| BILL-F-004 | Total revenue display | Verify aggregate total shown | Multiple bills exist | 1. View billing page | Revenue total = sum of all TOTAL fields | | |
| BILL-F-005 | CSV export | Verify CSV download | 5 billing records exist | 1. Click "Export to CSV" | File downloaded: "Billing_Report_YYYY-MM-DD.csv" with 5 data rows + header | | |

### Negative Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| BILL-N-001 | Bill without patient | Submit billing with invalid CASENUM | CASENUM 9999 doesn't exist | 1. POST with CASENUM=9999 | Bill created but FNAME/LNAME will be NULL in listing | | |
| BILL-N-002 | Negative fee values | Enter negative MEDICINERF | — | 1. Set MEDICINERF=-500 | Frontend allows `min=0`; if bypassed, negative total computed | | |
| BILL-N-003 | Export empty data | CSV export with no records | No billing records | 1. Click export | Alert: "No billing data to export" | | |

### Boundary Conditions

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| BILL-B-001 | Zero days | Submit NUMDAYS=0 | — | 1. POST NUMDAYS=0, all fees=0 | TOTAL = ₱0.00 | | |
| BILL-B-002 | 365-day stay | Submit NUMDAYS=365 | — | 1. POST NUMDAYS=365, all other fees=0 | TOTAL = 365×500 = ₱182,500.00 | | |
| BILL-B-003 | Very large fees | All fees at maximum | — | 1. Each fee = 999999.99 | TOTAL computed without overflow (DOUBLE can handle) | | |
| BILL-B-004 | Decimal precision | Verify 2-decimal places | — | 1. MEDICINERF=100.555 | Stored and displayed as ₱100.56 (or as entered, depending on rounding) | | |

---

## Module 8: Newborn Registry

**Endpoints:** `GET /api/newborn`, `POST /api/newborn`

### Functional Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| NB-F-001 | List newborns | Verify doctor name JOINed | Records exist | 1. Send `GET /api/newborn` | Array with CNAME, CSEX, DBIRTH, DOCNAME, sorted by DBIRTH DESC | | |
| NB-F-002 | Create newborn record | Register new delivery | Doctors exist | 1. Fill CASENUM, CNAME="Baby Santos", CSEX="Female", DBIRTH, TYPOFBIRTH="Normal", WEIGHTBIRTH="3.2", DOCID 2. Submit | `{ success: true, id: <NEWBORNID> }` | | |
| NB-F-003 | Link to mother | Verify CASENUM links to mother's patient record | Mother patient exists | 1. Enter mother's CASENUM in newborn form 2. Submit | Newborn record has CASENUM pointing to mother's patient | | |

### Edge Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| NB-E-001 | Multiple births | Register twins for same mother | Mother exists | 1. Create first newborn with CASENUM=X 2. Create second newborn with same CASENUM=X | Both records created successfully with same CASENUM | | |
| NB-E-002 | Birth weight edge | Weight = 0.5 kg (premature) | — | 1. Enter WEIGHTBIRTH="0.5" | Saved successfully | | |

---

## Module 9: Diagnosis Catalog

**Endpoints:** `GET/POST/PUT /api/diagnosis`

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| DIAG-F-001 | List diagnoses | Retrieve master list | Entries exist | 1. Send `GET /api/diagnosis` | Array with DIAGNOSISID, DIAGNOSIS, DESCRIPTION | | |
| DIAG-F-002 | Create diagnosis | Add new entry | — | 1. POST DIAGNOSIS="Diabetes", DESCRIPTION="Type 2" | `{ success: true, id: <ID> }` | | |
| DIAG-F-003 | Update diagnosis | Edit existing entry | Entry exists | 1. PUT with updated DESCRIPTION | Description updated in DB | | |
| DIAG-N-001 | Duplicate diagnosis | Create two with same name | "Pneumonia" exists | 1. POST DIAGNOSIS="Pneumonia" again | Allowed (no unique constraint) — acceptable but note duplication risk | | |

---

## Module 10: User Management

**Endpoints:** `GET/POST/PUT/DELETE /api/users`

### Functional Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| USR-F-001 | List users | Verify password hash is NOT exposed | Users exist | 1. Send `GET /api/users` | Array with user_id, name, user_name, type — NO `pass` field | | |
| USR-F-002 | Create user | Add new user with role | — | 1. POST name="Nurse Joy", user_name="joy", pass="secret", type="Station 1" | User created. Password stored as SHA1 hash. | | |
| USR-F-003 | Update user | Edit user details | User exists | 1. PUT with updated name and type | Fields updated. Password re-hashed if changed. | | |
| USR-F-004 | Delete user | Remove user account | User exists, not currently logged in | 1. DELETE /api/users/:id | User deleted from DB | | |

### Negative Test Cases

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| USR-N-001 | Duplicate username | Create user with existing user_name | "Admin" exists | 1. POST user_name="Admin" | Should fail with duplicate error (if unique constraint exists) or create duplicate | | |
| USR-N-002 | Delete self | Admin deletes own account | Admin is logged in | 1. DELETE own user_id | Permitted by API — but user loses access immediately. **UI should warn.** | | |
| USR-N-003 | Invalid role type | Create user with non-standard type | — | 1. POST type="SuperAdmin" | Created with type "SuperAdmin" — system may not recognize it for RBAC | | |

---

## Module 11: Reports

**Endpoints:** `GET /api/report/admitted`, `GET /api/report/discharged`

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| RPT-F-001 | Admitted patients report | Verify currently admitted patients | Patients are admitted | 1. Send `GET /api/report/admitted` | Array of admitted patients with CASENUM, name, DATEADMIT, DOCNAME, RNAME | | |
| RPT-F-002 | Discharged patients report | Verify discharged patients | Discharges exist | 1. Send `GET /api/report/discharged` | Array with FINALDIAGNOSIS, ICD code, DISPOSISTION, RESULT sorted by date DESC | | |
| RPT-F-003 | Empty admitted report | No patients currently admitted | All ADMITTED=0 | 1. Send `GET /api/report/admitted` | Empty array `[]` | | |
| RPT-F-004 | Data accuracy | Verify report data matches source tables | Known test data | 1. Admit patient 2. Fetch admitted report | Report includes newly admitted patient with correct details | | |

---

## Module 12: Audit Trail

**Endpoints:** `GET /api/audit`, `POST /api/audit`

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| AUD-F-001 | View audit log | Verify last 100 entries returned | Log entries exist | 1. Send `GET /api/audit` | Array of up to 100 entries, sorted by TIMESTAMP DESC | | |
| AUD-F-002 | Manual audit entry | Post custom audit entry | — | 1. POST USER_NAME="Admin", ACTION="Manual test entry" | Entry created with auto-generated TIMESTAMP | | |
| AUD-F-003 | Auto-generated entries | Verify system-generated audit entries | — | 1. Register patient 2. Admit patient 3. Discharge patient 4. View audit log | 3 entries exist for the 3 actions | | |
| AUD-B-001 | 100-entry limit | Verify only 100 entries returned | 150 log entries exist | 1. Send `GET /api/audit` | Exactly 100 entries (most recent) | | |

---

## Cross-Module: Integration Test Cases

These test cases verify end-to-end workflows spanning multiple modules and database tables.

| Test Case ID | Test Scenario | Test Description | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| INT-001 | Full patient lifecycle | Registration → Admission → Discharge → Billing | Empty test state | 1. Register patient "Test User" 2. Create room with 2 beds 3. Admit patient to bed #1 4. Verify bed is NotAvailable 5. Create discharge summary 6. Verify bed is Available again 7. Verify patient ADMITTED=0 8. Create billing entry 9. Export CSV | All 9 steps succeed. Data is consistent across `tblpatient`, `tbladmitting`, `tblbed`, `tbldischargesummary`, `tblbiling`, and `tblauditlog`. | | |
| INT-002 | Admission reflects in reports | New admission appears in admitted report | Patient exists but not admitted | 1. Admit patient 2. Fetch `GET /api/report/admitted` | Newly admitted patient appears in the report with correct room and doctor | | |
| INT-003 | Discharge reflects in reports | Discharged patient appears in discharged report | Patient is admitted | 1. Discharge patient 2. Fetch `GET /api/report/discharged` | Patient appears in discharged report with final diagnosis | | |
| INT-004 | Room deletion with beds | Create room → delete room → verify beds gone | — | 1. Create room with 5 beds 2. Note ROOMID 3. DELETE room 4. GET /api/beds filtered by ROOMID | Room deleted. No beds exist for the deleted ROOMID. | | |
| INT-005 | Newborn linked to admission | Newborn CASENUM matches mother's admission | Mother is admitted | 1. Admit mother patient 2. Create newborn record with mother's CASENUM | Newborn record correctly references mother's CASENUM. Patient history shows both admission and newborn. | | |
| INT-006 | Audit trail completeness | All critical actions logged | Clean audit log | 1. Register patient (audit entry 1) 2. Admit patient (audit entry 2) 3. Discharge patient (audit entry 3) 4. Fetch `GET /api/audit` | All 3 entries present with correct descriptions and chronological timestamps | | |
| INT-007 | Concurrent bed assignment | Two admissions target the same bed | One bed available | 1. Open admission form on two browsers 2. Both select same bed 3. Submit from both within 1 second | One succeeds, other should fail or result in data conflict — **tests transaction isolation** | | |
| INT-008 | Login → RBAC → Dashboard | Role restricts visible features | Users of different types exist | 1. Login as Admin → verify all nav items visible 2. Login as ER → verify restricted nav 3. Login as Station 1 → verify restricted nav | Each role sees only their permitted navigation items | | |
| INT-009 | Billing CSV data integrity | CSV matches displayed data | Billing records exist | 1. Note the billing table values 2. Export CSV 3. Open CSV and compare | All values in CSV match the displayed table exactly. No floating-point precision loss. | | |
| INT-010 | Discharge → Bed availability → New admission | Freed bed is immediately usable | Patient admitted to bed #5 | 1. Discharge patient from bed #5 2. Verify bed #5 is Available 3. Admit a new patient to bed #5 | Bed transitions: NotAvailable → Available → NotAvailable. All records consistent. | | |
| INT-011 | End-to-end with all modules | Complete hospital day simulation | Clean state | 1. Admin creates 2 rooms (4 beds each) 2. Admin adds 2 doctors 3. Admin adds 3 diagnoses 4. ER registers 3 patients 5. ER admits 2 patients 6. Station logs discharge for 1 7. Billing creates entry for discharged patient 8. Admin views reports 9. Admin exports CSV 10. Admin reviews audit log | All 10 steps complete without errors. All data relationships are intact across all tables. Audit log shows all actions. | | |

---

## Test Execution Summary Template

| Category | Total Cases | Passed | Failed | Blocked | Not Run |
|----------|:-----------:|:------:|:------:|:-------:|:-------:|
| Authentication | 17 | | | | |
| Patient Management | 14 | | | | |
| Admissions & ER | 13 | | | | |
| Room & Bed Management | 13 | | | | |
| Physician Management | 6 | | | | |
| Discharge | 9 | | | | |
| Billing | 11 | | | | |
| Newborn Registry | 5 | | | | |
| Diagnosis Catalog | 4 | | | | |
| User Management | 7 | | | | |
| Reports | 4 | | | | |
| Audit Trail | 4 | | | | |
| Integration (Cross-Module) | 11 | | | | |
| **TOTAL** | **118** | | | | |

---

## Defect Severity Guide

| Severity | Definition | Example |
|----------|-----------|---------|
| **S1 — Critical** | System crash, data loss, security breach | Transaction rollback failure causing corrupt data |
| **S2 — Major** | Core feature broken, no workaround | Cannot admit a patient; bed not released on discharge |
| **S3 — Moderate** | Feature works with workaround | Duplicate discharge allowed for same admission |
| **S4 — Minor** | Cosmetic or non-critical | CSV filename uses wrong date format |
| **S5 — Trivial** | Suggestion or improvement | Missing loading spinner on report page |

---

> [!WARNING]
> **Known Risks Identified During Test Case Design:**
> - **ADM-N-001**: No server-side validation prevents admitting to an already-occupied bed
> - **ADM-N-005**: No guard against double-admitting an already-admitted patient
> - **ADM-E-001**: Race condition possible on concurrent bed assignments (no DB-level lock)
> - **ROOM-N-001**: Deleting a room with occupied beds cascades without checking active admissions
> - **DIS-N-003**: Duplicate discharge summaries can be created for the same admission
> - **USR-N-001**: No unique constraint on `user_name` column may allow duplicate logins

---

*End of Document — QA-HRMS-2026-001 v1.0*
