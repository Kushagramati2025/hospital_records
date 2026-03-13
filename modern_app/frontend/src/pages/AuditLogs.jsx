import { useEffect, useState } from 'react';

const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        fetch('http://localhost:5000/api/audit')
            .then(r => r.json())
            .then(setLogs)
            .finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    return (
        <div>
            <div className="action-bar">
                <button className="btn" onClick={load}>↻ Refresh Logs</button>
                <div style={{ marginLeft: 'auto', padding: '8px 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '13px' }}>
                    Showing latest 100 activity events
                </div>
            </div>

            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th style={{ width: '80px' }}>Log ID</th>
                            <th>Timestamp</th>
                            <th>User Name</th>
                            <th>Action / Activity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="4" className="loading-cell"><span className="spinner" />Loading logs...</td></tr>
                        ) : logs.length === 0 ? (
                            <tr><td colSpan="4" className="loading-cell">No activity logs found.</td></tr>
                        ) : logs.map(l => (
                            <tr key={l.LOGID}>
                                <td><strong style={{ color: 'var(--text-muted)' }}>#{l.LOGID}</strong></td>
                                <td style={{ color: 'var(--text-light)' }}>{new Date(l.TIMESTAMP).toLocaleString()}</td>
                                <td>
                                    <span style={{ background: '#E0F2FE', color: '#0369A1', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                                        {l.USER_NAME}
                                    </span>
                                </td>
                                <td>{l.ACTION}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AuditLogs;
