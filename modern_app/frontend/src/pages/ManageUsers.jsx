import { useEffect, useState } from 'react';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({ name: '', user_name: '', pass: '', type: 'Administrator' });
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');
    const [msgType, setMsgType] = useState('success');
    const [search, setSearch] = useState('');

    const load = () => {
        fetch('http://localhost:5000/api/users').then(r => r.json()).then(setUsers);
    };

    useEffect(() => { load(); }, []);

    const reset = () => { setForm({ name: '', user_name: '', pass: '', type: 'Administrator' }); setEditId(null); };

    const handleRow = (u) => {
        setForm({ name: u.name, user_name: u.user_name, pass: '', type: u.type });
        setEditId(u.user_id);
        setMsg('');
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!form.name || !form.user_name || !form.pass) {
            setMsg('❌ All fields are required!'); setMsgType('error'); return;
        }
        setSaving(true);
        const url = editId ? `http://localhost:5000/api/users/${editId}` : 'http://localhost:5000/api/users';
        const res = await fetch(url, { method: editId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
        if (res.ok) { setMsg(editId ? '✅ User updated.' : '✅ User saved.'); setMsgType('success'); reset(); load(); }
        else { const d = await res.json(); setMsg('❌ ' + d.error); setMsgType('error'); }
        setSaving(false);
    };

    const handleDelete = async () => {
        if (!editId || !confirm('Delete this user?')) return;
        const res = await fetch(`http://localhost:5000/api/users/${editId}`, { method: 'DELETE' });
        if (res.ok) { setMsg('✅ User deleted.'); setMsgType('success'); reset(); load(); }
    };

    const filtered = users.filter(u =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.user_name.toLowerCase().includes(search.toLowerCase()) ||
        u.type.toLowerCase().includes(search.toLowerCase())
    );

    const typeColors = {
        'Administrator': { bg: '#EDE9FE', color: '#6D28D9' },
        'ER': { bg: '#FEE2E2', color: '#991B1B' },
        'Station 1': { bg: '#D1FAE5', color: '#065F46' },
        'Station 2': { bg: '#DBEAFE', color: '#1E40AF' },
    };

    return (
        <div>
            {msg && <div className={`alert alert-${msgType}`}>{msg}</div>}
            <div className="split-layout">
                {/* Form Panel */}
                <div className="split-panel">
                    <div className="split-panel-header">👥 {editId ? 'Edit User' : 'Add New User'}</div>
                    <div className="split-panel-body">
                        <form onSubmit={handleSave}>
                            <div className="form-group" style={{ marginBottom: '12px' }}>
                                <label>Full Name *</label>
                                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Employee full name" />
                            </div>
                            <div className="form-group" style={{ marginBottom: '12px' }}>
                                <label>Username *</label>
                                <input required value={form.user_name} onChange={e => setForm({ ...form, user_name: e.target.value })} placeholder="Login username" />
                            </div>
                            <div className="form-group" style={{ marginBottom: '12px' }}>
                                <label>Password *</label>
                                <input type="password" required value={form.pass} onChange={e => setForm({ ...form, pass: e.target.value })} placeholder={editId ? 'Enter new password' : 'Set password'} />
                            </div>
                            <div className="form-group" style={{ marginBottom: '16px' }}>
                                <label>User Type *</label>
                                <select required value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                                    <option>Administrator</option>
                                    <option>ER</option>
                                    <option>Station 1</option>
                                    <option>Station 2</option>
                                </select>
                            </div>

                            {/* Role permissions hint */}
                            <div style={{ padding: '10px', borderRadius: '6px', background: 'var(--bg)', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '14px', lineHeight: 1.6 }}>
                                <strong style={{ color: 'var(--text)' }}>Role Access:</strong><br />
                                🔑 <strong>Administrator</strong> — Full access<br />
                                🚑 <strong>ER</strong> — Rooms, Patient, Admitting<br />
                                🏥 <strong>Station 1</strong> — Rooms, Patient, Newborn, Discharge<br />
                                📋 <strong>Station 2</strong> — Rooms, Patient, Discharge
                            </div>

                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {!editId && <button type="submit" className="btn btn-teal btn-sm" disabled={saving}>{saving ? '...' : '💾 Save'}</button>}
                                {editId && <button type="submit" className="btn btn-teal btn-sm" disabled={saving}>{saving ? '...' : '💾 Update'}</button>}
                                {editId && <button type="button" className="btn btn-danger btn-sm" onClick={handleDelete}>🗑 Delete</button>}
                                <button type="button" className="btn btn-sm" onClick={reset}>＋ New</button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Table Panel */}
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>User Accounts</span>
                        <input className="search-input" placeholder="🔍 Search users..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr><th>ID</th><th>Full Name</th><th>Username</th><th>Role</th></tr>
                            </thead>
                            <tbody>
                                {filtered.length === 0
                                    ? <tr><td colSpan="4" className="loading-cell">No users found.</td></tr>
                                    : filtered.map(u => (
                                        <tr key={u.user_id}
                                            style={{ cursor: 'pointer', background: editId === u.user_id ? 'rgba(0,188,212,.07)' : '' }}
                                            onDoubleClick={() => handleRow(u)}>
                                            <td>{u.user_id}</td>
                                            <td><strong>{u.name}</strong></td>
                                            <td style={{ color: 'var(--text-muted)' }}>{u.user_name}</td>
                                            <td>
                                                <span className="badge" style={{ background: typeColors[u.type]?.bg, color: typeColors[u.type]?.color }}>
                                                    {u.type}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                        <div className="table-footer">Double-click a row to edit &nbsp;·&nbsp; Total: {users.length}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageUsers;
