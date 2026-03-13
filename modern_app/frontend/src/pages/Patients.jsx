import { useEffect, useState } from 'react';
import PatientForm from '../components/PatientForm';

const Patients = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingPatient, setEditingPatient] = useState(null);
    const [search, setSearch] = useState('');

    const loadPatients = () => {
        setLoading(true);
        fetch('http://localhost:5000/api/patients')
            .then(r => r.json())
            .then(setPatients)
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadPatients(); }, []);

    const filtered = patients.filter(p =>
        `${p.FNAME} ${p.LNAME} ${p.CASENUM}`.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="action-bar">
                <button className="btn btn-teal" onClick={() => setShowForm(true)}>＋ New Patient</button>
                <button className="btn" onClick={loadPatients}>↻ Refresh</button>
                <div style={{ marginLeft: 'auto' }}>
                    <input className="search-input" placeholder="🔍  Search by name or case #..."
                        value={search} onChange={e => setSearch(e.target.value)} />
                </div>
            </div>

            {showForm && (
                <PatientForm
                    onClose={() => setShowForm(false)}
                    onSuccess={() => { loadPatients(); setShowForm(false); }}
                />
            )}

            {editingPatient && (
                <PatientForm
                    patient={editingPatient}
                    onClose={() => setEditingPatient(null)}
                    onSuccess={() => { loadPatients(); setEditingPatient(null); }}
                />
            )}

            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Case No.</th><th>First Name</th><th>Last Name</th>
                            <th>Gender</th><th>Date of Birth</th><th>Address</th><th>Contact</th><th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="8" className="loading-cell"><span className="spinner" />Loading records...</td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan="8" className="loading-cell">No records found.</td></tr>
                        ) : filtered.map(p => (
                            <tr key={p.CASENUM}>
                                <td><strong>{p.CASENUM}</strong></td>
                                <td>{p.FNAME}</td>
                                <td><strong>{p.LNAME}</strong></td>
                                <td>{p.GENDER || '—'}</td>
                                <td>{p.DBIRTH ? new Date(p.DBIRTH).toLocaleDateString() : '—'}</td>
                                <td style={{ maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={p.PADD}>{p.PADD || '—'}</td>
                                <td>{p.TELNO || '—'}</td>
                                <td>
                                    <span className={`badge ${p.ADMITTED ? 'badge-admitted' : 'badge-out'}`}>
                                        {p.ADMITTED ? 'Admitted' : 'Outpatient'}
                                    </span>
                                </td>
                                <td>
                                    <button className="btn btn-sm" onClick={() => setEditingPatient(p)}>View / Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="table-footer">Total: {patients.length} patients &nbsp;|&nbsp; Filtered: {filtered.length}</div>
            </div>
        </div>
    );
};

export default Patients;
