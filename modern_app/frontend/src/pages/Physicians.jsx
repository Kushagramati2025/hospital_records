import { useEffect, useState } from 'react';

const Physicians = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ DOCNAME: '', DOCFIELDS: '', CONTACTNUM: '' });
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');
    const [msgType, setMsgType] = useState('success');

    const specializations = [
        'Internal Medicine', 'General Surgery', 'Pediatrics', 'OB-GYNE', 'Orthopedics',
        'Neurology', 'Cardiology', 'ENT', 'Ophthalmology', 'Dermatology', 'Psychiatry',
        'Radiology', 'Anesthesiology', 'Dermatology', 'Family Medicine'
    ];

    const load = () => {
        setLoading(true);
        fetch('http://localhost:5000/api/doctors').then(r => r.json()).then(setDoctors).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const reset = () => { setForm({ DOCNAME: '', DOCFIELDS: '', CONTACTNUM: '' }); setEditId(null); };

    const handleSave = async (e) => {
        e.preventDefault(); setSaving(true);
        const url = editId ? `http://localhost:5000/api/doctors/${editId}` : 'http://localhost:5000/api/doctors';
        const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
        if (res.ok) { setMsg(editId ? '✅ Record updated.' : '✅ New physician saved.'); setMsgType('success'); reset(); load(); }
        else { setMsg('❌ Error saving.'); setMsgType('error'); }
        setSaving(false);
    };

    const handleDelete = async () => {
        if (!editId || !confirm('Delete this physician?')) return;
        await fetch(`http://localhost:5000/api/doctors/${editId}`, { method: 'DELETE' });
        setMsg('✅ Physician deleted.'); setMsgType('success'); reset(); load();
    };

    return (
        <div>
            {msg && <div className={`alert alert-${msgType}`}>{msg}</div>}
            <div className="split-layout">
                <div className="split-panel">
                    <div className="split-panel-header">👨‍⚕️ {editId ? 'Edit Physician' : 'Add New Physician'}</div>
                    <div className="split-panel-body">
                        <form onSubmit={handleSave}>
                            <div className="form-group" style={{ marginBottom: '12px', display: editId ? 'block' : 'none' }}>
                                <label>Id ::</label>
                                <input readOnly value={editId || ''} style={{ background: '#f1f5f9', color: '#64748b' }} />
                            </div>
                            <div className="form-group" style={{ marginBottom: '12px' }}>
                                <label>Name :: *</label>
                                <input required value={form.DOCNAME} onChange={e => setForm({ ...form, DOCNAME: e.target.value })} placeholder="Dr. Full Name" />
                            </div>
                            <div className="form-group" style={{ marginBottom: '12px' }}>
                                <label>Experties :: *</label>
                                <select required value={form.DOCFIELDS} onChange={e => setForm({ ...form, DOCFIELDS: e.target.value })}>
                                    <option value="">-- Select Specialization --</option>
                                    {specializations.map(s => <option key={s}>{s}</option>)}
                                </select>
                            </div>
                            <div className="form-group" style={{ marginBottom: '16px' }}>
                                <label>Contact Number ::</label>
                                <input value={form.CONTACTNUM} onChange={e => setForm({ ...form, CONTACTNUM: e.target.value })} placeholder="09XX-XXX-XXXX" />
                            </div>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                <button type="button" className="btn btn-sm" onClick={reset}>New</button>
                                <button type="submit" className="btn btn-teal btn-sm" disabled={saving}>{saving ? '...' : (editId ? 'Save (Update)' : 'Save')}</button>
                                {editId && <button type="button" className="btn btn-danger btn-sm" onClick={handleDelete}>🗑 Delete</button>}
                            </div>
                        </form>
                    </div>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead><tr><th>ID</th><th>NAME</th><th>TYPE</th><th>CONTACT #</th></tr></thead>
                        <tbody>
                            {loading ? <tr><td colSpan="4" className="loading-cell"><span className="spinner" />Loading...</td></tr>
                                : doctors.map(d => (
                                    <tr key={d.DOCID} style={{ cursor: 'pointer', background: editId === d.DOCID ? '#e0f2fe' : 'transparent' }}
                                        onClick={() => { setForm({ DOCNAME: d.DOCNAME, DOCFIELDS: d.DOCFIELDS, CONTACTNUM: d.CONTACTNUM || '' }); setEditId(d.DOCID); }}>
                                        <td>{d.DOCID}</td>
                                        <td><strong>{d.DOCNAME}</strong></td>
                                        <td>{d.DOCFIELDS}</td>
                                        <td>{d.CONTACTNUM || '—'}</td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                    <div className="table-footer">Click a row to view/edit &nbsp;·&nbsp; Total: {doctors.length}</div>
                </div>
            </div>
        </div>
    );
};

export default Physicians;
