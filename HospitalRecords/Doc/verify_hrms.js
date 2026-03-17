/**
 * HRMS Automated Functional Test Suite
 * Based on QA-HRMS-2026-001 v1.0
 * Sequential Execution
 */

const BASE_URL = 'http://127.0.0.1:5000/api';

async function runTests() {
    console.log("==================================================");
    console.log("HRMS AUTOMATED TEST SUITE - " + new Date().toLocaleString());
    console.log("==================================================\n");

    let stats = { passed: 0, failed: 0 };
    let testUser = null;
    let testPatient = null;
    let testRoom = null;
    let testBed = null;
    let testAdmit = null;
    let testDoc = null;

    async function execute(name, fn) {
        try {
            console.log(`[RUNNING] ${name}...`);
            await fn();
            console.log(`[PASSED]  ${name}\n`);
            stats.passed++;
        } catch (e) {
            console.log(`[FAILED]  ${name}`);
            console.log(`          Error: ${e.message}`);
            stats.failed++;
            // Don't exit, try next tests if they don't depend on this
        }
    }

    // AUTH
    await execute("AUTH-F-001: Valid login", async () => {
        const res = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: 'Admin', password: 'admin' })
        });
        const data = await res.json();
        if (!data.success) throw new Error("Login failed: " + (data.message || "Unknown error"));
        testUser = data.user;
        console.log(`          Staff: ${testUser.name} (${testUser.type})`);
    });

    // PATIENTS
    await execute("PAT-F-001: List all patients", async () => {
        const res = await fetch(`${BASE_URL}/patients`);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error("Invalid response format");
        console.log(`          Patient Count: ${data.length}`);
    });

    await execute("PAT-F-002: Register new patient", async () => {
        const payload = {
            FNAME: "Auto", LNAME: "Tester", MNAME: "X", GENDER: "Male",
            DBIRTH: "2000-01-01", PADD: "Testing Lab", CIVILSTATUS: "Single", PHILHEALTH: 1
        };
        const res = await fetch(`${BASE_URL}/patients`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!data.success) throw new Error("Registration failed");
        testPatient = { CASENUM: data.id, ...payload };
        console.log(`          Registered Case: ${data.id}`);
    });

    // ROOMS
    await execute("ROOM-F-001: List rooms", async () => {
        const res = await fetch(`${BASE_URL}/rooms`);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error("Invalid response format");
        console.log(`          Room Count: ${data.length}`);
    });

    await execute("ROOM-F-002: Create room and beds", async () => {
        const res = await fetch(`${BASE_URL}/rooms`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                RNAME: "QA-UNIT-" + Date.now().toString().slice(-4),
                RBEDNUM: 2, ROOMTYPE: "Ward", STATION: "Station 1", RPRICE: 750,
                DIAGNOSIS: "", DOCTOR: ""
            })
        });
        const data = await res.json();
        if (!data.success) throw new Error("Room creation failed");
        testRoom = { ROOMID: data.id };
        
        const bedsRes = await fetch(`${BASE_URL}/beds`);
        const beds = await bedsRes.json();
        testBed = beds.find(b => b.ROOMID === testRoom.ROOMID && b.STATUS === 'Available');
        if (!testBed) throw new Error("Failed to find available bed in new room");
        console.log(`          Room ${testRoom.ROOMID} / Bed ${testBed.BEDID} created`);
    });

    // DOCTORS
    await execute("DOC-F-001: List physicians", async () => {
        const res = await fetch(`${BASE_URL}/doctors`);
        const data = await res.json();
        testDoc = data[0];
        if (!testDoc) throw new Error("No doctors in system");
        console.log(`          Attending: ${testDoc.DOCNAME}`);
    });

    // ADMITTING
    await execute("ADM-F-002: Admit patient", async () => {
        if (!testPatient || !testBed || !testDoc) throw new Error("Prerequisites missing");
        const res = await fetch(`${BASE_URL}/admitting`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                CASENUM: testPatient.CASENUM,
                ROOMID: testBed.ROOMID,
                BEDID: testBed.BEDID,
                DOCID: testDoc.DOCID,
                ADMITTINGDIAGNOSIS: "Automated verification",
                USERID: testUser.user_id
            })
        });
        const data = await res.json();
        if (!data.success) throw new Error("Admission failed: " + JSON.stringify(data));
        
        // Verify bed status
        const bedsRes = await fetch(`${BASE_URL}/beds`);
        const beds = await bedsRes.json();
        const b = beds.find(x => x.BEDID === testBed.BEDID);
        if (b.STATUS !== 'NotAvailable') throw new Error("Bed status not updated");
        console.log(`          Admission successful, Bed locked`);
    });

    // DISCHARGE
    await execute("DIS-F-002: Discharge patient", async () => {
        if (!testPatient) throw new Error("Prerequisites missing");
        
        const admitList = await fetch(`${BASE_URL}/admitting`);
        const admits = await admitList.json();
        const activeAdmit = admits.find(a => a.CASENUM === testPatient.CASENUM);
        if (!activeAdmit) throw new Error("Active admission not found");

        const res = await fetch(`${BASE_URL}/discharge`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                CASENUM: testPatient.CASENUM,
                ADMITTINGID: activeAdmit.ADMITTINGID,
                FINALDIAGNOSIS: "Verified Healthy",
                ICD_RUVCODE: "Z01",
                DISPOSISTION: "Discharge",
                RESULT: "Recovered",
                DISCHARGEDDATE: new Date().toISOString().split('T')[0]
            })
        });
        const data = await res.json();
        if (!data.success) throw new Error("Discharge failed");

        // Verify bed release
        const bedsRes = await fetch(`${BASE_URL}/beds`);
        const beds = await bedsRes.json();
        const b = beds.find(x => x.BEDID === testBed.BEDID);
        if (b.STATUS !== 'Available') throw new Error("Bed not released");
        console.log(`          Discharge successful, Bed released`);
    });

    // BILLING
    await execute("BILL-F-002: Create billing", async () => {
        if (!testPatient) throw new Error("Prerequisites missing");
        const res = await fetch(`${BASE_URL}/billing`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                CASENUM: testPatient.CASENUM,
                NUMDAYS: 1, MEDICINERF: 1000, LAB: 500, PROFESSIONALFEE: 1500, OTHERFEE: 0, TOTAL: 3500
            })
        });
        const data = await res.json();
        if (!data.success) throw new Error("Billing creation failed");
        console.log(`          Invoice generated for Case ${testPatient.CASENUM}`);
    });
    
    // REPORTS
    await execute("RPT-F-001: Admitted Report", async () => {
        const res = await fetch(`${BASE_URL}/report/admitted`);
        const data = await res.json();
        console.log(`          Admitted Count: ${data.length}`);
    });

    // AUDIT
    await execute("AUD-F-001: Audit Trail", async () => {
        const res = await fetch(`${BASE_URL}/audit`);
        const data = await res.json();
        console.log(`          Latest Action: ${data[0]?.ACTION}`);
    });

    console.log("\n==================================================");
    console.log(`TEST SUMMARY: ${stats.passed} PASSED, ${stats.failed} FAILED`);
    console.log("==================================================");
}

runTests();
