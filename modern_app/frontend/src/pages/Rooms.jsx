import { useEffect, useState } from 'react';

const Rooms = () => {
    const [rooms, setRooms] = useState([]);
    const [beds, setBeds] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ RNAME: '', RBEDNUM: '', DIAGNOSIS: '', STATION: '', DOCTOR: '', ROOMTYPE: 'Private', RPRICE: '' });
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');

    const load = () => {
        setLoading(true);
        Promise.all([
            fetch('http://localhost:5000/api/rooms').then(r => r.json()),
            fetch('http://localhost:5000/api/beds').then(r => r.json()),
            fetch('http://localhost:5000/api/doctors').then(r => r.json()),
        ]).then(([r, b, d]) => { setRooms(r); setBeds(b); setDoctors(d); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const getBeds = (id) => beds.filter(b => b.ROOMID === id);
    const getAvail = (id) => beds.filter(b => b.ROOMID === id && b.STATUS === 'Available').length;

    const handleSave = async (e) => {
        e.preventDefault(); setSaving(true);
        const res = await fetch('http://localhost:5000/api/rooms', {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
        });
        if (res.ok) { setMsg('✅ Room saved!'); setShowForm(false); load(); }
        else { const d = await res.json(); setMsg('❌ ' + d.error); }
        setSaving(false);
    };

    return (
        <div>
            {msg && <div className={`alert ${msg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}
            <div className="action-bar">
                <button className="btn btn-teal" onClick={() => { setShowForm(true); setMsg(''); }}>＋ Add Room</button>
                <button className="btn" onClick={load}>↻ Refresh</button>
            </div>

            {showForm && (
                <div className="form-overlay">
                    <div className="form-box">
                        <div className="form-header">
                            <div>
                                <div className="form-title">🏥 Add New Room / Ward</div>
                                <div className="form-subtitle">Configure room details and auto-create beds</div>
                            </div>
                            <button style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setShowForm(false)}>✕</button>
                        </div>
                        <form onSubmit={handleSave}>
                            <div className="form-body">
                                <div className="form-grid">
                                    <div className="form-group"><label>Room Name *</label><input required value={form.RNAME} onChange={e => setForm({ ...form, RNAME: e.target.value })} placeholder="e.g. Room 101" /></div>
                                    <div className="form-group">
                                        <label>Room Type *</label>
                                        <select value={form.ROOMTYPE} onChange={e => setForm({ ...form, ROOMTYPE: e.target.value, DOCTOR: '' })}>
                                            <option value="Private">Private</option>
                                            <option value="Ward">Ward</option>
                                        </select>
                                    </div>
                                    <div className="form-group"><label>No. of Beds *</label><input type="number" required min="1" value={form.RBEDNUM} onChange={e => setForm({ ...form, RBEDNUM: e.target.value })} /></div>
                                    <div className="form-group"><label>Station *</label><input required value={form.STATION} onChange={e => setForm({ ...form, STATION: e.target.value })} placeholder="e.g. 1" /></div>
                                    {form.ROOMTYPE === 'Ward' && (
                                        <div className="form-group full-width">
                                            <label>Doctor Specialization (Ward)</label>
                                            <select value={form.DOCTOR} onChange={e => setForm({ ...form, DOCTOR: e.target.value })}>
                                                <option value="">-- Select --</option>
                                                {[...new Set(doctors.map(d => d.DOCFIELDS))].map(f => <option key={f} value={f}>{f}</option>)}
                                            </select>
                                        </div>
                                    )}
                                    <div className="form-group"><label>Description</label><input value={form.DIAGNOSIS} onChange={e => setForm({ ...form, DIAGNOSIS: e.target.value })} /></div>
                                    <div className="form-group"><label>Price per Day (₱) *</label><input type="number" step="0.01" required value={form.RPRICE} onChange={e => setForm({ ...form, RPRICE: e.target.value })} /></div>
                                </div>
                            </div>
                            <div className="form-actions">
                                <button className="btn" type="button" onClick={() => setShowForm(false)}>Cancel</button>
                                <button className="btn btn-teal" type="submit" disabled={saving}>{saving ? 'Saving...' : '💾 Save Room'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="table-wrapper" style={{ marginBottom: '20px' }}>
                <table>
                    <thead>
                        <tr><th>Room ID</th><th>Room Name</th><th>Type</th><th>Station</th><th>Beds</th><th>Available</th><th>Price/Day</th></tr>
                    </thead>
                    <tbody>
                        {loading ? <tr><td colSpan="7" className="loading-cell"><span className="spinner" />Loading...</td></tr>
                            : rooms.map(r => (
                                <tr key={r.ROOMID}>
                                    <td>{r.ROOMID}</td>
                                    <td><strong>{r.RNAME}</strong></td>
                                    <td>
                                        <span className="badge" style={{ background: r.ROOMTYPE === 'Ward' ? '#E0F2FE' : '#F3E8FF', color: r.ROOMTYPE === 'Ward' ? '#075985' : '#6B21A8' }}>
                                            {r.ROOMTYPE}
                                        </span>
                                    </td>
                                    <td>Station {r.STATION}</td>
                                    <td>{r.RBEDNUM}</td>
                                    <td>
                                        <span style={{ fontWeight: 700, color: getAvail(r.ROOMID) > 0 ? '#059669' : '#DC2626' }}>
                                            {getAvail(r.ROOMID)} / {r.RBEDNUM}
                                        </span>
                                    </td>
                                    <td>₱{parseFloat(r.RPRICE || 0).toLocaleString()}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>

            {/* Bed Grid */}
            <div style={{ fontWeight: 700, fontSize: '13px', marginBottom: '10px', color: 'var(--text)' }}>🛏️ Bed Availability Map</div>
            <div className="bed-grid">
                {rooms.map(r => (
                    <div className="bed-card" key={r.ROOMID}>
                        <div className="bed-card-title">{r.RNAME} <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 400 }}>({r.ROOMTYPE})</span></div>
                        <div className="beds-row">
                            {getBeds(r.ROOMID).map(b => (
                                <span key={b.BEDID} className={`bed-chip ${b.STATUS === 'Available' ? 'available' : 'taken'}`}>
                                    Bed {b.BEDNUM}
                                </span>
                            ))}
                            {getBeds(r.ROOMID).length === 0 && <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>No beds</span>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Rooms;
