import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';

import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Admissions from './pages/Admissions';
import Rooms from './pages/Rooms';
import Physicians from './pages/Physicians';
import Diagnosis from './pages/Diagnosis';
import ManageUsers from './pages/ManageUsers';
import Discharge from './pages/Discharge';
import Report from './pages/Report';
import Stations from './pages/Stations';
import AuditLogs from './pages/AuditLogs';

import './index.css';

/* ─── NEWBORNS PAGE ───────────────────────────────────────── */
const Newborns = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ CASENUM: '', CNAME: '', CSEX: 'Male', DBIRTH: '', TIMEBIRTH: '', TYPOFBIRTH: 'Normal', WEIGHTBIRTH: '', DOCID: '' });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const load = () => {
    setLoading(true);
    fetch('http://localhost:5000/api/newborn').then(r => r.json()).then(setData).finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
    fetch('http://localhost:5000/api/doctors').then(r => r.json()).then(setDoctors);
  }, []);

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    const res = await fetch('http://localhost:5000/api/newborn', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    if (res.ok) { setMsg('✅ Newborn record saved!'); setShowForm(false); load(); }
    else { const d = await res.json(); setMsg('❌ ' + d.error); }
    setSaving(false);
  };

  return (
    <div>
      {msg && <div className={`alert ${msg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}
      <div className="action-bar">
        <button className="btn btn-teal" onClick={() => { setShowForm(true); setMsg(''); }}>＋ New Newborn Record</button>
        <button className="btn" onClick={load}>↻ Refresh</button>
      </div>

      {showForm && (
        <div className="form-overlay">
          <div className="form-box">
            <div className="form-header">
              <div><div className="form-title">👶 Newborn Record</div><div className="form-subtitle">Register a new delivery record</div></div>
              <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setShowForm(false)}>✕</button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-body">
                <div className="form-grid">
                  <div className="form-group"><label>Patient Case No.</label><input value={form.CASENUM} onChange={e => setForm({ ...form, CASENUM: e.target.value })} placeholder="Mother's case no." /></div>
                  <div className="form-group"><label>Child Name *</label><input required value={form.CNAME} onChange={e => setForm({ ...form, CNAME: e.target.value })} placeholder="Full name of child" /></div>
                  <div className="form-group"><label>Sex</label><select value={form.CSEX} onChange={e => setForm({ ...form, CSEX: e.target.value })}><option>Male</option><option>Female</option></select></div>
                  <div className="form-group"><label>Date of Birth *</label><input type="date" required value={form.DBIRTH} onChange={e => setForm({ ...form, DBIRTH: e.target.value })} /></div>
                  <div className="form-group"><label>Time of Birth</label><input type="time" value={form.TIMEBIRTH} onChange={e => setForm({ ...form, TIMEBIRTH: e.target.value })} /></div>
                  <div className="form-group"><label>Type of Birth</label><select value={form.TYPOFBIRTH} onChange={e => setForm({ ...form, TYPOFBIRTH: e.target.value })}><option>Normal</option><option>Caesarean</option><option>Forceps</option></select></div>
                  <div className="form-group"><label>Birth Weight (kg)</label><input type="number" step="0.01" value={form.WEIGHTBIRTH} onChange={e => setForm({ ...form, WEIGHTBIRTH: e.target.value })} placeholder="e.g. 3.2" /></div>
                  <div className="form-group"><label>Attending Physician</label>
                    <select value={form.DOCID} onChange={e => setForm({ ...form, DOCID: e.target.value })}>
                      <option value="">-- Select --</option>
                      {doctors.map(d => <option key={d.DOCID} value={d.DOCID}>{d.DOCNAME}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-teal" disabled={saving}>{saving ? 'Saving...' : '💾 Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-wrapper">
        <table>
          <thead><tr><th>ID</th><th>Child Name</th><th>Sex</th><th>Date of Birth</th><th>Time</th><th>Type of Birth</th><th>Weight (kg)</th><th>Physician</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="8" className="loading-cell"><span className="spinner" />Loading...</td></tr>
              : data.length === 0 ? <tr><td colSpan="8" className="loading-cell">No newborn records found.</td></tr>
                : data.map(d => (
                  <tr key={d.NEWBORNID}>
                    <td>{d.NEWBORNID}</td><td><strong>{d.CNAME}</strong></td><td>{d.CSEX}</td>
                    <td>{new Date(d.DBIRTH).toLocaleDateString()}</td>
                    <td>{d.TIMEBIRTH}</td><td>{d.TYPOFBIRTH}</td><td>{d.WEIGHTBIRTH}</td><td>{d.DOCNAME || '—'}</td>
                  </tr>
                ))}
          </tbody>
        </table>
        <div className="table-footer">Total: {data.length} records</div>
      </div>
    </div>
  );
};

/* ─── BILLING PAGE ─────────────────────────────────────────── */
const Billing = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ CASENUM: '', NUMDAYS: 1, MEDICINERF: 0, LAB: 0, PROFESSIONALFEE: 0, OTHERFEE: 0, TOTAL: 0 });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const calcTotal = (f) => {
    const t = parseFloat(f.NUMDAYS || 0) * 500 + parseFloat(f.MEDICINERF || 0) + parseFloat(f.LAB || 0) + parseFloat(f.PROFESSIONALFEE || 0) + parseFloat(f.OTHERFEE || 0);
    return { ...f, TOTAL: t.toFixed(2) };
  };
  const setField = (k, v) => setForm(f => calcTotal({ ...f, [k]: v }));

  const load = () => {
    setLoading(true);
    fetch('http://localhost:5000/api/billing').then(r => r.json()).then(setData).finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
    fetch('http://localhost:5000/api/patients').then(r => r.json()).then(d => setPatients(d.filter(p => p.ADMITTED === 0)));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    const res = await fetch('http://localhost:5000/api/billing', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    if (res.ok) { setMsg('✅ Billing record saved!'); setShowForm(false); load(); }
    else setMsg('❌ Error saving billing.');
    setSaving(false);
  };

  const total = data.reduce((s, d) => s + parseFloat(d.TOTAL || 0), 0);

  const exportCSV = () => {
    if (data.length === 0) return alert('No billing data to export');
    
    let csvContent = "Bill ID,Case No.,Patient Name,Days,Medicine,Lab,Prof. Fee,Total\n";
    data.forEach(d => {
        csvContent += `${d.BILLINGID},${d.CASENUM},"${d.FNAME} ${d.LNAME}",${d.NUMDAYS},${parseFloat(d.MEDICINERF || 0).toFixed(2)},${parseFloat(d.LAB || 0).toFixed(2)},${parseFloat(d.PROFESSIONALFEE || 0).toFixed(2)},${parseFloat(d.TOTAL || 0).toFixed(2)}\n`;
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Billing_Report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      {msg && <div className={`alert ${msg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}
      <div className="action-bar">
        <button className="btn btn-teal" onClick={() => { setShowForm(true); setMsg(''); }}>＋ New Billing Entry</button>
        <button className="btn" onClick={load}>↻ Refresh</button>
        <button className="btn btn-teal" style={{ background: '#0D9488' }} onClick={exportCSV}>📥 Export to CSV</button>
        <div style={{ marginLeft: 'auto', padding: '8px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }}>
          Total Revenue: <strong style={{ color: 'var(--teal)' }}>₱{total.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong>
        </div>
      </div>

      {showForm && (
        <div className="form-overlay">
          <div className="form-box">
            <div className="form-header">
              <div><div className="form-title">💰 New Billing Entry</div><div className="form-subtitle">Create a billing record for a patient</div></div>
              <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setShowForm(false)}>✕</button>
            </div>
            <form onSubmit={handleSave}>
              <div className="form-body">
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label>Patient (Case No.) *</label>
                    <select required value={form.CASENUM} onChange={e => setField('CASENUM', e.target.value)}>
                      <option value="">-- Select Patient --</option>
                      {patients.map(p => <option key={p.CASENUM} value={p.CASENUM}>{p.CASENUM} — {p.FNAME} {p.LNAME}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label>No. of Days</label><input type="number" min="1" value={form.NUMDAYS} onChange={e => setField('NUMDAYS', e.target.value)} /></div>
                  <div className="form-group"><label>Medicine Fee (₱)</label><input type="number" step="0.01" min="0" value={form.MEDICINERF} onChange={e => setField('MEDICINERF', e.target.value)} /></div>
                  <div className="form-group"><label>Laboratory Fee (₱)</label><input type="number" step="0.01" min="0" value={form.LAB} onChange={e => setField('LAB', e.target.value)} /></div>
                  <div className="form-group"><label>Professional Fee (₱)</label><input type="number" step="0.01" min="0" value={form.PROFESSIONALFEE} onChange={e => setField('PROFESSIONALFEE', e.target.value)} /></div>
                  <div className="form-group"><label>Other Fees (₱)</label><input type="number" step="0.01" min="0" value={form.OTHERFEE} onChange={e => setField('OTHERFEE', e.target.value)} /></div>
                  <div className="form-group full-width">
                    <label>Total Amount (₱)</label>
                    <input disabled value={`₱${parseFloat(form.TOTAL).toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                      style={{ fontWeight: '700', fontSize: '15px', color: 'var(--teal)', background: '#F0FFF4' }} />
                  </div>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-teal" disabled={saving}>{saving ? 'Saving...' : '💾 Save Billing'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-wrapper">
        <table>
          <thead><tr><th>Bill ID</th><th>Case No.</th><th>Patient Name</th><th>Days</th><th>Medicine</th><th>Lab</th><th>Prof. Fee</th><th>Total</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="8" className="loading-cell"><span className="spinner" />Loading...</td></tr>
              : data.length === 0 ? <tr><td colSpan="8" className="loading-cell">No billing records found.</td></tr>
                : data.map(d => (
                  <tr key={d.BILLINGID}>
                    <td>{d.BILLINGID}</td>
                    <td>{d.CASENUM}</td>
                    <td><strong>{d.FNAME} {d.LNAME}</strong></td>
                    <td>{d.NUMDAYS}</td>
                    <td>₱{parseFloat(d.MEDICINERF || 0).toLocaleString()}</td>
                    <td>₱{parseFloat(d.LAB || 0).toLocaleString()}</td>
                    <td>₱{parseFloat(d.PROFESSIONALFEE || 0).toLocaleString()}</td>
                    <td><strong style={{ color: 'var(--teal)' }}>₱{parseFloat(d.TOTAL || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong></td>
                  </tr>
                ))}
          </tbody>
        </table>
        <div className="table-footer">Total: {data.length} billing records</div>
      </div>
    </div>
  );
};

/* ─── APP ROOT ──────────────────────────────────────────────── */
function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route element={<Layout user={user} onLogout={() => setUser(null)} />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/rooms-beds" element={<Rooms />} />
          <Route path="/physicians" element={<Physicians />} />
          <Route path="/newborns" element={<Newborns />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/diagnosis" element={<Diagnosis />} />
          <Route path="/discharge" element={<Discharge />} />
          <Route path="/manage-users" element={<ManageUsers />} />
          <Route path="/report" element={<Report />} />
          <Route path="/stations" element={<Stations />} />
          <Route path="/audit" element={<AuditLogs />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
