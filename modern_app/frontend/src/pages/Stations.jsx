import { useEffect, useState } from 'react';

const Stations = () => {
    const [stations, setStations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState('');
    const [adding, setAdding] = useState(false);

    const load = () => {
        setLoading(true);
        fetch('http://localhost:5000/api/stations')
            .then(r => r.json())
            .then(setStations)
            .finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleAdd = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        setAdding(true);
        try {
            const res = await fetch('http://localhost:5000/api/stations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ STATION_NAME: name })
            });
            if (res.ok) {
                setName('');
                load();
            }
        } catch (err) { alert('Error adding station'); }
        setAdding(false);
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this station?')) return;
        try {
            await fetch(`http://localhost:5000/api/stations/${id}`, { method: 'DELETE' });
            load();
        } catch (err) { alert('Error deleting'); }
    };

    return (
        <div>
            <div className="card" style={{ marginBottom: '20px', maxWidth: '500px' }}>
                <h3 style={{ marginBottom: '15px' }}>🏥 Add New Station</h3>
                <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px' }}>
                    <input 
                        className="search-input" 
                        style={{ flex: 1 }}
                        placeholder="e.g. ICU, Pediatrics, Maternity Ward..." 
                        value={name} 
                        onChange={e => setName(e.target.value)} 
                        required 
                    />
                    <button type="submit" className="btn btn-teal" disabled={adding}>
                        {adding ? 'Adding...' : '➕ Add Station'}
                    </button>
                </form>
            </div>

            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th style={{ width: '80px' }}>ID</th>
                            <th>Station Name</th>
                            <th style={{ width: '100px', textAlign: 'center' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="3" className="loading-cell"><span className="spinner" />Loading...</td></tr>
                        ) : stations.length === 0 ? (
                            <tr><td colSpan="3" className="loading-cell">No stations found.</td></tr>
                        ) : stations.map(s => (
                            <tr key={s.STATIONID}>
                                <td>{s.STATIONID}</td>
                                <td><strong>{s.STATION_NAME}</strong></td>
                                <td style={{ textAlign: 'center' }}>
                                    <button 
                                        onClick={() => handleDelete(s.STATIONID)}
                                        style={{ background: 'transparent', border: 'none', color: '#EF4444', cursor: 'pointer', fontWeight: 'bold' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Stations;
