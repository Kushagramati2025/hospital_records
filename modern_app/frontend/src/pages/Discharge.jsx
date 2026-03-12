import { useEffect, useState } from 'react';

const Discharge = () => {
    const [caseNum, setCaseNum] = useState('');
    const [patient, setPatient] = useState(null);
    const [diagnoses, setDiagnoses] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [searching, setSearching] = useState(false);
    const [form, setForm] = useState({
        ADMITTINGID: '', CASENUM: '',
        PHYSICIAN: '', FINALDIAGNOSIS: '', OTHERDIAGNOSIS: '',
        CHIEFCOMPLAINT: '', DISCHARGEDDATE: new Date().toISOString().slice(0, 10),
        ADMITTINGCLERK: '', REFERREDBY: '', ICD_RUVCODE: '',
        ALERGICTO: '', DATAFURNISHBY: '', ADDOFINFORMANT: '', RELATIONTOPATIEN: '',
        DISPOSISTION: 'Discharge', RESULT: 'Recovered'
    });
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');
    const [msgType, setMsgType] = useState('success');

    useEffect(() => {
        fetch('http://localhost:5000/api/diagnosis').then(r => r.json()).then(setDiagnoses);
        fetch('http://localhost:5000/api/doctors').then(r => r.json()).then(setDoctors);
    }, []);

    const handleCaseSearch = async () => {
        if (!caseNum) return;
        setSearching(true);
        try {
            const res = await fetch('http://localhost:5000/api/admitting');
            const all = await res.json();
            const found = all.find(a => String(a.CASENUM) === String(caseNum));
            if (found) {
                setPatient(found);
                const admitDate = new Date(found.DATEADMIT);
                const disDate = new Date(form.DISCHARGEDDATE);
                const numDays = Math.max(1, Math.ceil((disDate - admitDate) / (1000 * 60 * 60 * 24)));
                setForm(f => ({ ...f, CASENUM: found.CASENUM, ADMITTINGID: found.ADMITTINGID, NUM_DAYS: numDays }));
                setMsg('');
            } else {
                setPatient(null);
                setMsg('❌ No currently admitted patient found with Case No. ' + caseNum);
                setMsgType('error');
            }
        } catch { setMsg('❌ Server error.'); setMsgType('error'); }
        setSearching(false);
    };

    const resetAll = () => {
        setPatient(null); setCaseNum(''); setMsg('');
        setForm({ ADMITTINGID: '', CASENUM: '', PHYSICIAN: '', FINALDIAGNOSIS: '', OTHERDIAGNOSIS: '', CHIEFCOMPLAINT: '', DISCHARGEDDATE: new Date().toISOString().slice(0, 10), ADMITTINGCLERK: '', REFERREDBY: '', ICD_RUVCODE: '', ALERGICTO: '', DATAFURNISHBY: '', ADDOFINFORMANT: '', RELATIONTOPATIEN: '', DISPOSISTION: 'Discharge', RESULT: 'Recovered' });
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const required = ['PHYSICIAN', 'FINALDIAGNOSIS', 'OTHERDIAGNOSIS', 'CHIEFCOMPLAINT', 'ADMITTINGCLERK', 'REFERREDBY', 'ICD_RUVCODE'];
        if (required.some(k => !form[k])) {
            setMsg('❌ All required fields must be filled.'); setMsgType('error'); return;
        }
        setSaving(true);
        const res = await fetch('http://localhost:5000/api/discharge', {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
        });
        if (res.ok) {
            setMsg('✅ Patient discharged successfully! Bed has been freed.');
            setMsgType('success');
            resetAll();
        } else {
            const d = await res.json(); setMsg('❌ Error: ' + d.error); setMsgType('error');
        }
        setSaving(false);
    };

    const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

    // Calc days dynamically
    const numDays = patient
        ? Math.max(1, Math.ceil((new Date(form.DISCHARGEDDATE) - new Date(patient.DATEADMIT)) / (1000 * 60 * 60 * 24)))
        : 0;

    return (
        <div>
            {msg && <div className={`alert alert-${msgType}`}>{msg}</div>}

            {/* Search card */}
            <div className="card" style={{ marginBottom: '20px' }}>
                <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '12px', color: 'var(--text)' }}>
                    🔍 Find Admitted Patient to Discharge
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div className="form-group" style={{ margin: 0 }}>
                        <label>Case No. *</label>
                        <input
                            value={caseNum}
                            onChange={e => setCaseNum(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleCaseSearch()}
                            placeholder="Enter Case Number"
                            style={{ width: '200px' }}
                        />
                    </div>
                    <button className="btn btn-teal" onClick={handleCaseSearch} disabled={searching}>
                        {searching ? <><span className="spinner" />Searching...</> : '🔍 Find Patient'}
                    </button>
                    {patient && <button className="btn" onClick={resetAll}>✕ Clear</button>}
                </div>

                {/* Patient summary banner */}
                {patient && (
                    <div style={{
                        marginTop: '14px', padding: '12px 16px',
                        background: 'linear-gradient(135deg,rgba(0,188,212,.06),rgba(0,150,136,.04))',
                        border: '1px solid rgba(0,188,212,.2)', borderRadius: '8px',
                        display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: '10px'
                    }}>
                        {[
                            { label: 'Patient', value: `${patient.FNAME} ${patient.LNAME}` },
                            { label: 'Case No.', value: patient.CASENUM },
                            { label: 'Room', value: patient.RNAME },
                            { label: 'Bed', value: `Bed ${patient.BEDNUM}` },
                            { label: 'Physician', value: patient.DOCNAME },
                            { label: 'Date Admitted', value: new Date(patient.DATEADMIT).toLocaleDateString() },
                            { label: 'Days (so far)', value: numDays },
                        ].map(s => (
                            <div key={s.label}>
                                <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '.5px' }}>{s.label}</div>
                                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)', marginTop: '2px' }}>{s.value}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Discharge form */}
            {patient && (
                <form onSubmit={handleSave}>
                    <div className="card" style={{ marginBottom: '16px' }}>
                        <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '14px', paddingBottom: '10px', borderBottom: '2px solid var(--cyan-light)' }}>
                            📋 Discharge Information
                        </div>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Attending Physician *</label>
                                <select required value={form.PHYSICIAN} onChange={set('PHYSICIAN')}>
                                    <option value="">-- Select Physician --</option>
                                    {doctors.map(d => <option key={d.DOCID} value={d.DOCNAME}>{d.DOCNAME}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Discharge Date *</label>
                                <input type="date" required value={form.DISCHARGEDDATE} onChange={set('DISCHARGEDDATE')} />
                            </div>
                            <div className="form-group">
                                <label>Final Diagnosis *</label>
                                <select required value={form.FINALDIAGNOSIS} onChange={set('FINALDIAGNOSIS')}>
                                    <option value="">-- Select Diagnosis --</option>
                                    {diagnoses.map(d => <option key={d.DIAGNOSISID} value={d.DIAGNOSIS}>{d.DIAGNOSIS}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>ICD/RUV Code *</label>
                                <input required value={form.ICD_RUVCODE} onChange={set('ICD_RUVCODE')} placeholder="e.g. A90" />
                            </div>
                            <div className="form-group full-width">
                                <label>Chief Complaint *</label>
                                <input required value={form.CHIEFCOMPLAINT} onChange={set('CHIEFCOMPLAINT')} placeholder="Patient's chief complaint at admission" />
                            </div>
                            <div className="form-group full-width">
                                <label>Other Diagnosis *</label>
                                <input required value={form.OTHERDIAGNOSIS} onChange={set('OTHERDIAGNOSIS')} placeholder="Other diagnoses noted" />
                            </div>
                            <div className="form-group">
                                <label>Admitting Clerk *</label>
                                <input required value={form.ADMITTINGCLERK} onChange={set('ADMITTINGCLERK')} />
                            </div>
                            <div className="form-group">
                                <label>Referred By *</label>
                                <input required value={form.REFERREDBY} onChange={set('REFERREDBY')} />
                            </div>
                            <div className="form-group">
                                <label>Allergic To</label>
                                <input value={form.ALERGICTO} onChange={set('ALERGICTO')} placeholder="None" />
                            </div>
                            <div className="form-group">
                                <label>Data Furnished By</label>
                                <input value={form.DATAFURNISHBY} onChange={set('DATAFURNISHBY')} />
                            </div>
                            <div className="form-group">
                                <label>Address of Informant</label>
                                <input value={form.ADDOFINFORMANT} onChange={set('ADDOFINFORMANT')} />
                            </div>
                            <div className="form-group">
                                <label>Relation to Patient</label>
                                <input value={form.RELATIONTOPATIEN} onChange={set('RELATIONTOPATIEN')} placeholder="e.g. Spouse" />
                            </div>

                            {/* Disposition */}
                            <div className="form-group">
                                <label>Disposition</label>
                                <div className="radio-group">
                                    {['Discharge', 'HAMA', 'Transferred', 'Absconded'].map(d => (
                                        <label key={d} className="radio-label">
                                            <input type="radio" name="disp" value={d} checked={form.DISPOSISTION === d} onChange={set('DISPOSISTION')} /> {d}
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Result */}
                            <div className="form-group">
                                <label>Result</label>
                                <div className="radio-group">
                                    {['Recovered', 'Improve', 'UnImprove', 'Died', '-48h', '+48H', 'Autopsy', 'No'].map(r => (
                                        <label key={r} className="radio-label">
                                            <input type="radio" name="result" value={r} checked={form.RESULT === r} onChange={set('RESULT')} /> {r}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                        <button type="button" className="btn" onClick={resetAll}>✕ Cancel</button>
                        <button type="submit" className="btn btn-teal" disabled={saving}>
                            {saving ? '⏳ Processing...' : '✅ Discharge Patient'}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default Discharge;
