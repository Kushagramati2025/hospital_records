import { useEffect, useState } from 'react';

const Diagnosis = () => {
    const [list, setList] = useState([]);
    const [form, setForm] = useState({ DIAGNOSIS: '', DESCRIPTION: '' });
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');
    const [msgType, setMsgType] = useState('success');
    const [search, setSearch] = useState('');

    const load = () => {
        fetch('http://localhost:5000/api/diagnosis').then(r => r.json()).then(setList);
    };

    useEffect(() => { load(); }, []);

    const resetForm = () => { setForm({ DIAGNOSIS: '', DESCRIPTION: '' }); setEditId(null); };

    const handleRow = (row) => {
        setForm({ DIAGNOSIS: row.DIAGNOSIS, DESCRIPTION: row.DESCRIPTION || '' });
        setEditId(row.DIAGNOSISID);
        setMsg('');
    };

    const handleSave = async (e) => {
        e.preventDefault(); setSaving(true);
        const url = editId ? `http://localhost:5000/api/diagnosis/${editId}` : 'http://localhost:5000/api/diagnosis';
        const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
        if (res.ok) { setMsg(editId ? '✅ Diagnosis updated.' : '✅ New diagnosis saved.'); setMsgType('success'); resetForm(); load(); }
        else { setMsg('❌ Error saving.'); setMsgType('error'); }
        setSaving(false);
    };

    const filtered = list.filter(d => d.DIAGNOSIS.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            {msg && <div className={`alert alert-${msgType}`}>{msg}</div>}
            <div className="split-layout">
                {/* Form Panel */}
                <div className="split-panel">
                    <div className="split-panel-header">🔬 {editId ? 'Edit Diagnosis' : 'Add New Diagnosis'}</div>
                    <div className="split-panel-body">
                        <form onSubmit={handleSave}>
                            <div className="form-group" style={{ marginBottom: '12px' }}>
                                <label>Diagnosis Name *</label>
                                <input required value={form.DIAGNOSIS} onChange={e => setForm({ ...form, DIAGNOSIS: e.target.value })} placeholder="e.g. Pneumonia" />
                            </div>
                            <div className="form-group" style={{ marginBottom: '16px' }}>
                                <label>Description</label>
                                <textarea
                                    rows="4"
                                    value={form.DESCRIPTION}
                                    onChange={e => setForm({ ...form, DESCRIPTION: e.target.value })}
                                    placeholder="Optional description..."
                                    style={{
                                        width: '100%', padding: '9px 12px',
                                        border: '1.5px solid var(--border)', borderRadius: '6px',
                                        fontSize: '12.5px', resize: 'vertical', fontFamily: 'Inter, sans-serif',
                                        background: '#FAFCFF', color: 'var(--text)', transition: 'border-color .25s'
                                    }}
                                    onFocus={e => e.target.style.borderColor = 'var(--cyan)'}
                                    onBlur={e => e.target.style.borderColor = 'var(--border)'}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                <button type="submit" className="btn btn-teal btn-sm" disabled={saving}>
                                    {saving ? '⏳' : (editId ? '💾 Update' : '💾 Save')}
                                </button>
                                <button type="button" className="btn btn-sm" onClick={resetForm}>＋ New</button>
                                <button type="button" className="btn btn-sm" onClick={load}>↻ List</button>
                                {editId && (
                                    <span style={{ fontSize: '11px', color: 'var(--cyan-dark)', alignSelf: 'center', marginLeft: '4px' }}>
                                        Editing ID #{editId}
                                    </span>
                                )}
                            </div>
                        </form>
                    </div>
                </div>

                {/* Table Panel */}
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>All Diagnosis Codes</span>
                        <input className="search-input" placeholder="🔍 Search..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr><th>#</th><th>Diagnosis</th><th>Description</th></tr>
                            </thead>
                            <tbody>
                                {filtered.length === 0
                                    ? <tr><td colSpan="3" className="loading-cell">No records found.</td></tr>
                                    : filtered.map(d => (
                                        <tr key={d.DIAGNOSISID}
                                            style={{ cursor: 'pointer', background: editId === d.DIAGNOSISID ? 'rgba(0,188,212,.07)' : '' }}
                                            onDoubleClick={() => handleRow(d)}>
                                            <td>{d.DIAGNOSISID}</td>
                                            <td><strong>{d.DIAGNOSIS}</strong></td>
                                            <td style={{ color: 'var(--text-muted)' }}>{d.DESCRIPTION || '—'}</td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                        <div className="table-footer">Double-click a row to edit &nbsp;·&nbsp; Total: {list.length}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Diagnosis;
