# Performance Testing Plan
# Hospital Records Management System (HRMS)

| Field              | Value                                     |
|--------------------|-------------------------------------------|
| **Document ID**    | PTP-HRMS-2026-001                         |
| **Version**        | 1.0                                       |
| **Date**           | 2026-03-16                                |
| **Prepared By**    | Performance Engineering Team              |
| **System Under Test** | HRMS — Node.js/Express API + React SPA + MySQL |

---

## Table of Contents

1. [Performance Goals](#1-performance-goals)
2. [Key Metrics](#2-key-metrics)
3. [Load Testing Strategy](#3-load-testing-strategy)
4. [Stress Testing Strategy](#4-stress-testing-strategy)
5. [Spike Testing](#5-spike-testing)
6. [Endurance Testing](#6-endurance-testing)
7. [Performance Testing Tools](#7-performance-testing-tools)
8. [Test Environment Setup](#8-test-environment-setup)
9. [Monitoring Tools](#9-monitoring-tools)
10. [Bottleneck Detection Strategy](#10-bottleneck-detection-strategy)
11. [Performance Acceptance Criteria](#11-performance-acceptance-criteria)

---

## 1. Performance Goals

### 1.1 Business Context

The HRMS serves a single hospital facility with approximately:

| Parameter | Estimate |
|---|---|
| Total system users | ~30 staff accounts |
| Peak concurrent users | 15–20 (during nurse shift handover, 7 AM / 3 PM / 11 PM) |
| Target concurrent users (with growth) | 50 |
| Peak daily transactions | ~500 (admissions, discharges, vitals entries, billing) |
| Data volume | ~20 tables, <100K total rows currently |
| Operating hours | 24/7 (hospital never closes) |

### 1.2 Performance Goals Matrix

| Goal ID | Goal | Target | Rationale |
|---|---|---|---|
| PG-01 | **API response time (p50)** | ≤ 200ms | Perceived as "instant" by clinical staff |
| PG-02 | **API response time (p95)** | ≤ 500ms | SRS requirement NFR-1.2 |
| PG-03 | **API response time (p99)** | ≤ 1000ms | No request should feel "stuck" |
| PG-04 | **Page load time (initial)** | ≤ 2s | SRS requirement NFR-1.1 |
| PG-05 | **Page navigation (SPA)** | ≤ 500ms | In-app transitions should feel instant |
| PG-06 | **Concurrent user support** | 50 users | SRS requirement NFR-1.3 |
| PG-07 | **Throughput** | ≥ 100 req/sec sustained | Supports 50 users at 2 req/sec each |
| PG-08 | **Error rate under load** | < 0.1% | Near-zero failures during normal operation |
| PG-09 | **CPU utilization** | < 70% at target load | Headroom for spikes |
| PG-10 | **Memory utilization** | < 80% at target load | Prevent OOM kills |
| PG-11 | **DB connection pool usage** | < 80% (8/10 connections) | Prevent connection starvation |
| PG-12 | **CSV export (10K records)** | ≤ 5s | SRS requirement NFR-1.4 |

---

## 2. Key Metrics

### 2.1 Response Time Metrics

| Metric | Description | Collection Method | Alert Threshold |
|---|---|---|---|
| **p50 Latency** | Median response time | Load testing tool | > 200ms |
| **p95 Latency** | 95th percentile response time | Load testing tool | > 500ms |
| **p99 Latency** | 99th percentile response time | Load testing tool | > 1000ms |
| **Max Latency** | Worst-case response time | Load testing tool | > 3000ms |
| **Time to First Byte (TTFB)** | Server processing time | Browser DevTools / Lighthouse | > 400ms |

### 2.2 Throughput Metrics

| Metric | Description | Collection Method | Alert Threshold |
|---|---|---|---|
| **Requests per second (RPS)** | Total successful requests per second | Load testing tool | < 100 RPS at target load |
| **Transactions per second (TPS)** | Completed business transactions | Custom counter | < 10 TPS for admissions |
| **Successful request rate** | % of 2xx responses | Load testing tool | < 99.9% |
| **Error rate** | % of 4xx/5xx responses | Load testing tool | > 0.1% |

### 2.3 Resource Utilization Metrics

| Metric | Description | Collection Method | Alert Threshold |
|---|---|---|---|
| **Node.js CPU %** | API server CPU usage | OS monitor / PM2 | > 70% sustained |
| **Node.js Heap Memory** | V8 heap used / total | `process.memoryUsage()` | > 256MB or growing linearly |
| **Node.js Event Loop Lag** | Delay in processing callbacks | `perf_hooks` module | > 50ms |
| **MySQL CPU %** | Database server CPU | `SHOW STATUS` / OS monitor | > 60% |
| **MySQL Connections Active** | Pool utilization | `SHOW PROCESSLIST` | > 8/10 |

### 2.4 Database Metrics

| Metric | Description | Collection Method | Alert Threshold |
|---|---|---|---|
| **Slow query count** | Queries exceeding 1s | MySQL slow query log | > 0 per minute |
| **Query execution time (avg)** | Mean query duration | `SHOW STATUS 'Slow_queries'` | > 100ms |
| **Connection wait time** | Time spent waiting for pool connection | mysql2 pool events | > 50ms |

### 2.5 Frontend Metrics

| Metric | Description | Collection Method | Alert Threshold |
|---|---|---|---|
| **Largest Contentful Paint (LCP)** | Main content render time | Lighthouse | > 2.5s |
| **First Input Delay (FID)** | Interaction responsiveness | Lighthouse | > 100ms |
| **Total Blocking Time (TBT)** | Main thread blocking duration | Lighthouse | > 300ms |
| **Bundle size (gzipped)** | Total JS transferred | Vite build output | > 500KB |

---

## 3. Load Testing Strategy

### 3.1 Objective

Validate that the system meets all performance goals (PG-01 through PG-12) under expected production load.

### 3.2 User Behavior Model

Based on hospital operations, the following user actions represent a realistic workload distribution:

| Action | API Endpoints | Weight | Avg. Rate |
|---|---|:---:|---|
| **View Dashboard** | `GET /api/patients`, `GET /api/admitting`, `GET /api/rooms` | 25% | Every page load |
| **Search/View Patients** | `GET /api/patients` | 20% | 2x per user per hour |
| **Admit Patient** | `POST /api/admitting` (transaction) | 10% | ~5 admissions per shift |
| **Log Vitals** | `POST /api/bprecord` (future endpoint) | 15% | Every 4 hours per patient |
| **View Beds** | `GET /api/beds` | 10% | Frequently during admissions |
| **Discharge Patient** | `POST /api/discharge` (transaction) | 5% | ~3 discharges per shift |
| **Create Billing** | `POST /api/billing` | 5% | After each discharge |
| **View Reports** | `GET /api/report/admitted` | 5% | 2x per shift by admin |
| **Admin Tasks** | `GET/POST /api/users`, `/api/doctors` | 5% | Infrequent |

### 3.3 Load Test Scenarios

#### Scenario 1: Baseline (10 Users)

| Parameter | Value |
|---|---|
| **Virtual Users** | 10 |
| **Ramp-Up** | 0 → 10 users over 1 minute |
| **Steady State** | 5 minutes at 10 users |
| **Ramp-Down** | 10 → 0 users over 30 seconds |
| **Purpose** | Establish baseline metrics for comparison |

#### Scenario 2: Normal Load (25 Users)

| Parameter | Value |
|---|---|
| **Virtual Users** | 25 |
| **Ramp-Up** | 0 → 25 users over 2 minutes |
| **Steady State** | 10 minutes at 25 users |
| **Ramp-Down** | 25 → 0 over 1 minute |
| **Purpose** | Validate typical daily operational load |

#### Scenario 3: Target Load (50 Users)

| Parameter | Value |
|---|---|
| **Virtual Users** | 50 |
| **Ramp-Up** | 0 → 50 users over 3 minutes |
| **Steady State** | 15 minutes at 50 users |
| **Ramp-Down** | 50 → 0 over 2 minutes |
| **Purpose** | Validate SRS target of 50 concurrent users (NFR-1.3) |

#### Scenario 4: Transaction-Heavy Load

| Parameter | Value |
|---|---|
| **Virtual Users** | 30 |
| **Workload Mix** | 40% admissions, 30% discharges, 30% billing (write-heavy) |
| **Duration** | 10 minutes |
| **Purpose** | Stress-test transactional endpoints with DB locks |

### 3.4 Load Test Script (Artillery)

```yaml
# load-test-target.yml — Scenario 3: Target Load
config:
  target: "http://localhost:5000"
  phases:
    - duration: 180    # 3 min ramp-up
      arrivalRate: 1
      rampTo: 50
      name: "Ramp to 50 users"
    - duration: 900    # 15 min steady state
      arrivalRate: 50
      name: "Sustained 50 users"
    - duration: 120    # 2 min ramp-down
      arrivalRate: 50
      rampTo: 0
      name: "Ramp down"
  defaults:
    headers:
      Content-Type: "application/json"

scenarios:
  # 25% — Dashboard view
  - name: "View Dashboard"
    weight: 25
    flow:
      - get:
          url: "/api/patients"
      - think: 2
      - get:
          url: "/api/admitting"
      - think: 3
      - get:
          url: "/api/rooms"

  # 20% — Patient search
  - name: "Search Patients"
    weight: 20
    flow:
      - get:
          url: "/api/patients"
      - think: 5
      - get:
          url: "/api/patients/1010117/history"

  # 10% — Admit patient (transaction)
  - name: "Admit Patient"
    weight: 10
    flow:
      - get:
          url: "/api/beds"
      - think: 3
      - get:
          url: "/api/doctors"
      - think: 2
      - post:
          url: "/api/admitting"
          json:
            CASENUM: 1010115
            ROOMID: 1001244
            BEDID: 49
            DOCID: 102109
            ADMITTINGDIAGNOSIS: "Load Test Diagnosis"
            USERID: 0

  # 10% — View beds
  - name: "View Beds"
    weight: 10
    flow:
      - get:
          url: "/api/beds"
      - think: 4
      - get:
          url: "/api/rooms"

  # 5% — Discharge
  - name: "Discharge Patient"
    weight: 5
    flow:
      - get:
          url: "/api/admitting"
      - think: 5
      - post:
          url: "/api/discharge"
          json:
            CASENUM: 1010115
            ADMITTINGID: 30
            FINALDIAGNOSIS: "Load Test"
            DISPOSISTION: "Discharge"
            RESULT: "Improved"
            DISCHARGEDDATE: "2026-03-16"

  # 5% — Billing
  - name: "Create Billing"
    weight: 5
    flow:
      - post:
          url: "/api/billing"
          json:
            CASENUM: 1010115
            NUMDAYS: 3
            MEDICINERF: 2500
            LAB: 800
            PROFESSIONALFEE: 5000
            TOTAL: 9800

  # 5% — Reports
  - name: "View Reports"
    weight: 5
    flow:
      - get:
          url: "/api/report/admitted"
      - think: 3
      - get:
          url: "/api/report/discharged"

  # 20% — Read-only browsing
  - name: "Browse System"
    weight: 20
    flow:
      - get:
          url: "/api/doctors"
      - think: 3
      - get:
          url: "/api/diagnosis"
      - think: 2
      - get:
          url: "/api/rooms"
```

---

## 4. Stress Testing Strategy

### 4.1 Objective

Determine the system's **breaking point** — the load level at which performance degrades below acceptable thresholds or errors begin to occur.

### 4.2 Approach

Incrementally increase load **beyond** the target capacity until failure:

```
Users:  10 → 25 → 50 → 75 → 100 → 125 → 150
         │    │    │    │     │      │      │
         ▼    ▼    ▼    ▼     ▼      ▼      ▼
Phase: Base  Normal  Target  +50%  +100%  +150%  +200%
                        │
                    SLA boundary
```

### 4.3 Stress Test Phases

| Phase | Users | Duration | Success Criteria | Expected Behavior |
|---|:---:|---|---|---|
| 1 — Baseline | 10 | 3 min | p95 < 200ms | Normal operation |
| 2 — Normal | 25 | 3 min | p95 < 300ms | Normal operation |
| 3 — Target | 50 | 5 min | p95 < 500ms | ✅ SLA boundary — must pass |
| 4 — Overload | 75 | 5 min | p95 < 1000ms | Graceful degradation |
| 5 — Heavy | 100 | 5 min | Monitor | DB connection pool likely saturated |
| 6 — Extreme | 125 | 3 min | Monitor | Event loop lag expected |
| 7 — Breaking | 150 | 3 min | Find breaking point | Errors expected; identify first failure |

### 4.4 Key Observations to Record

| Observation | What to Look For |
|---|---|
| **Breaking point** | Exact user count where error rate exceeds 1% |
| **Degradation curve** | Plot p95 latency vs. user count (linear vs. exponential) |
| **First failure type** | Connection pool timeout? Event loop block? MySQL lock wait? |
| **Recovery behavior** | After load drops from 150 → 10, does the system recover to baseline metrics within 30 seconds? |

### 4.5 Stress Test Script (Artillery)

```yaml
# stress-test.yml
config:
  target: "http://localhost:5000"
  phases:
    - duration: 180
      arrivalRate: 10
      name: "Phase 1: Baseline (10)"
    - duration: 180
      arrivalRate: 25
      name: "Phase 2: Normal (25)"
    - duration: 300
      arrivalRate: 50
      name: "Phase 3: Target (50)"
    - duration: 300
      arrivalRate: 75
      name: "Phase 4: Overload (75)"
    - duration: 300
      arrivalRate: 100
      name: "Phase 5: Heavy (100)"
    - duration: 180
      arrivalRate: 125
      name: "Phase 6: Extreme (125)"
    - duration: 180
      arrivalRate: 150
      name: "Phase 7: Breaking (150)"
    - duration: 120
      arrivalRate: 10
      name: "Recovery: Cool-down (10)"

scenarios:
  - name: "Mixed CRUD Workload"
    flow:
      - get:
          url: "/api/patients"
      - think: 1
      - get:
          url: "/api/beds"
      - think: 1
      - get:
          url: "/api/admitting"
```

---

## 5. Spike Testing

### 5.1 Objective

Simulate sudden, unexpected surges in traffic — such as a **nurse shift change** where 20+ staff members log in and access patient data within a 2-minute window.

### 5.2 Spike Scenarios

#### Scenario A: Shift Change Surge

```
Users
  50│                  ┌─────────┐
    │                  │  SPIKE  │
    │                  │ (2 min) │
  10│──────────────────┘         └──────────────────
    └──────────────────────────────────────────────▶ Time
    0      5min       7min     9min          15min
```

| Parameter | Value |
|---|---|
| Baseline load | 10 users (night shift skeleton crew) |
| Spike load | 50 users (day shift arrival) |
| Spike ramp time | 30 seconds (rapid arrival) |
| Spike duration | 2 minutes |
| Recovery to baseline | 1 minute |
| **Key metric** | No errors during spike; p95 < 1000ms |

#### Scenario B: Emergency Mass Admission

Simulates a mass casualty event where ER processes multiple admissions simultaneously:

| Parameter | Value |
|---|---|
| Baseline load | 15 users |
| Spike action | 10 concurrent `POST /api/admitting` within 10 seconds |
| **Key metric** | All 10 transactions complete; no deadlocks; all beds correctly updated |

### 5.3 Spike Test Script (Artillery)

```yaml
# spike-test.yml
config:
  target: "http://localhost:5000"
  phases:
    - duration: 300
      arrivalRate: 10
      name: "Pre-spike baseline (5 min)"
    - duration: 30
      arrivalRate: 10
      rampTo: 50
      name: "Spike ramp (30s)"
    - duration: 120
      arrivalRate: 50
      name: "Spike sustained (2 min)"
    - duration: 60
      arrivalRate: 50
      rampTo: 10
      name: "Spike recovery (1 min)"
    - duration: 300
      arrivalRate: 10
      name: "Post-spike baseline (5 min)"

scenarios:
  - name: "Dashboard + Admissions Mix"
    flow:
      - get:
          url: "/api/patients"
      - get:
          url: "/api/beds"
      - think: 2
      - get:
          url: "/api/admitting"
```

---

## 6. Endurance Testing

### 6.1 Objective

Run the system under **sustained normal load for an extended period** (8 hours) to detect:

- **Memory leaks** (Node.js heap growing over time)
- **Connection pool exhaustion** (unreleased MySQL connections)
- **File descriptor leaks** (unreleased sockets)
- **Gradual performance degradation** (latency creep)

### 6.2 Test Configuration

| Parameter | Value |
|---|---|
| **Load level** | 25 users (normal daily load) |
| **Duration** | 8 hours (one full hospital shift) |
| **Workload** | Standard mixed CRUD from Load Test user behavior model |
| **Measurement interval** | Metrics captured every 30 seconds |
| **Checkpoint comparisons** | Hour 1 vs Hour 4 vs Hour 8 |

### 6.3 Endurance Success Criteria

| Metric | Hour 1 Baseline | Hour 8 Threshold | Verdict if Exceeded |
|---|---|---|---|
| p95 Latency | Measured | < 1.5× baseline | 🔴 Performance degradation |
| Node.js Heap Used | Measured | < 1.3× baseline | 🔴 Memory leak suspected |
| MySQL Active Connections | Measured | Same as baseline (±1) | 🔴 Connection leak |
| Error rate | 0% | < 0.01% | 🔴 Stability issue |
| Event loop lag | Measured | < 2× baseline | 🟡 Investigate |

### 6.4 Memory Leak Detection Script

Add this to the backend for endurance test monitoring:

```javascript
// Add to index.js during endurance testing
setInterval(() => {
    const mem = process.memoryUsage();
    console.log(JSON.stringify({
        timestamp: new Date().toISOString(),
        heapUsedMB: (mem.heapUsed / 1024 / 1024).toFixed(2),
        heapTotalMB: (mem.heapTotal / 1024 / 1024).toFixed(2),
        rssMB: (mem.rss / 1024 / 1024).toFixed(2),
        externalMB: (mem.external / 1024 / 1024).toFixed(2),
    }));
}, 30000); // Every 30 seconds
```

### 6.5 Endurance Test Script (Artillery)

```yaml
# endurance-test.yml
config:
  target: "http://localhost:5000"
  phases:
    - duration: 28800   # 8 hours = 28800 seconds
      arrivalRate: 25
      name: "8-hour sustained load at 25 users"
  statsInterval: 30     # Report metrics every 30s

scenarios:
  - name: "Normal Hospital Operations"
    flow:
      - get:
          url: "/api/patients"
      - think: 5
      - get:
          url: "/api/beds"
      - think: 10
      - get:
          url: "/api/admitting"
      - think: 15
      - get:
          url: "/api/report/admitted"
      - think: 10
      - get:
          url: "/api/rooms"
```

---

## 7. Performance Testing Tools

### 7.1 Tool Selection

| Tool | Purpose | License | Why Chosen |
|---|---|---|---|
| **Artillery.io** | Primary load testing tool | MIT (OSS) | YAML-based scenarios; built-in reporting; Node.js native; supports complex flows |
| **k6 (Grafana)** | Alternative load testing | AGPL (OSS) | JavaScript scripting; excellent for CI/CD integration; detailed metrics |
| **Lighthouse** | Frontend performance audit | Built into Chrome | Web Vitals (LCP, FID, CLS); no setup required |
| **MySQL EXPLAIN** | Query analysis | Built into MySQL | Identify missing indexes and full table scans |
| **clinic.js** | Node.js profiling | MIT (OSS) | Flame graphs; event loop analysis; memory heap snapshots |
| **PM2** | Process monitoring | AGPL (OSS) | CPU/memory monitoring; cluster mode for scaling tests |

### 7.2 Installation

```bash
# Load testing
npm install -g artillery

# Alternative: k6 (download from https://k6.io)
# winget install k6 --source winget

# Node.js profiling
npm install -g clinic

# Process manager
npm install -g pm2
```

### 7.3 Running Tests

```bash
# Load test (Scenario 3: Target Load)
artillery run load-test-target.yml --output results/load-test.json
artillery report results/load-test.json --output results/load-test.html

# Stress test
artillery run stress-test.yml --output results/stress-test.json

# Spike test
artillery run spike-test.yml --output results/spike-test.json

# Node.js profiling (run backend under clinic)
clinic doctor -- node index.js
# Then run load test in another terminal, stop the server, and clinic opens report

# Lighthouse (from Chrome DevTools)
# Open DevTools → Lighthouse tab → Run audit on http://localhost:5173
```

---

## 8. Test Environment Setup

### 8.1 Environment Parity

| Parameter | Development | Test Environment | Production Target |
|---|---|---|---|
| **OS** | Windows | Windows (same as dev) | Linux (Ubuntu 22.04) |
| **Node.js** | v18+ | Same version as prod | v18 LTS or v20 LTS |
| **MySQL** | 5.5+ local | Same version, dedicated instance | MySQL 8.0 (RDS) |
| **CPU** | Dev machine CPU | ≥ 4 cores dedicated | ≥ 4 cores |
| **RAM** | Dev machine RAM | ≥ 8 GB dedicated | ≥ 8 GB |
| **Network** | localhost | localhost (eliminates network variance) | LAN / Cloud VPC |

### 8.2 Backend Configuration for Testing

```bash
# .env.test
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=hospitaldb_test   # Separate test database
PORT=5000
NODE_ENV=test
```

### 8.3 Database Preparation

```sql
-- Create test database with production schema
CREATE DATABASE hospitaldb_test;

-- Copy schema only (no production data)
-- Then seed with controlled test data:

-- 1000 patients for realistic list queries
INSERT INTO tblpatient (FNAME, LNAME, MNAME, GENDER, DBIRTH, PADD, CIVILSTATUS)
SELECT
    CONCAT('Patient_', seq),
    CONCAT('LastName_', seq),
    'M',
    IF(seq % 2 = 0, 'Male', 'Female'),
    DATE_SUB(CURDATE(), INTERVAL FLOOR(RAND() * 30000) DAY),
    CONCAT('Address_', seq),
    'Single'
FROM (
    SELECT @row := @row + 1 AS seq
    FROM information_schema.columns, (SELECT @row := 0) r
    LIMIT 1000
) numbers;

-- 21 rooms with 8 beds each = 168 beds
-- 20 doctors across specializations
-- 100 admission records
-- 50 discharge records
-- 30 billing records
```

### 8.4 Node.js Tuning for Testing

```bash
# Increase event loop capacity
node --max-old-space-size=512 index.js

# Or with PM2 cluster mode (simulates production)
pm2 start index.js -i 4 --name hrms-api
```

### 8.5 MySQL Tuning for Testing

```sql
-- Check and optimize key settings
SHOW VARIABLES LIKE 'max_connections';        -- Should be >= 100
SHOW VARIABLES LIKE 'innodb_buffer_pool_size'; -- Should be ~50% of available RAM
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1;                -- Log queries > 1 second
```

---

## 9. Monitoring Tools

### 9.1 Monitoring Stack

```
┌─────────────────────────────────────────────────────────┐
│                  MONITORING DASHBOARD                    │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  Artillery    │  │   PM2 Web    │  │  Lighthouse  │  │
│  │  HTML Report  │  │  Dashboard   │  │  Report      │  │
│  │              │  │              │  │              │  │
│  │  • Latency   │  │  • CPU %     │  │  • LCP       │  │
│  │  • RPS       │  │  • Memory    │  │  • FID       │  │
│  │  • Errors    │  │  • Restarts  │  │  • TBT       │  │
│  │  • Scenarios │  │  • Loops/s   │  │  • Bundle    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  clinic.js   │  │  MySQL       │  │  Custom      │  │
│  │  Flame Graph │  │  Slow Log    │  │  /api/health │  │
│  │              │  │              │  │              │  │
│  │  • Hot paths │  │  • Slow Qs   │  │  • Pool      │  │
│  │  • GC pauses │  │  • Lock waits│  │  • Heap      │  │
│  │  • I/O waits │  │  • Full scans│  │  • Uptime    │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### 9.2 Custom Health Endpoint

Add to the backend for real-time monitoring during tests:

```javascript
// GET /api/health — Performance monitoring endpoint
app.get('/api/health', async (req, res) => {
    const mem = process.memoryUsage();
    let dbStatus = 'unknown';
    let dbConnections = 0;
    
    try {
        const [rows] = await db.query('SELECT 1 AS ok');
        dbStatus = rows[0].ok === 1 ? 'connected' : 'error';
        const [pool] = await db.query('SHOW STATUS LIKE "Threads_connected"');
        dbConnections = parseInt(pool[0]?.Value || 0);
    } catch (e) {
        dbStatus = 'disconnected';
    }
    
    res.json({
        status: 'ok',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        memory: {
            heapUsedMB: (mem.heapUsed / 1024 / 1024).toFixed(2),
            heapTotalMB: (mem.heapTotal / 1024 / 1024).toFixed(2),
            rssMB: (mem.rss / 1024 / 1024).toFixed(2),
        },
        database: {
            status: dbStatus,
            activeConnections: dbConnections,
            poolSize: 10,
        },
        nodejs: {
            version: process.version,
            pid: process.pid,
        },
    });
});
```

### 9.3 Monitoring During Test Execution

| Metric Source | How to Monitor | Frequency |
|---|---|---|
| Artillery metrics | Automatic in HTML report | Per-second during test |
| Node.js memory | Poll `GET /api/health` | Every 30 seconds |
| MySQL slow queries | Tail `slow_query_log` file | Real-time |
| PM2 dashboard | `pm2 monit` in terminal | Real-time |
| OS resources | Task Manager (Windows) / `top` (Linux) | Continuous |

---

## 10. Bottleneck Detection Strategy

### 10.1 Diagnostic Flowchart

```
START: p95 latency exceeds 500ms
        │
        ▼
┌───────────────────────┐     YES    ┌───────────────────────┐
│ Is Node.js CPU > 70%? │──────────▸ │ BOTTLENECK: CPU-bound │
└───────────┬───────────┘            │ • Run clinic flame    │
            │ NO                     │ • Check sync operations│
            ▼                        │ • Add PM2 cluster mode │
┌───────────────────────┐     YES    └───────────────────────┘
│ Is Event Loop Lag     │──────────▸ ┌───────────────────────┐
│ > 50ms?               │            │ BOTTLENECK: Blocking  │
└───────────┬───────────┘            │ • Find sync I/O calls │
            │ NO                     │ • Check bcrypt cost   │
            ▼                        │ • Move work to workers│
┌───────────────────────┐     YES    └───────────────────────┘
│ Is DB connection pool │──────────▸ ┌───────────────────────┐
│ at capacity (10/10)?  │            │ BOTTLENECK: Pool      │
└───────────┬───────────┘            │ • Increase pool to 25 │
            │ NO                     │ • Check query duration│
            ▼                        │ • Check conn release  │
┌───────────────────────┐     YES    └───────────────────────┘
│ Are there slow        │──────────▸ ┌───────────────────────┐
│ queries (> 1s)?       │            │ BOTTLENECK: Database  │
└───────────┬───────────┘            │ • Run EXPLAIN on query│
            │ NO                     │ • Add missing indexes │
            ▼                        │ • Optimize JOINs      │
┌───────────────────────┐     YES    └───────────────────────┘
│ Is heap memory        │──────────▸ ┌───────────────────────┐
│ growing linearly?     │            │ BOTTLENECK: Mem Leak  │
└───────────┬───────────┘            │ • Take heap snapshot  │
            │ NO                     │ • Check event handlers│
            ▼                        │ • Review closures     │
┌───────────────────────┐            └───────────────────────┘
│ Network latency or    │
│ client-side rendering │
│ issue — check frontend│
└───────────────────────┘
```

### 10.2 Database Query Analysis

Run `EXPLAIN` on the most complex queries:

```sql
-- Admissions listing (6-table JOIN — heaviest query)
EXPLAIN SELECT a.*, p.FNAME, p.LNAME, p.GENDER, r.RNAME, r.STATION, b.BEDNUM, d.DOCNAME
FROM tbladmitting a
LEFT JOIN tblpatient p ON a.CASENUM = p.CASENUM
LEFT JOIN tblroom r ON a.ROOMID = r.ROOMID
LEFT JOIN tblbed b ON a.BEDID = b.BEDID
LEFT JOIN tbldoctor d ON a.DOCID = d.DOCID
ORDER BY a.DATEADMIT DESC;

-- Discharge listing (5-table JOIN)
EXPLAIN SELECT d.*, p.FNAME, p.LNAME, r.RNAME, b.BEDNUM, a.DATEADMIT
FROM tbldischargesummary d
LEFT JOIN tblpatient p ON d.CASENUM = p.CASENUM
LEFT JOIN tbladmitting a ON d.ADMITTINGID = a.ADMITTINGID
LEFT JOIN tblroom r ON a.ROOMID = r.ROOMID
LEFT JOIN tblbed b ON a.BEDID = b.BEDID
ORDER BY d.DISCHARGEDDATE DESC;

-- Admitted patients report (4-table JOIN with WHERE filter)
EXPLAIN SELECT p.CASENUM, p.FNAME, p.LNAME, a.DATEADMIT, d.DOCNAME, r.RNAME
FROM tblpatient p
JOIN tbladmitting a ON p.CASENUM = a.CASENUM
JOIN tblroom r ON a.ROOMID = r.ROOMID
JOIN tbldoctor d ON a.DOCID = d.DOCID
WHERE p.ADMITTED = 1
ORDER BY a.DATEADMIT DESC;
```

### 10.3 Recommended Index Additions

Based on query analysis, the following indexes are likely missing:

```sql
-- High-impact indexes for JOIN performance
ALTER TABLE tbladmitting ADD INDEX idx_casenum (CASENUM);
ALTER TABLE tbladmitting ADD INDEX idx_dateadmit (DATEADMIT);
ALTER TABLE tbldischargesummary ADD INDEX idx_discharge_date (DISCHARGEDDATE);
ALTER TABLE tblpatient ADD INDEX idx_admitted (ADMITTED);
ALTER TABLE tblbed ADD INDEX idx_status (STATUS);
ALTER TABLE tblmedication ADD INDEX idx_med_casenum (CASENUM);
```

### 10.4 Common Bottleneck Remediation

| Bottleneck | Symptom | Fix | Effort |
|---|---|---|---|
| **Full table scans** | Slow queries on patient/admission listing | Add indexes (see above) | 🟢 Low |
| **Connection pool exhaustion** | Timeouts on concurrent requests | Increase `connectionLimit` from 10 to 25 | 🟢 Low |
| **Single-process Node.js** | CPU maxed at ~100% on 1 core | Use PM2 cluster mode (`pm2 start -i 4`) | 🟢 Low |
| **No query result caching** | Same data re-fetched on every request | Add Redis cache for `/api/rooms`, `/api/doctors` | 🟡 Medium |
| **Unbounded result sets** | `GET /api/patients` returns ALL rows | Add `LIMIT/OFFSET` pagination | 🟡 Medium |
| **Blocking bcrypt** | Event loop lag during login under load | Use `bcrypt.hash` async (already async with bcryptjs) | 🟢 Low |
| **Large admission JOIN** | Slow with 10K+ admission records | Add covering index on tbladmitting | 🟢 Low |

---

## 11. Performance Acceptance Criteria

### 11.1 Pass/Fail Criteria Matrix

| Criterion ID | Metric | Threshold | Test Type | Verdict |
|---|---|---|---|---|
| PAC-01 | p50 latency (all endpoints) | ≤ 200ms at 50 users | Load Test | ☐ Pass / ☐ Fail |
| PAC-02 | p95 latency (all endpoints) | ≤ 500ms at 50 users | Load Test | ☐ Pass / ☐ Fail |
| PAC-03 | p99 latency (all endpoints) | ≤ 1000ms at 50 users | Load Test | ☐ Pass / ☐ Fail |
| PAC-04 | Error rate at target load | < 0.1% at 50 users | Load Test | ☐ Pass / ☐ Fail |
| PAC-05 | Throughput at target load | ≥ 100 req/sec | Load Test | ☐ Pass / ☐ Fail |
| PAC-06 | Transaction success rate | 100% for admit/discharge | Transaction Test | ☐ Pass / ☐ Fail |
| PAC-07 | Breaking point | ≥ 75 users before first error | Stress Test | ☐ Pass / ☐ Fail |
| PAC-08 | Spike recovery time | < 30 seconds to baseline | Spike Test | ☐ Pass / ☐ Fail |
| PAC-09 | 8-hour heap stability | < 1.3× growth from hour 1 | Endurance Test | ☐ Pass / ☐ Fail |
| PAC-10 | 8-hour latency stability | < 1.5× drift from hour 1 | Endurance Test | ☐ Pass / ☐ Fail |
| PAC-11 | Connection pool (endurance) | No leaks after 8 hours | Endurance Test | ☐ Pass / ☐ Fail |
| PAC-12 | Lighthouse Performance Score | ≥ 90/100 | Frontend Audit | ☐ Pass / ☐ Fail |
| PAC-13 | LCP (Largest Contentful Paint) | ≤ 2.5s | Frontend Audit | ☐ Pass / ☐ Fail |
| PAC-14 | JS bundle size (gzipped) | ≤ 500KB | Build Analysis | ☐ Pass / ☐ Fail |

### 11.2 Go/No-Go Decision

| Outcome | Condition |
|---|---|
| ✅ **GO** | All PAC-01 through PAC-08 pass (core criteria) |
| 🟡 **CONDITIONAL GO** | PAC-01 through PAC-06 pass, but PAC-07 or PAC-08 fail with documented remediation plan |
| 🔴 **NO-GO** | Any of PAC-01 through PAC-06 fail |

### 11.3 Test Execution Schedule

| Test Type | Duration | When to Run | Frequency |
|---|---|---|---|
| Load Test (Baseline + Target) | ~30 min | Before every release | Per release |
| Stress Test | ~35 min | Before major releases | Quarterly |
| Spike Test | ~15 min | Before major releases | Quarterly |
| Endurance Test | 8 hours | Before production launch | Once + after major changes |
| Lighthouse Audit | ~2 min | During development | Weekly |

### 11.4 Results Documentation Template

```markdown
## Performance Test Results — [DATE]

| Metric           | Target   | Actual   | Status |
|------------------|----------|----------|--------|
| p50 Latency      | ≤ 200ms  |   ___ms  | ☐      |
| p95 Latency      | ≤ 500ms  |   ___ms  | ☐      |
| p99 Latency      | ≤ 1000ms |   ___ms  | ☐      |
| Error Rate       | < 0.1%   |   ___%   | ☐      |
| RPS (throughput)  | ≥ 100    |   ___    | ☐      |
| Breaking Point   | ≥ 75     |   ___    | ☐      |
| Heap (8hr delta) | < 1.3×   |   ___×   | ☐      |
| Lighthouse Score | ≥ 90     |   ___    | ☐      |

### Bottlenecks Identified:
1. ___
2. ___

### Remediation Actions:
1. ___
2. ___

### Verdict: ✅ GO / 🟡 CONDITIONAL / 🔴 NO-GO
```

---

> [!IMPORTANT]
> **Pre-Test Checklist:**
> - [ ] Test database seeded with realistic data volume (≥1000 patients, ≥100 admissions)
> - [ ] Backend running in production-like configuration (not `--inspect` or debug mode)
> - [ ] No other resource-intensive processes on test machine
> - [ ] MySQL slow query log enabled
> - [ ] Artillery / k6 installed and verified
> - [ ] Health endpoint (`/api/health`) deployed and accessible

> [!WARNING]
> **Never run load tests against the production database.** Always use `hospitaldb_test` with seeded data. Transactional tests (admission, discharge) will create/modify real records — use a disposable dataset.

---

*End of Document — PTP-HRMS-2026-001 v1.0*
