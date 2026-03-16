# Change Impact Analysis Report
# JWT Authentication, RBAC Middleware & Password Security Upgrade

| Field              | Value                                   |
|--------------------|-----------------------------------------|
| **Document ID**    | CIA-HRMS-2026-001                       |
| **Version**        | 1.0                                     |
| **Date**           | 2026-03-16                              |
| **Change Priority**| P0 — Security Critical                  |
| **Requested By**   | Engineering / Security Review           |
| **Impact Level**   | 🔴 **HIGH** — Touches every layer       |

---

## Table of Contents

1. [Change Description](#1-change-description)
2. [Modules Affected](#2-modules-affected)
3. [Database Impact](#3-database-impact)
4. [API Impact](#4-api-impact)
5. [UI Impact](#5-ui-impact)
6. [Performance Impact](#6-performance-impact)
7. [Security Impact](#7-security-impact)
8. [Dependencies Affected](#8-dependencies-affected)
9. [Risk Assessment](#9-risk-assessment)
10. [Backward Compatibility Considerations](#10-backward-compatibility-considerations)
11. [Migration Strategy](#11-migration-strategy)
12. [Testing Requirements](#12-testing-requirements)

---

## 1. Change Description

### 1.1 Summary

This change introduces three interconnected security enhancements to the HRMS:

| Change Component | Current State | Target State |
|---|---|---|
| **Authentication Mechanism** | Stateless — user object stored in React `useState()`, lost on refresh | JWT tokens issued on login, stored in `httpOnly` cookies or `localStorage`, validated on every API call |
| **Authorization / RBAC** | Frontend-only — [Layout.jsx](file:///d:/hospital_records/modern_app/frontend/src/components/Layout.jsx) filters nav items by `user.type`; backend has zero route protection | Server-side RBAC middleware on every protected route; role checked from JWT payload before route handler executes |
| **Password Hashing** | SHA-1 via MySQL `SHA1()` function — cryptographically broken, no salt | bcrypt with cost factor 12 — industry standard, salted, timing-attack resistant |

### 1.2 Motivation

| Vulnerability | Severity | Reference |
|---|---|---|
| SHA-1 is broken — rainbow tables can reverse hashes in seconds | 🔴 Critical | Test Case AUTH-F-004, SRS NFR-3.2 |
| Any user can call any API endpoint directly (e.g., `curl /api/users`) | 🔴 Critical | Test Case AUTH-N-006, SRS FR-1.7 |
| Page refresh loses authentication state entirely | 🟡 Major | Persona feedback (Nurse Garcia) |
| No session expiry — once "logged in" client-side, access is indefinite | 🟡 Major | SRS NFR-3.3 |

### 1.3 Scope Definition

```
┌──────────────────────────────────────────────────────────────────┐
│                     CHANGE BOUNDARY                              │
│                                                                  │
│  BACKEND (index.js, db.js, new files)                           │
│  ├─ New: middleware/auth.js         (JWT verify + RBAC)         │
│  ├─ Modified: POST /api/login       (issue JWT, bcrypt verify)  │
│  ├─ Modified: POST /api/users       (bcrypt hash on create)     │
│  ├─ Modified: PUT /api/users/:id    (bcrypt hash on update)     │
│  ├─ Modified: ALL 26 other routes   (add auth middleware)       │
│  ├─ Modified: package.json          (add jsonwebtoken, bcrypt)  │
│  └─ Modified: .env                  (add JWT_SECRET, JWT_EXPIRY)│
│                                                                  │
│  FRONTEND (Login.jsx, Layout.jsx, App.jsx, all pages)           │
│  ├─ Modified: Login.jsx             (store JWT token)           │
│  ├─ Modified: Layout.jsx            (decode token for user info)│
│  ├─ Modified: App.jsx               (auth context provider)     │
│  ├─ New: context/AuthContext.jsx     (shared auth state)        │
│  ├─ New: utils/api.js               (fetch wrapper with token)  │
│  └─ Modified: ALL 15 page files     (use api.js instead of raw  │
│                                       fetch with hardcoded URL) │
│                                                                  │
│  DATABASE (user table)                                          │
│  ├─ Modified: `pass` column         (VARCHAR 90 → 60 bcrypt)   │
│  └─ Migration: re-hash 3 existing user passwords               │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 2. Modules Affected

### 2.1 Backend Files Impact Matrix

| File | Change Type | Impact Level | Description |
|---|---|---|---|
| [index.js](file:///d:/hospital_records/modern_app/backend/index.js) | **Major Modification** | 🔴 High | Login route rewritten for bcrypt + JWT. All 28 routes receive `authMiddleware`. Admin routes receive `roleMiddleware('Administrator')`. |
| [db.js](file:///d:/hospital_records/modern_app/backend/db.js) | No Change | ⚪ None | Connection pool remains unchanged |
| [package.json](file:///d:/hospital_records/modern_app/backend/package.json) | **Minor Modification** | 🟢 Low | Add `jsonwebtoken`, `bcrypt` (or `bcryptjs`) as dependencies |
| [.env](file:///d:/hospital_records/modern_app/backend/.env) | **Minor Modification** | 🟡 Medium | Add `JWT_SECRET`, `JWT_EXPIRY` variables |
| **NEW** `middleware/auth.js` | **New File** | 🔴 High | JWT verification middleware + role-checking middleware |
| **NEW** `scripts/migrate-passwords.js` | **New File** | 🟡 Medium | One-time script to re-hash existing SHA-1 passwords to bcrypt |

### 2.2 Frontend Files Impact Matrix

| File | Change Type | Impact Level | Description |
|---|---|---|---|
| [App.jsx](file:///d:/hospital_records/modern_app/frontend/src/App.jsx) | **Major Modification** | 🔴 High | Wrap app in `AuthProvider`; replace `useState` user management with context |
| [Login.jsx](file:///d:/hospital_records/modern_app/frontend/src/pages/Login.jsx) | **Modification** | 🟡 Medium | Store JWT token from response; use `AuthContext` |
| [Layout.jsx](file:///d:/hospital_records/modern_app/frontend/src/components/Layout.jsx) | **Modification** | 🟡 Medium | Read user info from JWT/context instead of prop; handle token expiry redirect |
| **NEW** `context/AuthContext.jsx` | **New File** | 🔴 High | Centralized auth state, token storage, auto-refresh, logout |
| **NEW** `utils/api.js` | **New File** | 🔴 High | Fetch wrapper that auto-attaches `Authorization: Bearer <token>` header |
| `pages/Patients.jsx` | **Modification** | 🟡 Medium | Replace `fetch('http://localhost:5000/...')` with `api.get('/patients')` |
| `pages/Admissions.jsx` | **Modification** | 🟡 Medium | Same pattern — use `api.js` wrapper |
| `pages/Rooms.jsx` | **Modification** | 🟡 Medium | Same pattern |
| `pages/Physicians.jsx` | **Modification** | 🟡 Medium | Same pattern |
| `pages/Diagnosis.jsx` | **Modification** | 🟡 Medium | Same pattern |
| `pages/Discharge.jsx` | **Modification** | 🟡 Medium | Same pattern |
| `pages/ManageUsers.jsx` | **Modification** | 🟡 Medium | Same pattern |
| `pages/Report.jsx` | **Modification** | 🟡 Medium | Same pattern |
| `pages/Stations.jsx` | **Modification** | 🟡 Medium | Same pattern |
| `pages/AuditLogs.jsx` | **Modification** | 🟡 Medium | Same pattern |
| `pages/Dashboard.jsx` | **Modification** | 🟡 Medium | Same pattern |
| `pages/Views.jsx` | **Modification** | 🟡 Medium | Same pattern |

### 2.3 Impact Summary

| Category | Files Affected | New Files | Total |
|---|:---:|:---:|:---:|
| Backend | 3 | 2 | **5** |
| Frontend | 15 | 2 | **17** |
| Database | 1 table | 0 | **1** |
| **Grand Total** | **19** | **4** | **23** |

---

## 3. Database Impact

### 3.1 Schema Changes

#### `user` Table — Current State

```sql
CREATE TABLE `user` (
  `user_id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(90) DEFAULT NULL,
  `user_name` varchar(90) DEFAULT NULL,
  `pass` varchar(90) DEFAULT NULL,       -- SHA-1 hash (40 chars)
  `type` varchar(30) DEFAULT NULL,
  PRIMARY KEY (`user_id`)
) ENGINE=MyISAM;
```

#### `user` Table — After Change

```diff
  CREATE TABLE `user` (
    `user_id` int(11) NOT NULL AUTO_INCREMENT,
    `name` varchar(90) DEFAULT NULL,
    `user_name` varchar(90) DEFAULT NULL,
-   `pass` varchar(90) DEFAULT NULL,       -- SHA-1 hash (40 chars)
+   `pass` varchar(255) NOT NULL,          -- bcrypt hash (60 chars, 255 for safety)
    `type` varchar(30) DEFAULT NULL,
    PRIMARY KEY (`user_id`)
- ) ENGINE=MyISAM;
+ ) ENGINE=InnoDB;                         -- Upgrade for transaction support
```

### 3.2 Existing Data Migration

**3 user rows require re-hashing:**

| user_id | user_name | Current `pass` (SHA-1) | Action Required |
|---|---|---|---|
| 531326 | Admin | `d033e22ae...` (SHA-1 of "admin") | Re-hash plaintext with bcrypt |
| 531327 | er | `602c57ffb...` | Re-hash — **requires knowing original password** |
| 531329 | stationame | `178b62e73...` | Re-hash — **requires knowing original password** |

> [!WARNING]
> **Critical Issue:** SHA-1 is a one-way hash. We cannot derive the original passwords to re-hash them with bcrypt. The migration strategy must either:
> - **(A)** Force password resets for all users, OR
> - **(B)** Implement a dual-verify transition period (check bcrypt first, fall back to SHA-1, then re-hash on next successful login)

### 3.3 No Impact on Other Tables

All other 16 tables (`tblpatient`, `tbladmitting`, `tblroom`, etc.) are **unaffected**. The change is isolated to the `user` table. However, `tblauditlog` will now log the authenticated user's name from the JWT payload instead of the hardcoded "System" string.

---

## 4. API Impact

### 4.1 Modified Endpoints

#### Login Endpoint — Before vs After

```diff
  // POST /api/login
  app.post('/api/login', async (req, res) => {
      const { username, password } = req.body;
      try {
          const [rows] = await db.query(
-             'SELECT * FROM user WHERE user_name = ? AND pass = SHA1(?)',
-             [username, password]
+             'SELECT * FROM user WHERE user_name = ?',
+             [username]
          );
-         if (rows.length > 0) {
-             res.json({ success: true, user: rows[0] });
+         if (rows.length > 0 && await bcrypt.compare(password, rows[0].pass)) {
+             const token = jwt.sign(
+                 { userId: rows[0].user_id, name: rows[0].name, type: rows[0].type },
+                 process.env.JWT_SECRET,
+                 { expiresIn: process.env.JWT_EXPIRY || '8h' }
+             );
+             res.json({ success: true, token, user: { user_id: rows[0].user_id, name: rows[0].name, type: rows[0].type } });
          } else {
              res.status(401).json({ success: false, message: 'Invalid username or password' });
          }
      } catch (err) { res.status(500).json({ error: err.message }); }
  });
```

#### Response Shape Change

```diff
  // Before
  {
    "success": true,
    "user": {
      "user_id": 531326,
      "name": "Admin",
      "user_name": "Admin",
-     "pass": "d033e22ae348aeb5660fc2140aec35850c4da997",  // ⚠️ HASH EXPOSED!
      "type": "Administrator"
    }
  }

  // After
  {
    "success": true,
+   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "user_id": 531326,
      "name": "Admin",
      "type": "Administrator"
    }
  }
```

### 4.2 All Protected Routes — Middleware Addition

Every non-login route will be wrapped with authentication middleware:

| Route Group | Current Protection | New Protection |
|---|---|---|
| `POST /api/login` | None (public) | None (public) — unchanged |
| `GET/POST/PUT/DELETE /api/users` | ❌ None | `authMiddleware` + `roleMiddleware('Administrator')` |
| `GET/POST/PUT /api/patients` | ❌ None | `authMiddleware` |
| `GET/POST /api/admitting` | ❌ None | `authMiddleware` + `roleMiddleware('Administrator', 'ER')` |
| `GET/POST/PUT/DELETE /api/rooms` | ❌ None | `authMiddleware` (GET), `authMiddleware` + `roleMiddleware('Administrator')` (CUD) |
| `GET /api/beds` | ❌ None | `authMiddleware` |
| `GET/POST/PUT/DELETE /api/doctors` | ❌ None | `authMiddleware` + `roleMiddleware('Administrator')` |
| `GET/POST/PUT /api/diagnosis` | ❌ None | `authMiddleware` + `roleMiddleware('Administrator')` |
| `GET/POST /api/discharge` | ❌ None | `authMiddleware` + `roleMiddleware('Administrator', 'Station 1', 'Station 2')` |
| `GET/POST /api/billing` | ❌ None | `authMiddleware` + `roleMiddleware('Administrator')` |
| `GET/POST /api/newborn` | ❌ None | `authMiddleware` + `roleMiddleware('Administrator', 'Station 1')` |
| `GET /api/report/*` | ❌ None | `authMiddleware` |
| `GET/POST/DELETE /api/stations` | ❌ None | `authMiddleware` + `roleMiddleware('Administrator')` |
| `GET/POST /api/audit` | ❌ None | `authMiddleware` + `roleMiddleware('Administrator')` |

### 4.3 New Error Responses

All protected endpoints will now return two new error codes:

```json
// 401 Unauthorized — Missing or expired token
{
  "error": "Authentication required",
  "code": "AUTH_REQUIRED"
}

// 403 Forbidden — Valid token, insufficient role
{
  "error": "Insufficient permissions. Required role: Administrator",
  "code": "FORBIDDEN"
}
```

### 4.4 Request Header Change

All API requests (except login) must now include:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 5. UI Impact

### 5.1 Login Page ([Login.jsx](file:///d:/hospital_records/modern_app/frontend/src/pages/Login.jsx))

| Aspect | Before | After |
|---|---|---|
| Response handling | Stores entire `user` object in React state | Stores token in `localStorage`; stores decoded user info in `AuthContext` |
| Token management | None | Token persisted across page refreshes |
| Session expiry | None — infinite until tab close | Token expires (default 8h); auto-redirect to `/login` on 401 |

### 5.2 Layout ([Layout.jsx](file:///d:/hospital_records/modern_app/frontend/src/components/Layout.jsx))

| Aspect | Before | After |
|---|---|---|
| User data source | `user` prop passed from [App.jsx](file:///d:/hospital_records/modern_app/frontend/src/App.jsx) | `useAuth()` hook from `AuthContext` |
| Auth guard | `if (!user) return <Navigate to="/login">` | `if (!isAuthenticated) return <Navigate to="/login">` with token validation |
| Logout action | `setUser(null)` — clears React state only | `logout()` — clears token from storage + React state |

### 5.3 All Page Components (15 files)

**Every page currently uses hardcoded `fetch()` calls:**

```javascript
// BEFORE — Current pattern in EVERY page file
fetch('http://localhost:5000/api/patients').then(r => r.json()).then(setData);
```

```javascript
// AFTER — New pattern using centralized api utility
import { api } from '../utils/api';
api.get('/patients').then(setData);

// The api utility automatically:
// 1. Prepends the base URL from environment
// 2. Attaches Authorization header
// 3. Handles 401 → redirect to login
// 4. Handles 403 → show permission denied message
```

**Files requiring this pattern change:**

| # | File | Estimated `fetch()` calls to replace |
|---|---|:---:|
| 1 | `pages/Dashboard.jsx` | ~3 |
| 2 | `pages/Patients.jsx` | ~4 |
| 3 | `pages/Admissions.jsx` | ~4 |
| 4 | `pages/Rooms.jsx` | ~5 |
| 5 | `pages/Physicians.jsx` | ~4 |
| 6 | `pages/Diagnosis.jsx` | ~3 |
| 7 | `pages/Discharge.jsx` | ~3 |
| 8 | `pages/ManageUsers.jsx` | ~4 |
| 9 | `pages/Report.jsx` | ~2 |
| 10 | `pages/Stations.jsx` | ~3 |
| 11 | `pages/AuditLogs.jsx` | ~1 |
| 12 | `pages/Views.jsx` | ~1 |
| 13 | [App.jsx](file:///d:/hospital_records/modern_app/frontend/src/App.jsx) (Newborns component) | ~3 |
| 14 | [App.jsx](file:///d:/hospital_records/modern_app/frontend/src/App.jsx) (Billing component) | ~4 |
| | **Total fetch() replacements** | **~44** |

### 5.4 New Files

| File | Purpose |
|---|---|
| `context/AuthContext.jsx` | React context providing `user`, `token`, `login()`, `logout()`, `isAuthenticated` |
| `utils/api.js` | Centralized fetch wrapper with token injection, base URL, and error interception |

---

## 6. Performance Impact

| Metric | Before | After | Net Impact |
|---|---|---|---|
| **Login latency** | ~5ms (SHA-1 computed in MySQL) | ~250ms (bcrypt with cost factor 12 computed in Node.js) | ⬆️ +245ms per login |
| **Per-request overhead** | 0ms (no auth check) | ~1ms (JWT signature verification, HMAC-SHA256) | ⬆️ +1ms negligible |
| **Memory per request** | Minimal | +~2KB (decoded JWT payload per request) | ⬆️ Negligible |
| **Database calls per request** | 1 (just the query) | 1 (same — JWT decoding is in-memory, no DB call) | ⚪ No change |
| **Token refresh** | N/A | No refresh needed within 8h window | ⚪ No impact |
| **User creation/update** | ~5ms (SHA-1 in MySQL) | ~250ms (bcrypt in Node.js) | ⬆️ +245ms — acceptable for rare operation |

### Assessment

| Verdict | Rationale |
|---|---|
| ✅ **Acceptable** | bcrypt adds ~250ms to login/password-change operations only. These are infrequent (1–5 times/day per user). All other API calls add only ~1ms for JWT verification — undetectable to users. No caching layer disrupted. |

---

## 7. Security Impact

### 7.1 Vulnerabilities Resolved

| Vulnerability | Before (Severity) | After (Severity) | CVSS Reduction |
|---|---|---|---|
| Password cracking (SHA-1 rainbow tables) | 🔴 Critical (9.0) | 🟢 Resolved (0) | -9.0 |
| Unauthenticated API access | 🔴 Critical (9.8) | 🟢 Resolved (0) | -9.8 |
| Unauthorized role escalation (ER user calling admin routes) | 🔴 High (8.5) | 🟢 Resolved (0) | -8.5 |
| Password hash exposed in login response | 🟡 Medium (5.0) | 🟢 Resolved (0) | -5.0 |
| Session fixation / no expiry | 🟡 Medium (5.5) | 🟢 Resolved (0) | -5.5 |

### 7.2 New Security Considerations

| Item | Risk | Mitigation |
|---|---|---|
| JWT secret compromise | If `JWT_SECRET` leaked, all tokens can be forged | Use 256+ bit random secret; rotate periodically; store securely in env |
| Token in localStorage | XSS attack could steal token | Consider `httpOnly` cookie storage; implement CSP headers |
| Token not revocable | No server-side session store = no immediate logout/ban | Implement token blacklist in Redis for critical cases |
| bcrypt DoS | Expensive computation could be exploited with rapid login attempts | Add rate limiting (`express-rate-limit`) on `/api/login` |

### 7.3 Net Security Posture

| Before | After |
|:---:|:---:|
| **D** (Critical vulnerabilities) | **B+** (Strong auth, needs token storage hardening) |

---

## 8. Dependencies Affected

### 8.1 New npm Dependencies

| Package | Version | Size | Purpose | Security Profile |
|---|---|---|---|---|
| `jsonwebtoken` | ^9.x | ~50KB | JWT sign/verify | Widely used; active maintenance; no known CVEs |
| `bcryptjs` | ^2.4.x | ~30KB | Pure JS bcrypt (cross-platform, no native compile) | Battle-tested; preferable over native `bcrypt` for Windows dev |

> [!TIP]
> Using `bcryptjs` (pure JavaScript) instead of `bcrypt` (native C++ bindings) avoids the need for Python/node-gyp build tools on Windows, which is the development OS for this project.

### 8.2 Environment Variables

```diff
  # .env
  DB_HOST=localhost
  DB_USER=root
  DB_PASSWORD=
  DB_NAME=hospitaldb
  PORT=5000
+ JWT_SECRET=a-very-long-random-string-min-256-bits
+ JWT_EXPIRY=8h
```

### 8.3 External Dependencies — No Impact

| Dependency | Impact |
|---|---|
| MySQL database | No driver changes. `mysql2` connection pool unchanged. |
| Vite build tool | No build config changes needed. |
| react-router-dom | No routing changes (redirects still use `<Navigate>`). |
| lucide-react | No icon library impact. |

---

## 9. Risk Assessment

### 9.1 Risk Matrix

| Risk ID | Risk Description | Probability | Impact | Severity | Mitigation |
|---|---|:---:|:---:|:---:|---|
| R-01 | **All users locked out** if migration script fails or passwords cannot be recovered | 🟡 Medium | 🔴 Critical | 🔴 **High** | Use dual-verify approach (SHA-1 fallback); keep backup of user table before migration |
| R-02 | **Legacy VB.NET breaks** if it shares the same `user` table and cannot read bcrypt hashes | 🟡 Medium | 🔴 Critical | 🔴 **High** | Coordinate with legacy deprecation timeline; or add a `pass_legacy` column during transition |
| R-03 | **44 fetch() replacements** introduce regressions across all pages | 🟡 Medium | 🟡 Medium | 🟡 **Medium** | Create `api.js` wrapper first; find-and-replace systematically; test each page after conversion |
| R-04 | **JWT secret accidentally committed** to git | 🟢 Low | 🔴 Critical | 🟡 **Medium** | Add `JWT_SECRET` to [.gitignore](file:///d:/hospital_records/.gitignore); use environment-specific secrets; add pre-commit hook |
| R-05 | **Token expiry UX** — users surprised by sudden logout after 8 hours | 🟢 Low | 🟢 Low | 🟢 **Low** | Show "session expiring" warning 15 minutes before; auto-redirect to login with message |

### 9.2 Risk Heat Map

```
              │ Low Impact │ Medium Impact │ High Impact │
──────────────┼────────────┼───────────────┼─────────────┤
High Prob.    │            │               │             │
──────────────┼────────────┼───────────────┼─────────────┤
Medium Prob.  │            │    R-03       │ R-01, R-02  │
──────────────┼────────────┼───────────────┼─────────────┤
Low Prob.     │    R-05    │    R-04       │             │
──────────────┴────────────┴───────────────┴─────────────┘
```

---

## 10. Backward Compatibility Considerations

### 10.1 Legacy VB.NET Application

| Concern | Analysis | Action Required |
|---|---|---|
| The legacy VB.NET app connects to the **same `hospitaldb` database** and uses the same `user` table for authentication | If `pass` column is changed from SHA-1 to bcrypt, the VB.NET app's login will **break** because it compares passwords using MySQL `SHA1()` function | **Must coordinate**: Either (A) deprecate VB.NET before migration, OR (B) add a `pass_bcrypt` column and keep `pass` (SHA-1) intact during transition |
| Legacy app writes directly to `tblpatient`, `tbladmitting`, etc. | No impact — only the `user` table is modified | None |

### 10.2 API Contract Changes

| Breaking Change | Impact | Migration Path |
|---|---|---|
| Login response now includes `token` field | Frontend must consume the token | Non-breaking (additive field) |
| Login response **no longer includes `pass` field** in user object | Any code reading `user.pass` will get `undefined` | Breaking but **intentional** security fix |
| All endpoints now require `Authorization` header | Any direct API consumers (Postman, curl, third-party) will get 401 | Document the new auth flow; provide postman collection |
| New 403 status code for role violations | Frontend must handle 403 in addition to 401 and 500 | Update error handling in `api.js` wrapper |

### 10.3 Browser Compatibility

| Concern | Impact |
|---|---|
| `localStorage` for token storage | Supported in all target browsers (Chrome 90+, Firefox 90+, Edge 90+) — ✅ No issue |
| `Authorization` header on fetch | Standard HTTP header — ✅ No issue |

---

## 11. Migration Strategy

### 11.1 Phased Rollout Plan

```mermaid
gantt
    title Security Upgrade — Implementation Timeline
    dateFormat  YYYY-MM-DD
    
    section Phase 1: Password Migration
    Add bcryptjs dependency          :p1a, 2026-03-17, 1d
    Implement dual-verify login      :p1b, after p1a, 1d
    
    section Phase 2: JWT Infrastructure  
    Add jsonwebtoken dependency      :p2a, after p1b, 1d
    Create auth middleware           :p2b, after p2a, 1d
    Modify login to issue JWT        :p2c, after p2b, 1d
    
    section Phase 3: RBAC Enforcement
    Define role-route permissions     :p3a, after p2c, 1d
    Apply middleware to all routes    :p3b, after p3a, 1d
    
    section Phase 4: Frontend Integration
    Create AuthContext + api.js      :p4a, after p3b, 1d
    Update all 15 page files         :p4b, after p4a, 1d
    
    section Phase 5: Cleanup
    Remove SHA-1 fallback            :p5a, after p4b, 7d
    Force remaining password resets  :p5b, after p5a, 1d
```

### 11.2 Phase 1: Password Migration (Dual-Verify Strategy)

This is the safest approach that avoids locking out any existing users:

```javascript
// Step 1: Modified login — check bcrypt first, fall back to SHA-1
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    const [rows] = await db.query('SELECT * FROM user WHERE user_name = ?', [username]);
    
    if (rows.length === 0) return res.status(401).json({ ... });
    
    const user = rows[0];
    let isValid = false;
    
    // Try bcrypt first (new hash format starts with '$2b$')
    if (user.pass && user.pass.startsWith('$2b$')) {
        isValid = await bcrypt.compare(password, user.pass);
    } else {
        // Fall back to legacy SHA-1 comparison
        const [sha1Check] = await db.query(
            'SELECT 1 FROM user WHERE user_id = ? AND pass = SHA1(?)',
            [user.user_id, password]
        );
        isValid = sha1Check.length > 0;
        
        // Auto-upgrade: re-hash with bcrypt on successful SHA-1 login
        if (isValid) {
            const bcryptHash = await bcrypt.hash(password, 12);
            await db.query('UPDATE user SET pass = ? WHERE user_id = ?',
                [bcryptHash, user.user_id]);
        }
    }
    
    if (isValid) { /* issue JWT */ }
    else { /* 401 */ }
});
```

**Result:** Each user's password is transparently upgraded to bcrypt on their next successful login. No forced password resets needed.

### 11.3 Phase 2: JWT Infrastructure

Create `middleware/auth.js`:

```javascript
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer '))
        return res.status(401).json({ error: 'Authentication required', code: 'AUTH_REQUIRED' });
    
    try {
        const decoded = jwt.verify(authHeader.split(' ')[1], process.env.JWT_SECRET);
        req.user = decoded; // { userId, name, type }
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Token expired or invalid', code: 'TOKEN_INVALID' });
    }
};

const roleMiddleware = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.type))
        return res.status(403).json({ error: `Required role: ${roles.join(' or ')}`, code: 'FORBIDDEN' });
    next();
};

module.exports = { authMiddleware, roleMiddleware };
```

### 11.4 Phase 3: Apply Middleware to Routes

```javascript
const { authMiddleware, roleMiddleware } = require('./middleware/auth');

// Public
app.post('/api/login', ...);

// Authenticated only
app.get('/api/patients', authMiddleware, async (req, res) => { ... });
app.get('/api/beds', authMiddleware, async (req, res) => { ... });

// Authenticated + Admin only
app.post('/api/users', authMiddleware, roleMiddleware('Administrator'), async (req, res) => { ... });
app.delete('/api/rooms/:id', authMiddleware, roleMiddleware('Administrator'), async (req, res) => { ... });

// Authenticated + specific roles
app.post('/api/admitting', authMiddleware, roleMiddleware('Administrator', 'ER'), async (req, res) => { ... });
```

### 11.5 Phase 4: Frontend Integration

Create `utils/api.js`:

```javascript
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const request = async (path, options = {}) => {
    const token = localStorage.getItem('hrms_token');
    const res = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
            ...options.headers,
        },
    });
    if (res.status === 401) {
        localStorage.removeItem('hrms_token');
        window.location.href = '/login';
        throw new Error('Session expired');
    }
    if (res.status === 403) throw new Error('Permission denied');
    return res.json();
};

export const api = {
    get: (path) => request(path),
    post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
    put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) }),
    del: (path) => request(path, { method: 'DELETE' }),
};
```

---

## 12. Testing Requirements

### 12.1 Unit Tests

| Test ID | Test Description | Module |
|---|---|---|
| UT-01 | `bcrypt.hash()` produces valid hash with cost factor 12 | Auth |
| UT-02 | `bcrypt.compare()` correctly validates matching passwords | Auth |
| UT-03 | `bcrypt.compare()` rejects incorrect passwords | Auth |
| UT-04 | `jwt.sign()` produces valid token with expected payload | Auth |
| UT-05 | `jwt.verify()` decodes valid token correctly | Auth |
| UT-06 | `jwt.verify()` rejects expired token | Auth |
| UT-07 | `jwt.verify()` rejects tampered token | Auth |
| UT-08 | `authMiddleware()` passes valid token and sets `req.user` | Middleware |
| UT-09 | `authMiddleware()` returns 401 for missing token | Middleware |
| UT-10 | `authMiddleware()` returns 401 for malformed header | Middleware |
| UT-11 | `roleMiddleware('Administrator')` passes for Admin user | Middleware |
| UT-12 | `roleMiddleware('Administrator')` returns 403 for ER user | Middleware |
| UT-13 | Dual-verify: SHA-1 user successfully logs in and is auto-upgraded to bcrypt | Migration |
| UT-14 | Dual-verify: bcrypt user logs in without triggering SHA-1 fallback | Migration |

### 12.2 Integration Tests

| Test ID | Test Description | Priority |
|---|---|---|
| IT-01 | Full login flow → receive token → call protected endpoint → success | P0 |
| IT-02 | Call protected endpoint without token → 401 | P0 |
| IT-03 | Call admin-only endpoint with ER token → 403 | P0 |
| IT-04 | Call admin-only endpoint with Admin token → success | P0 |
| IT-05 | Expired token → 401 → frontend redirects to login | P0 |
| IT-06 | Login with SHA-1 password → auto-upgrade to bcrypt → re-login with bcrypt → success | P0 |
| IT-07 | Create user → password stored as bcrypt (not SHA-1) | P0 |
| IT-08 | Update user password → new bcrypt hash stored | P0 |
| IT-09 | All 14 route groups return 401 without token | P0 |
| IT-10 | Admission transaction with valid token completes successfully | P0 |

### 12.3 Regression Tests

| Test ID | Test Description | Validates |
|---|---|---|
| RT-01 | All 118 existing test cases from QA-HRMS-2026-001 pass with token-authenticated requests | Full feature parity |
| RT-02 | CSV billing export works with authenticated fetch | Billing module |
| RT-03 | Room creation with auto-beds works through auth middleware | Transactional routes |
| RT-04 | Discharge transaction (multi-table) completes with auth | Critical path |
| RT-05 | Dashboard loads all summary data with auth | Frontend integration |
| RT-06 | Sidebar navigation still respects role-based filtering | Layout component |

### 12.4 Security Tests

| Test ID | Test Description | Priority |
|---|---|---|
| ST-01 | Brute force login (100 rapid attempts) does not crash server | P0 |
| ST-02 | JWT with wrong secret is rejected | P0 |
| ST-03 | Token crafted with elevated role (`type: "Administrator"`) is rejected if secret is invalid | P0 |
| ST-04 | Password hash is NOT present in any API response | P0 |
| ST-05 | Expired token cannot access any protected route | P0 |

### 12.5 Test Execution Estimate

| Category | Count | Time Estimate |
|---|:---:|---|
| Unit Tests | 14 | 1 hour |
| Integration Tests | 10 | 2 hours |
| Regression Tests (full suite) | 118 + 6 | 4 hours |
| Security Tests | 5 | 1 hour |
| **Total** | **153** | **~8 hours (1 QA day)** |

---

> [!CAUTION]
> **Do NOT deploy Phase 3 (RBAC enforcement) without completing Phase 4 (frontend token integration).** If the backend enforces JWT but the frontend still sends raw `fetch()` without tokens, **the entire application will be inaccessible** to all users.

> [!IMPORTANT]
> **Rollback Plan:** If critical issues are discovered post-deployment:
> 1. Revert [index.js](file:///d:/hospital_records/modern_app/backend/index.js) to remove `authMiddleware` from routes (restores open access)
> 2. The dual-verify login will continue to work with both SHA-1 and bcrypt hashes
> 3. Frontend `api.js` will still function (token header is simply ignored by unprotected routes)

---

*End of Document — CIA-HRMS-2026-001 v1.0*
