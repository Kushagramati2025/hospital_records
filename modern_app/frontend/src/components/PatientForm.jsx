import { useState, useEffect } from 'react';

const PatientForm = ({ onClose, onSuccess, patient }) => {
    const [formData, setFormData] = useState(() => {
        if (patient) {
            return {
                ...patient,
                DBIRTH: patient.DBIRTH ? new Date(patient.DBIRTH).toISOString().split('T')[0] : ''
            };
        }
        return {
            FNAME: '', LNAME: '', MNAME: '', PADD: '', TELNO: '', GENDER: 'Male', DBIRTH: '', CIVILSTATUS: 'Single', BIRTHPLACE: '', NATIONALITY: '', RELIGION: '', OCCUPATION: '', FATHER: '', FATHERADD: '', FATHERTEL: '', MOTHER: '', MOTHERADD: '', MOTHERTEL: '', SPOUSE: '', SPOUSEADD: '', SPOUSETEL: '', HOPITALIZATIONPLAN: '', HEALTHINSURANCE: '', PHILHEALTH: 0
        };
    });
    const [history, setHistory] = useState([]);
    const [loadingHistory, setLoadingHistory] = useState(false);
    const [loading, setLoading] = useState(false);
    const [tab, setTab] = useState('basic');

    const set = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

    useEffect(() => {
        if (patient && tab === 'history') {
            setLoadingHistory(true);
            fetch(`http://localhost:5000/api/patients/${patient.CASENUM}/history`)
                .then(r => r.json()).then(setHistory).finally(() => setLoadingHistory(false));
        }
    }, [patient, tab]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const url = patient ? `http://localhost:5000/api/patients/${patient.CASENUM}` : 'http://localhost:5000/api/patients';
            const method = patient ? 'PUT' : 'POST';
            
            // Remove DB properties not in update schema
            const payload = { ...formData };
            delete payload.ADMITTED;
            delete payload.DATEADDED;

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) onSuccess();
            else { const d = await res.json(); alert('Failed: ' + d.error); }
        } catch (err) {
            alert('Cannot connect to server.');
        }
        setLoading(false);
    };

    const tabStyle = (t) => ({
        padding: '7px 16px',
        fontSize: '12px',
        fontWeight: 600,
        cursor: 'pointer',
        border: 'none',
        borderBottom: tab === t ? '2px solid var(--cyan)' : '2px solid transparent',
        background: 'transparent',
        color: tab === t ? 'var(--cyan-dark)' : 'var(--text-muted)',
        transition: 'all .2s',
    });

    return (
        <div className="form-overlay">
            <div className="form-box" style={{ maxWidth: '720px' }}>
                <div className="form-header">
                    <div>
                        <div className="form-title">👤 {patient ? 'Patient Profile' : 'Patient Information'}</div>
                        <div className="form-subtitle">{patient ? `Case #: ${patient.CASENUM} - ${formData.FNAME} ${formData.LNAME}` : 'Register a new patient into the system'}</div>
                    </div>
                    <button className="btn-icon-round" onClick={onClose} style={{ fontSize: '18px', border: 'none', background: 'transparent', cursor: 'pointer' }}>✕</button>
                </div>

                {/* Tabs */}
                <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', padding: '0 24px', background: '#FAFCFF' }}>
                    <button style={tabStyle('basic')} type="button" onClick={() => setTab('basic')}>Basic Info</button>
                    <button style={tabStyle('other')} type="button" onClick={() => setTab('other')}>Other Info</button>
                    <button style={tabStyle('insurance')} type="button" onClick={() => setTab('insurance')}>Insurance</button>
                    {patient && <button style={tabStyle('history')} type="button" onClick={() => setTab('history')}>History</button>}
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-body">

                        {tab === 'basic' && (
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>First Name *</label>
                                    <input required value={formData.FNAME} onChange={set('FNAME')} placeholder="Enter first name" />
                                </div>
                                <div className="form-group">
                                    <label>Last Name *</label>
                                    <input required value={formData.LNAME} onChange={set('LNAME')} placeholder="Enter last name" />
                                </div>
                                <div className="form-group">
                                    <label>Middle Name</label>
                                    <input value={formData.MNAME} onChange={set('MNAME')} placeholder="Enter middle name" />
                                </div>
                                <div className="form-group">
                                    <label>Gender</label>
                                    <select value={formData.GENDER} onChange={set('GENDER')}>
                                        <option>Male</option>
                                        <option>Female</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Date of Birth *</label>
                                    <input type="date" required value={formData.DBIRTH} onChange={set('DBIRTH')} />
                                </div>
                                <div className="form-group">
                                    <label>Civil Status</label>
                                    <select value={formData.CIVILSTATUS} onChange={set('CIVILSTATUS')}>
                                        <option>Single</option><option>Married</option>
                                        <option>Widowed</option><option>Separated</option>
                                    </select>
                                </div>
                                <div className="form-group full-width">
                                    <label>Permanent Address *</label>
                                    <input required value={formData.PADD} onChange={set('PADD')} placeholder="Enter complete address" />
                                </div>
                                <div className="form-group">
                                    <label>Telephone No.</label>
                                    <input value={formData.TELNO} onChange={set('TELNO')} placeholder="09XX-XXX-XXXX" />
                                </div>
                                <div className="form-group">
                                    <label>Place of Birth</label>
                                    <input value={formData.BIRTHPLACE} onChange={set('BIRTHPLACE')} />
                                </div>
                                <div className="form-group">
                                    <label>Nationality</label>
                                    <input value={formData.NATIONALITY} onChange={set('NATIONALITY')} defaultValue="Filipino" />
                                </div>
                                <div className="form-group">
                                    <label>Religion</label>
                                    <input value={formData.RELIGION} onChange={set('RELIGION')} />
                                </div>
                                <div className="form-group">
                                    <label>Occupation</label>
                                    <input value={formData.OCCUPATION} onChange={set('OCCUPATION')} />
                                </div>
                            </div>
                        )}

                        {tab === 'other' && (
                            <div className="form-grid">
                                <div className="form-group"><label>Father</label><input value={formData.FATHER} onChange={set('FATHER')} /></div>
                                <div className="form-group"><label>Father's Address</label><input value={formData.FATHERADD} onChange={set('FATHERADD')} /></div>
                                <div className="form-group"><label>Father's Tel</label><input value={formData.FATHERTEL} onChange={set('FATHERTEL')} /></div>
                                <div className="form-group"><label>Mother</label><input value={formData.MOTHER} onChange={set('MOTHER')} /></div>
                                <div className="form-group"><label>Mother's Address</label><input value={formData.MOTHERADD} onChange={set('MOTHERADD')} /></div>
                                <div className="form-group"><label>Mother's Tel</label><input value={formData.MOTHERTEL} onChange={set('MOTHERTEL')} /></div>
                                <div className="form-group"><label>Spouse</label><input value={formData.SPOUSE} onChange={set('SPOUSE')} /></div>
                                <div className="form-group"><label>Spouse's Address</label><input value={formData.SPOUSEADD} onChange={set('SPOUSEADD')} /></div>
                                <div className="form-group"><label>Spouse's Tel</label><input value={formData.SPOUSETEL} onChange={set('SPOUSETEL')} /></div>
                            </div>
                        )}

                        {tab === 'insurance' && (
                            <div className="form-grid">
                                <div className="form-group full-width">
                                    <label>Hospitalization Plan (Company/Industrial Name)</label>
                                    <input value={formData.HOPITALIZATIONPLAN || ''} onChange={set('HOPITALIZATIONPLAN')} />
                                </div>
                                <div className="form-group full-width">
                                    <label>Health Insurance Name</label>
                                    <input value={formData.HEALTHINSURANCE || ''} onChange={set('HEALTHINSURANCE')} />
                                </div>
                                <div className="form-group">
                                    <label>PHIC (PhilHealth) Coverage</label>
                                    <select value={formData.PHILHEALTH} onChange={e => setFormData({ ...formData, PHILHEALTH: +e.target.value })}>
                                        <option value={0}>None / Private</option>
                                        <option value={1}>PhilHealth Member</option>
                                        <option value={2}>SSS</option>
                                        <option value={3}>SSS Dependent</option>
                                        <option value={4}>GSIS</option>
                                        <option value={5}>GSIS Dependent</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {tab === 'history' && (
                            <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
                                <div className="table-wrapper" style={{ margin: 0 }}>
                                    <table>
                                        <thead><tr><th>Admitting Diagnosis</th><th>Other Diagnosis</th><th>Final Diagnosis</th><th>Discharge Date</th></tr></thead>
                                        <tbody>
                                            {loadingHistory ? <tr><td colSpan="4">Loading...</td></tr>
                                            : history.length === 0 ? <tr><td colSpan="4">No discharge history found.</td></tr>
                                            : history.map((h, i) => (
                                                <tr key={i}>
                                                    <td>{h.ADMITTINGDIAGNOSIS}</td><td>{h.OTHERDIAGNOSIS}</td><td>{h.FINALDIAGNOSIS}</td><td>{h.DISCHARGEDDATE ? new Date(h.DISCHARGEDDATE).toLocaleDateString() : '—'}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="form-actions">
                        <div style={{ display: 'flex', gap: '6px' }}>
                            {tab !== 'basic' && <button type="button" className="btn" onClick={() => setTab(tab === 'insurance' ? 'other' : tab === 'history' ? 'insurance' : 'basic')}>← Back</button>}
                            {tab !== 'insurance' && tab !== 'history' && <button type="button" className="btn btn-teal" onClick={() => setTab(tab === 'basic' ? 'other' : 'insurance')}>Next →</button>}
                            {patient && tab === 'insurance' && <button type="button" className="btn btn-teal" onClick={() => setTab('history')}>Next →</button>}
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button type="button" className="btn" onClick={onClose}>Close</button>
                            <button type="submit" className="btn btn-teal" disabled={loading}>
                                {loading ? '⏳ Saving...' : (patient ? '💾 Update Patient' : '💾 Save Patient')}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PatientForm;
