import { useEffect, useState } from 'react';

const Admissions = () => {
    const [patients, setPatients] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [beds, setBeds] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [diagnoses, setDiagnoses] = useState([]);

    const [form, setForm] = useState({
        CASENUM: '', ROOMID: '', BEDID: '', DOCID: '',
        ADMITTINGDIAGNOSIS: '', DATEADMIT: new Date().toISOString().slice(0, 10),
        ADMITTINGCLERK: '', REFERREDBY: '', PHILHEALTH: 0,
    });

    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');
    const [msgType, setMsgType] = useState('success');
    const [step, setStep] = useState(1); // wizard steps

    useEffect(() => {
        fetch('http://localhost:5000/api/patients').then(r => r.json()).then(d => setPatients(d.filter(p => !p.ADMITTED)));
        fetch('http://localhost:5000/api/rooms').then(r => r.json()).then(setRooms);
        fetch('http://localhost:5000/api/beds').then(r => r.json()).then(setBeds);
        fetch('http://localhost:5000/api/doctors').then(r => r.json()).then(setDoctors);
        fetch('http://localhost:5000/api/diagnosis').then(r => r.json()).then(setDiagnoses);
    }, []);

    const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
    const availBeds = beds.filter(b => b.ROOMID == form.ROOMID && b.STATUS === 'Available');

    const selectedPatient = patients.find(p => p.CASENUM == form.CASENUM);
    const selectedRoom = rooms.find(r => r.ROOMID == form.ROOMID);
    const selectedBed = beds.find(b => b.BEDID == form.BEDID);
    const selectedDoc = doctors.find(d => d.DOCID == form.DOCID);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true); setMsg('');
        if (!form.CASENUM || !form.ROOMID || !form.BEDID || !form.DOCID || !form.ADMITTINGDIAGNOSIS) {
            setMsg('❌ Please fill in all required fields.'); setMsgType('error'); setSaving(false); return;
        }
        const res = await fetch('http://localhost:5000/api/admitting', {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
        });
        if (res.ok) {
            setMsg('✅ Patient admitted successfully!'); setMsgType('success');
            setForm({ CASENUM: '', ROOMID: '', BEDID: '', DOCID: '', ADMITTINGDIAGNOSIS: '', DATEADMIT: new Date().toISOString().slice(0, 10), ADMITTINGCLERK: '', REFERREDBY: '', PHILHEALTH: 0 });
            setStep(1);
            // refresh patients list
            fetch('http://localhost:5000/api/patients').then(r => r.json()).then(d => setPatients(d.filter(p => !p.ADMITTED)));
        } else {
            const d = await res.json(); setMsg('❌ ' + d.error); setMsgType('error');
        }
        setSaving(false);
    };

    // Summary bar for step 2+
    const SummaryBar = () => (
        selectedPatient && (
            <div style={{
                padding: '12px 16px', marginBottom: '16px',
                background: 'linear-gradient(135deg,rgba(0,188,212,.06),rgba(0,150,136,.04))',
                border: '1px solid rgba(0,188,212,.2)', borderRadius: '10px',
                display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '12px',
            }}>
                <span>👤 <strong>{selectedPatient.FNAME} {selectedPatient.LNAME}</strong></span>
                <span>🪪 Case #{selectedPatient.CASENUM}</span>
                {selectedRoom && <span>🏥 {selectedRoom.RNAME}</span>}
                {selectedBed && <span>🛏️ Bed {selectedBed.BEDNUM}</span>}
                {selectedDoc && <span>👨‍⚕️ {selectedDoc.DOCNAME}</span>}
            </div>
        )
    );

    // Step indicator
    const steps = ['Patient', 'Room & Bed', 'Physician & Diagnosis', 'Confirm'];

    return (
        <div>
            {msg && <div className={`alert alert-${msgType}`}>{msg}</div>}

            {/* Step Progress */}
            <div style={{ display: 'flex', gap: 0, marginBottom: '22px', background: 'var(--surface)', borderRadius: '12px', padding: '6px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-xs)' }}>
                {steps.map((s, i) => {
                    const n = i + 1;
                    const done = step > n;
                    const current = step === n;
                    return (
                        <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: n < step || done ? 'pointer' : 'default' }}
                            onClick={() => { if (n < step) setStep(n); }}>
                            <div style={{
                                width: '30px', height: '30px', borderRadius: '50%',
                                background: done ? 'linear-gradient(135deg,#00BCD4,#009688)' : current ? 'linear-gradient(135deg,rgba(0,188,212,.15),rgba(0,150,136,.1))' : 'var(--bg)',
                                border: done ? 'none' : current ? '2px solid var(--cyan)' : '2px solid var(--border-2)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: done ? '14px' : '12px',
                                fontWeight: 800,
                                color: done ? '#fff' : current ? 'var(--cyan-dark)' : 'var(--text-muted)',
                                transition: 'all .3s ease',
                            }}>{done ? '✓' : n}</div>
                            <span style={{ fontSize: '10.5px', fontWeight: current ? 700 : 500, color: current ? 'var(--cyan-dark)' : 'var(--text-muted)' }}>{s}</span>
                        </div>
                    );
                })}
            </div>

            <div className="card">
                <form onSubmit={handleSubmit}>

                    {/* STEP 1 — Patient Selection */}
                    {step === 1 && (
                        <div>
                            <div style={{ fontWeight: 800, fontSize: '15px', marginBottom: '16px', color: 'var(--text)' }}>👤 Select Patient</div>
                            <div className="form-group" style={{ marginBottom: '16px' }}>
                                <label>Patient *</label>
                                <select required value={form.CASENUM} onChange={set('CASENUM')}>
                                    <option value="">-- Select an outpatient --</option>
                                    {patients.map(p => (
                                        <option key={p.CASENUM} value={p.CASENUM}>
                                            {p.FNAME} {p.LNAME} — Case #{p.CASENUM}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {selectedPatient && (
                                <div style={{
                                    padding: '14px 16px', background: 'var(--surface-2)',
                                    border: '1px solid var(--border)', borderRadius: '10px', marginBottom: '16px',
                                }}>
                                    <div style={{ fontSize: '14px', fontWeight: 800, marginBottom: '8px' }}>
                                        {selectedPatient.FNAME} {selectedPatient.LNAME}
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '12px', color: 'var(--text-2)' }}>
                                        <span>🪪 Case #{selectedPatient.CASENUM}</span>
                                        <span>⚤ {selectedPatient.GENDER || '—'}</span>
                                        <span>🎂 {selectedPatient.DBIRTH ? new Date(selectedPatient.DBIRTH).toLocaleDateString() : '—'}</span>
                                        <span>💍 {selectedPatient.CIVILSTATUS || '—'}</span>
                                        <span style={{ gridColumn: '1/-1' }}>📍 {selectedPatient.PADD || '—'}</span>
                                    </div>
                                </div>
                            )}
                            <div className="form-group" style={{ marginBottom: '16px' }}>
                                <label>Date of Admission *</label>
                                <input type="date" required value={form.DATEADMIT} onChange={set('DATEADMIT')} />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <button type="button" className="btn btn-teal" disabled={!form.CASENUM} onClick={() => setStep(2)}>Next → Room & Bed</button>
                            </div>
                        </div>
                    )}

                    {/* STEP 2 — Room & Bed */}
                    {step === 2 && (
                        <div>
                            <SummaryBar />
                            <div style={{ fontWeight: 800, fontSize: '15px', marginBottom: '16px', color: 'var(--text)' }}>🏥 Assign Room & Bed</div>
                            <div className="form-grid" style={{ marginBottom: '16px' }}>
                                <div className="form-group">
                                    <label>Room *</label>
                                    <select required value={form.ROOMID} onChange={e => setForm(f => ({ ...f, ROOMID: e.target.value, BEDID: '' }))}>
                                        <option value="">-- Select Room --</option>
                                        {rooms.map(r => <option key={r.ROOMID} value={r.ROOMID}>{r.RNAME} ({r.ROOMTYPE})</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Available Beds *</label>
                                    <select required value={form.BEDID} onChange={set('BEDID')} disabled={!form.ROOMID}>
                                        <option value="">-- Select Bed --</option>
                                        {availBeds.map(b => <option key={b.BEDID} value={b.BEDID}>Bed {b.BEDNUM}</option>)}
                                    </select>
                                </div>
                            </div>
                            {form.ROOMID && (
                                <div style={{ padding: '10px 14px', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px', color: 'var(--text-2)', marginBottom: '16px' }}>
                                    {availBeds.length > 0
                                        ? `✅ ${availBeds.length} bed(s) available in ${selectedRoom?.RNAME}`
                                        : `❌ No available beds in ${selectedRoom?.RNAME}. Please choose a different room.`}
                                </div>
                            )}
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'space-between' }}>
                                <button type="button" className="btn" onClick={() => setStep(1)}>← Back</button>
                                <button type="button" className="btn btn-teal" disabled={!form.BEDID} onClick={() => setStep(3)}>Next → Physician</button>
                            </div>
                        </div>
                    )}

                    {/* STEP 3 — Physician & Diagnosis */}
                    {step === 3 && (
                        <div>
                            <SummaryBar />
                            <div style={{ fontWeight: 800, fontSize: '15px', marginBottom: '16px', color: 'var(--text)' }}>👨‍⚕️ Physician & Diagnosis</div>
                            <div className="form-grid" style={{ marginBottom: '16px' }}>
                                <div className="form-group">
                                    <label>Attending Physician *</label>
                                    <select required value={form.DOCID} onChange={set('DOCID')}>
                                        <option value="">-- Select Physician --</option>
                                        {doctors.map(d => <option key={d.DOCID} value={d.DOCID}>{d.DOCNAME} ({d.DOCFIELDS})</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Admitting Diagnosis *</label>
                                    <select required value={form.ADMITTINGDIAGNOSIS} onChange={set('ADMITTINGDIAGNOSIS')}>
                                        <option value="">-- Select Diagnosis --</option>
                                        {diagnoses.map(d => <option key={d.DIAGNOSISID} value={d.DIAGNOSIS}>{d.DIAGNOSIS}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Admitting Clerk</label>
                                    <input value={form.ADMITTINGCLERK} onChange={set('ADMITTINGCLERK')} placeholder="Staff name" />
                                </div>
                                <div className="form-group">
                                    <label>Referred By</label>
                                    <input value={form.REFERREDBY} onChange={set('REFERREDBY')} placeholder="Doctor / Clinic name" />
                                </div>
                                <div className="form-group">
                                    <label>PhilHealth</label>
                                    <select value={form.PHILHEALTH} onChange={e => setForm(f => ({ ...f, PHILHEALTH: +e.target.value }))}>
                                        <option value={0}>Not a Member</option>
                                        <option value={1}>PhilHealth Member</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'space-between' }}>
                                <button type="button" className="btn" onClick={() => setStep(2)}>← Back</button>
                                <button type="button" className="btn btn-teal" disabled={!form.DOCID || !form.ADMITTINGDIAGNOSIS} onClick={() => setStep(4)}>Next → Confirm</button>
                            </div>
                        </div>
                    )}

                    {/* STEP 4 — Confirm */}
                    {step === 4 && (
                        <div>
                            <div style={{ fontWeight: 800, fontSize: '15px', marginBottom: '16px', color: 'var(--text)' }}>✅ Confirm Admission</div>
                            <div style={{
                                background: 'linear-gradient(135deg,#F6FBFF,#EDF6FF)',
                                border: '1px solid rgba(0,188,212,.2)', borderRadius: '12px', padding: '18px 20px', marginBottom: '18px',
                            }}>
                                {[
                                    { label: 'Patient', value: selectedPatient ? `${selectedPatient.FNAME} ${selectedPatient.LNAME}` : '—', icon: '👤' },
                                    { label: 'Case No.', value: form.CASENUM, icon: '🪪' },
                                    { label: 'Date', value: new Date(form.DATEADMIT).toLocaleDateString(), icon: '📅' },
                                    { label: 'Room', value: selectedRoom?.RNAME || '—', icon: '🏥' },
                                    { label: 'Bed', value: selectedBed ? `Bed ${selectedBed.BEDNUM}` : '—', icon: '🛏️' },
                                    { label: 'Physician', value: selectedDoc?.DOCNAME || '—', icon: '👨‍⚕️' },
                                    { label: 'Diagnosis', value: form.ADMITTINGDIAGNOSIS || '—', icon: '🔬' },
                                ].map(r => (
                                    <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(0,188,212,.1)', fontSize: '13px' }}>
                                        <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{r.icon} {r.label}</span>
                                        <strong style={{ color: 'var(--text)' }}>{r.value}</strong>
                                    </div>
                                ))}
                            </div>
                            <div style={{ display: 'flex', gap: '8px', justifyContent: 'space-between' }}>
                                <button type="button" className="btn" onClick={() => setStep(3)}>← Back</button>
                                <button type="submit" className="btn btn-teal" disabled={saving}>
                                    {saving ? '⏳ Admitting Patient...' : '🏥 Confirm & Admit Patient'}
                                </button>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </div>
    );
};

export default Admissions;
