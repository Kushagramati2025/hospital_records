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
    const [search, setSearch] = useState('');
    const [selectedId, setSelectedId] = useState(null);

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
        const method = selectedId ? 'PUT' : 'POST';
        const url = selectedId ? `http://localhost:5000/api/rooms/${selectedId}` : 'http://localhost:5000/api/rooms';
        
        const res = await fetch(url, {
            method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
        });
        if (res.ok) { setMsg('✅ Room saved!'); setShowForm(false); setSelectedId(null); load(); }
        else { const d = await res.json(); setMsg('❌ ' + d.error); }
        setSaving(false);
    };

    const handleDelete = async () => {
        if (!selectedId) return;
        if (!confirm('Are you sure you want to delete this room? This will also delete its beds.')) return;
        
        await fetch(`http://localhost:5000/api/rooms/${selectedId}`, { method: 'DELETE' });
        setMsg('✅ Room deleted!');
        setSelectedId(null);
        load();
    };

    const handleEdit = () => {
        if (!selectedId) return;
        const room = rooms.find(r => r.ROOMID === selectedId);
        if (room) {
            setForm({
                RNAME: room.RNAME, RBEDNUM: room.RBEDNUM, DIAGNOSIS: room.DIAGNOSIS, 
                STATION: room.STATION, DOCTOR: room.DOCTOR || '', ROOMTYPE: room.ROOMTYPE, RPRICE: room.RPRICE || 0
            });
            setShowForm(true);
            setMsg('');
        }
    };

    const filteredRooms = rooms.filter(r => 
        search === '' || 
        r.RNAME.toLowerCase().includes(search.toLowerCase()) || 
        r.ROOMTYPE.toLowerCase().includes(search.toLowerCase()) ||
        r.STATION.toString().includes(search) ||
        r.DIAGNOSIS?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            {msg && <div className={`alert ${msg.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{msg}</div>}
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <h2 style={{ fontSize: '24px', margin: 0, color: 'var(--text)' }}>Rooms / Wards</h2>
                    <button className="btn btn-sm" style={{ padding: '4px 12px', fontSize: '13px' }} onClick={() => { setSelectedId(null); setForm({ RNAME: '', RBEDNUM: '', DIAGNOSIS: '', STATION: '', DOCTOR: '', ROOMTYPE: 'Private', RPRICE: '' }); setShowForm(true); setMsg(''); }}>＋ Add</button>
                    <button className="btn btn-sm" onClick={load}>↻</button>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <label style={{ fontSize: '16px', fontWeight: 'bold' }}>Search ::</label>
                    <input type="text" className="search-input" style={{ width: '250px' }} value={search} onChange={e => setSearch(e.target.value)} />
                </div>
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

            <div className="table-wrapper" style={{ marginBottom: '12px', maxHeight: '400px', overflowY: 'auto' }}>
                <table>
                    <thead style={{ position: 'sticky', top: 0, zIndex: 1, background: '#f8fafc' }}>
                        <tr>
                            <th style={{ textAlign: 'left' }}>Room Id</th>
                            <th style={{ textAlign: 'left' }}>Room</th>
                            <th style={{ textAlign: 'left' }}>Number of Beds</th>
                            <th style={{ textAlign: 'left' }}>Diagnosis</th>
                            <th style={{ textAlign: 'left' }}>Station</th>
                            <th style={{ textAlign: 'left' }}>Type</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? <tr><td colSpan="6" className="loading-cell"><span className="spinner" />Loading...</td></tr>
                            : filteredRooms.length === 0 ? <tr><td colSpan="6" className="loading-cell">No rooms found.</td></tr>
                            : filteredRooms.map(r => (
                                <tr key={r.ROOMID} 
                                    style={{ 
                                        cursor: 'pointer', 
                                        background: selectedId === r.ROOMID ? '#0284c7' : 'transparent',
                                        color: selectedId === r.ROOMID ? 'white' : 'inherit'
                                    }}
                                    onClick={() => setSelectedId(r.ROOMID)}>
                                    <td style={{ borderBottom: '1px solid #e2e8f0', padding: '8px' }}>{r.ROOMID}</td>
                                    <td style={{ borderBottom: '1px solid #e2e8f0', padding: '8px' }}>{r.RNAME}</td>
                                    <td style={{ borderBottom: '1px solid #e2e8f0', padding: '8px' }}>{r.RBEDNUM}</td>
                                    <td style={{ borderBottom: '1px solid #e2e8f0', padding: '8px' }}>{r.DIAGNOSIS || ''}</td>
                                    <td style={{ borderBottom: '1px solid #e2e8f0', padding: '8px' }}>{r.STATION}</td>
                                    <td style={{ borderBottom: '1px solid #e2e8f0', padding: '8px' }}>{r.ROOMTYPE}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginBottom: '24px' }}>
                <button className="btn" style={{ fontWeight: 'bold', padding: '6px 20px' }} onClick={handleEdit} disabled={!selectedId}>Edit</button>
                <button className="btn" style={{ fontWeight: 'bold', padding: '6px 20px' }} onClick={handleDelete} disabled={!selectedId}>Delete</button>
                <button className="btn" style={{ fontWeight: 'bold', padding: '6px 20px' }} onClick={() => setSelectedId(null)}>Close</button>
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
