require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ==========================================
// 1. AUTH
// ==========================================
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [rows] = await db.query(
            'SELECT * FROM user WHERE user_name = ? AND pass = SHA1(?)',
            [username, password]
        );
        if (rows.length > 0) {
            res.json({ success: true, user: rows[0] });
        } else {
            res.status(401).json({ success: false, message: 'Invalid username or password' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ==========================================
// 2. USERS (Manage User)
// ==========================================
app.get('/api/users', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT user_id, name, user_name, type FROM user');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/users', async (req, res) => {
    const { name, user_name, pass, type } = req.body;
    try {
        await db.query(
            'INSERT INTO user (name, user_name, pass, type) VALUES (?, ?, SHA1(?), ?)',
            [name, user_name, pass, type]
        );
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/users/:id', async (req, res) => {
    const { name, user_name, pass, type } = req.body;
    try {
        await db.query(
            'UPDATE user SET name=?, user_name=?, pass=SHA1(?), type=? WHERE user_id=?',
            [name, user_name, pass, type, req.params.id]
        );
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/users/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM user WHERE user_id=?', [req.params.id]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// 3. PATIENTS
// ==========================================
app.get('/api/patients', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tblpatient ORDER BY CASENUM DESC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/patients', async (req, res) => {
    try {
        const [result] = await db.query('INSERT INTO tblpatient SET ?', [req.body]);
        await db.query('INSERT INTO tblauditlog (USER_NAME, ACTION) VALUES (?, ?)', ['System', `Registered new patient: ${req.body.FNAME} ${req.body.LNAME}`]);
        res.json({ success: true, id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/patients/:id', async (req, res) => {
    try {
        await db.query('UPDATE tblpatient SET ? WHERE CASENUM=?', [req.body, req.params.id]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/patients/:id/history', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT a.ADMITTINGDIAGNOSIS, ds.OTHERDIAGNOSIS, ds.FINALDIAGNOSIS, ds.DISCHARGEDDATE
            FROM tbladmitting a
            LEFT JOIN tbldischargesummary ds ON a.ADMITTINGID = ds.ADMITTINGID
            WHERE a.CASENUM = ?
            ORDER BY a.DATEADMIT DESC
        `, [req.params.id]);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// 4. ADMITTING / ER
// ==========================================
app.get('/api/admitting', async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT a.*, p.FNAME, p.LNAME, p.GENDER, r.RNAME, r.STATION, b.BEDNUM, d.DOCNAME
      FROM tbladmitting a
      LEFT JOIN tblpatient p ON a.CASENUM = p.CASENUM
      LEFT JOIN tblroom r ON a.ROOMID = r.ROOMID
      LEFT JOIN tblbed b ON a.BEDID = b.BEDID
      LEFT JOIN tbldoctor d ON a.DOCID = d.DOCID
      ORDER BY a.DATEADMIT DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/admitting', async (req, res) => {
    const { CASENUM, ROOMID, BEDID, DOCID, ADMITTINGDIAGNOSIS, USERID } = req.body;
    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();
        await conn.query(
            'INSERT INTO tbladmitting (CASENUM, ROOMID, BEDID, DATEADMIT, DOCID, ADMITTINGDIAGNOSIS, ADMITTINGSTATUS, USERID) VALUES (?,?,?,NOW(),?,?,1,?)',
            [CASENUM, ROOMID, BEDID, DOCID, ADMITTINGDIAGNOSIS, USERID || 0]
        );
        await conn.query("UPDATE tblbed SET STATUS='NotAvailable' WHERE BEDID=?", [BEDID]);
        await conn.query('UPDATE tblpatient SET ADMITTED=1 WHERE CASENUM=?', [CASENUM]);
        await conn.query('INSERT INTO tblauditlog (USER_NAME, ACTION) VALUES (?, ?)', ['System', `Admitted patient case #${CASENUM}`]);
        await conn.commit();
        res.json({ success: true });
    } catch (err) {
        await conn.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        conn.release();
    }
});

// ==========================================
// 5. ROOMS
// ==========================================
app.get('/api/rooms', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tblroom ORDER BY ROOMID');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/rooms', async (req, res) => {
    const { RNAME, RBEDNUM, DIAGNOSIS, STATION, DOCTOR, ROOMTYPE, RPRICE } = req.body;
    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();
        const [result] = await conn.query(
            'INSERT INTO tblroom (RNAME, RBEDNUM, DIAGNOSIS, STATION, DOCTOR, ROOMTYPE, RPRICE) VALUES (?,?,?,?,?,?,?)',
            [RNAME, RBEDNUM, DIAGNOSIS, STATION, DOCTOR, ROOMTYPE, RPRICE]
        );
        const roomId = result.insertId;
        for (let i = 1; i <= RBEDNUM; i++) {
            await conn.query("INSERT INTO tblbed (BEDNUM, STATUS, ROOMID) VALUES (?, 'Available', ?)", [i, roomId]);
        }
        await conn.commit();
        res.json({ success: true, id: roomId });
    } catch (err) {
        await conn.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        conn.release();
    }
});

app.put('/api/rooms/:id', async (req, res) => {
    try {
        await db.query('UPDATE tblroom SET ? WHERE ROOMID=?', [req.body, req.params.id]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/rooms/:id', async (req, res) => {
    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();
        await conn.query('DELETE FROM tblbed WHERE ROOMID=?', [req.params.id]);
        await conn.query('DELETE FROM tblroom WHERE ROOMID=?', [req.params.id]);
        await conn.commit();
        res.json({ success: true });
    } catch (err) {
        await conn.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        conn.release();
    }
});

// ==========================================
// 6. BEDS
// ==========================================
app.get('/api/beds', async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT b.*, r.RNAME, r.ROOMTYPE, r.STATION 
      FROM tblbed b LEFT JOIN tblroom r ON b.ROOMID = r.ROOMID
      ORDER BY b.ROOMID, b.BEDNUM
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// 7. DOCTORS / PHYSICIANS
// ==========================================
app.get('/api/doctors', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tbldoctor ORDER BY DOCNAME');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/doctors', async (req, res) => {
    const { DOCNAME, DOCFIELDS, CONTACTNUM } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO tbldoctor (DOCNAME, DOCFIELDS, CONTACTNUM) VALUES (?,?,?)',
            [DOCNAME, DOCFIELDS, CONTACTNUM]
        );
        res.json({ success: true, id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/doctors/:id', async (req, res) => {
    const { DOCNAME, DOCFIELDS, CONTACTNUM } = req.body;
    try {
        await db.query(
            'UPDATE tbldoctor SET DOCNAME=?, DOCFIELDS=?, CONTACTNUM=? WHERE DOCID=?',
            [DOCNAME, DOCFIELDS, CONTACTNUM, req.params.id]
        );
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/doctors/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM tbldoctor WHERE DOCID=?', [req.params.id]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// 8. DIAGNOSIS
// ==========================================
app.get('/api/diagnosis', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tbldiagnosis');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/diagnosis', async (req, res) => {
    const { DIAGNOSIS, DESCRIPTION } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO tbldiagnosis (DIAGNOSIS, DESCRIPTION) VALUES (?,?)',
            [DIAGNOSIS, DESCRIPTION]
        );
        res.json({ success: true, id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/diagnosis/:id', async (req, res) => {
    const { DIAGNOSIS, DESCRIPTION } = req.body;
    try {
        await db.query(
            'UPDATE tbldiagnosis SET DIAGNOSIS=?, DESCRIPTION=? WHERE DIAGNOSISID=?',
            [DIAGNOSIS, DESCRIPTION, req.params.id]
        );
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// 9. DISCHARGE SUMMARY
// ==========================================
app.get('/api/discharge', async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT d.*, p.FNAME, p.LNAME, r.RNAME, b.BEDNUM, a.DATEADMIT
      FROM tbldischargesummary d
      LEFT JOIN tblpatient p ON d.CASENUM = p.CASENUM
      LEFT JOIN tbladmitting a ON d.ADMITTINGID = a.ADMITTINGID
      LEFT JOIN tblroom r ON a.ROOMID = r.ROOMID
      LEFT JOIN tblbed b ON a.BEDID = b.BEDID
      ORDER BY d.DISCHARGEDDATE DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/discharge', async (req, res) => {
    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();
        await conn.query('INSERT INTO tbldischargesummary SET ?', [req.body]);
        // Mark patient as not admitted, free the bed
        await conn.query('UPDATE tblpatient SET ADMITTED=0 WHERE CASENUM=?', [req.body.CASENUM]);
        if (req.body.ADMITTINGID) {
            const [admit] = await conn.query('SELECT BEDID FROM tbladmitting WHERE ADMITTINGID=?', [req.body.ADMITTINGID]);
            if (admit.length > 0) {
                await conn.query("UPDATE tblbed SET STATUS='Available' WHERE BEDID=?", [admit[0].BEDID]);
            }
        }
        await conn.query('INSERT INTO tblauditlog (USER_NAME, ACTION) VALUES (?, ?)', ['System', `Discharged patient case #${req.body.CASENUM}`]);
        await conn.commit();
        res.json({ success: true });
    } catch (err) {
        await conn.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        conn.release();
    }
});

// ==========================================
// 10. BILLING
// ==========================================
app.get('/api/billing', async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT b.*, p.FNAME, p.LNAME 
      FROM tblbiling b
      LEFT JOIN tblpatient p ON b.CASENUM = p.CASENUM
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/billing', async (req, res) => {
    const { CASENUM, NUMDAYS, MEDICINERF, LAB, PROFESSIONALFEE, OTHERFEE, TOTAL } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO tblbiling (CASENUM, NUMDAYS, MEDICINERF, LAB, PROFESSIONALFEE, TOTAL) VALUES (?,?,?,?,?,?)',
            [CASENUM, NUMDAYS, MEDICINERF, LAB, PROFESSIONALFEE, TOTAL]
        );
        res.json({ success: true, id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// 11. NEWBORN
// ==========================================
app.get('/api/newborn', async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT n.*, d.DOCNAME FROM tblnewborn n
      LEFT JOIN tbldoctor d ON n.DOCID = d.DOCID
      ORDER BY n.DBIRTH DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/newborn', async (req, res) => {
    try {
        const [result] = await db.query('INSERT INTO tblnewborn SET ?', [req.body]);
        res.json({ success: true, id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// 12. REPORTS (frmInventory equivalent)
// ==========================================
app.get('/api/report/admitted', async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT p.CASENUM, p.FNAME, p.LNAME, p.MNAME, p.GENDER,
             a.DATEADMIT, a.ADMITTINGDIAGNOSIS, d.DOCNAME, r.RNAME
      FROM tblpatient p
      JOIN tbladmitting a ON p.CASENUM = a.CASENUM
      JOIN tblroom r ON a.ROOMID = r.ROOMID
      JOIN tbldoctor d ON a.DOCID = d.DOCID
      WHERE p.ADMITTED = 1
      ORDER BY a.DATEADMIT DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/report/discharged', async (req, res) => {
    try {
        const [rows] = await db.query(`
      SELECT p.CASENUM, p.FNAME, p.LNAME, p.MNAME, p.GENDER,
             ds.DISCHARGEDDATE, ds.FINALDIAGNOSIS, ds.ICD_RUVCODE, ds.DISPOSISTION, ds.RESULT
      FROM tblpatient p
      JOIN tbladmitting a ON p.CASENUM = a.CASENUM
      JOIN tbldischargesummary ds ON a.ADMITTINGID = ds.ADMITTINGID
      ORDER BY ds.DISCHARGEDDATE DESC
    `);
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// 13. STATIONS
// ==========================================
app.get('/api/stations', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tblstation ORDER BY STATION_NAME');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/stations', async (req, res) => {
    try {
        const [result] = await db.query('INSERT INTO tblstation (STATION_NAME) VALUES (?)', [req.body.STATION_NAME]);
        res.json({ success: true, id: result.insertId });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/stations/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM tblstation WHERE STATIONID=?', [req.params.id]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// 14. AUDIT LOGS
// ==========================================
app.get('/api/audit', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM tblauditlog ORDER BY TIMESTAMP DESC LIMIT 100');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/audit', async (req, res) => {
    const { USER_NAME, ACTION } = req.body;
    try {
        await db.query('INSERT INTO tblauditlog (USER_NAME, ACTION) VALUES (?, ?)', [USER_NAME, ACTION]);
        res.json({ success: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==========================================
// START SERVER
// ==========================================
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
