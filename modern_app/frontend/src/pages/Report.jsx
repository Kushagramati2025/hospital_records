import { useEffect, useState } from 'react';

const Report = () => {
    const [mode, setMode] = useState('admitted');
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');

    const load = (m) => {
        setLoading(true); setMode(m); setSearch('');
        fetch(`http://localhost:5000/api/report/${m}`)
            .then(r => r.json()).then(setData).finally(() => setLoading(false));
    };

    useEffect(() => { load('admitted'); }, []);

    const filtered = data.filter(d => {
        const s = search.toLowerCase();
        return `${d.FNAME} ${d.LNAME} ${d.CASENUM}`.toLowerCase().includes(s);
    });

    return (
        <div>
            {/* Controls */}
            <div className="card" style={{ marginBottom: '16px', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                    <label className="radio-label">
                        <input type="radio" name="rmode" checked={mode === 'admitted'} onChange={() => load('admitted')} />
                        🛏️ Admitted Patients
                    </label>
                    <label className="radio-label">
                        <input type="radio" name="rmode" checked={mode === 'discharged'} onChange={() => load('discharged')} />
                        ✅ Discharged Patients
                    </label>
                </div>
                <button className="btn btn-sm" onClick={() => load(mode)}>↻ Refresh</button>
                <div style={{ marginLeft: 'auto' }}>
                    <input className="search-input" placeholder="🔍 Search by name or case #..."
                        value={search} onChange={e => setSearch(e.target.value)} />
                </div>
            </div>

            {/* Summary stat */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
                <div style={{ padding: '10px 18px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }}>
                    <strong style={{ fontSize: '22px', display: 'block', color: 'var(--text)' }}>{data.length}</strong>
                    <span style={{ color: 'var(--text-muted)' }}>Total {mode === 'admitted' ? 'Admitted' : 'Discharged'}</span>
                </div>
                <div style={{ padding: '10px 18px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }}>
                    <strong style={{ fontSize: '22px', display: 'block', color: 'var(--text)' }}>{filtered.length}</strong>
                    <span style={{ color: 'var(--text-muted)' }}>Matching Search</span>
                </div>
            </div>

            <div className="table-wrapper">
                {mode === 'admitted' ? (
                    <table>
                        <thead>
                            <tr>
                                <th>Case #</th><th>First Name</th><th>Last Name</th>
                                <th>Gender</th><th>Date Admitted</th>
                                <th>Diagnosis</th><th>Doctor</th><th>Room</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="8" className="loading-cell"><span className="spinner" />Loading...</td></tr>
                            ) : filtered.length === 0 ? (
                                <tr><td colSpan="8" className="loading-cell">No records found.</td></tr>
                            ) : filtered.map((d, i) => (
                                <tr key={i}>
                                    <td><strong>{d.CASENUM}</strong></td>
                                    <td>{d.FNAME}</td>
                                    <td><strong>{d.LNAME}</strong></td>
                                    <td>{d.GENDER}</td>
                                    <td>{new Date(d.DATEADMIT).toLocaleDateString()}</td>
                                    <td>{d.ADMITTINGDIAGNOSIS}</td>
                                    <td>{d.DOCNAME}</td>
                                    <td>{d.RNAME}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Case #</th><th>First Name</th><th>Last Name</th>
                                <th>Gender</th><th>Date Discharged</th>
                                <th>Final Diagnosis</th><th>ICD Code</th><th>Disposition</th><th>Result</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="9" className="loading-cell"><span className="spinner" />Loading...</td></tr>
                            ) : filtered.length === 0 ? (
                                <tr><td colSpan="9" className="loading-cell">No discharged patients found.</td></tr>
                            ) : filtered.map((d, i) => (
                                <tr key={i}>
                                    <td><strong>{d.CASENUM}</strong></td>
                                    <td>{d.FNAME}</td>
                                    <td><strong>{d.LNAME}</strong></td>
                                    <td>{d.GENDER}</td>
                                    <td>{new Date(d.DISCHARGEDDATE).toLocaleDateString()}</td>
                                    <td>{d.FINALDIAGNOSIS}</td>
                                    <td>{d.ICD_RUVCODE}</td>
                                    <td>
                                        <span className="badge" style={{
                                            background: d.DISPOSISTION === 'Discharge' ? '#D1FAE5' : '#FEF3C7',
                                            color: d.DISPOSISTION === 'Discharge' ? '#065F46' : '#92400E'
                                        }}>{d.DISPOSISTION}</span>
                                    </td>
                                    <td>
                                        <span className="badge" style={{
                                            background: d.RESULT === 'Recovered' ? '#D1FAE5' : d.RESULT === 'Died' ? '#FEE2E2' : '#FEF3C7',
                                            color: d.RESULT === 'Recovered' ? '#065F46' : d.RESULT === 'Died' ? '#991B1B' : '#92400E'
                                        }}>{d.RESULT}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                <div className="table-footer">
                    {mode === 'admitted' ? '🛏️ Currently admitted patients' : '✅ Discharged patient records'} &nbsp;·&nbsp; {data.length} total
                </div>
            </div>
        </div>
    );
};

export default Report;
