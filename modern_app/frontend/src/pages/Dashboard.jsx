import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({ patients: 0, admitted: 0, doctors: 0, rooms: 0, diagnoses: 0, newborns: 0 });
    const [time, setTime] = useState(new Date());
    const [loading, setLoading] = useState(true);

    // Live clock
    useEffect(() => {
        const tick = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(tick);
    }, []);

    // Fetch stats
    useEffect(() => {
        Promise.all([
            fetch('http://localhost:5000/api/patients').then(r => r.json()),
            fetch('http://localhost:5000/api/doctors').then(r => r.json()),
            fetch('http://localhost:5000/api/rooms').then(r => r.json()),
            fetch('http://localhost:5000/api/diagnosis').then(r => r.json()),
            fetch('http://localhost:5000/api/newborn').then(r => r.json()),
        ]).then(([pts, docs, rooms, dx, nb]) => {
            setStats({
                patients: pts.length,
                admitted: pts.filter(p => p.ADMITTED === 1).length,
                doctors: docs.length,
                rooms: rooms.length,
                diagnoses: dx.length,
                newborns: nb.length,
            });
        }).catch(() => { }).finally(() => setLoading(false));
    }, []);

    const statCards = [
        { icon: '👤', label: 'Total Patients', value: stats.patients },
        { icon: '🛏️', label: 'Admitted Now', value: stats.admitted },
        { icon: '👨‍⚕️', label: 'Physicians', value: stats.doctors },
        { icon: '🏥', label: 'Rooms', value: stats.rooms },
        { icon: '🔬', label: 'Diagnosis Codes', value: stats.diagnoses },
        { icon: '👶', label: 'Newborn Records', value: stats.newborns },
    ];

    const quickLinks = [
        { icon: '🚑', text: 'Admit a New Patient', sub: 'Register admission to a room/bed', path: '/admissions' },
        { icon: '👤', text: 'Register New Patient', sub: 'Add a new patient record', path: '/patients' },
        { icon: '✅', text: 'Process a Discharge', sub: 'Complete a patient discharge', path: '/discharge' },
        { icon: '📊', text: 'View Reports', sub: 'Admitted & discharged reports', path: '/report' },
    ];

    const fmt = d => d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const fmtDate = d => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

    return (
        <div>
            {/* ── HERO ── */}
            <div className="dashboard-hero">
                <div className="dashboard-hero-content">
                    <h1>Welcome Back 👋</h1>
                    <p>Hospital Records Management System — Live Dashboard</p>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '14px', flexWrap: 'wrap' }}>
                        {[
                            { label: 'Admitted', value: stats.admitted, color: '#5DDFF0' },
                            { label: 'Available Physicians', value: stats.doctors, color: '#81D4FA' },
                        ].map(p => (
                            <div key={p.label} style={{
                                padding: '6px 14px',
                                background: 'rgba(255,255,255,.08)',
                                border: '1px solid rgba(255,255,255,.12)',
                                borderRadius: '20px',
                                fontSize: '12px',
                                color: 'rgba(255,255,255,.8)',
                                backdropFilter: 'blur(6px)',
                            }}>
                                <strong style={{ color: p.color }}>{loading ? '—' : p.value}</strong> {p.label}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="hero-time">
                    <div className="time">{fmt(time)}</div>
                    <div className="date-str">{fmtDate(time)}</div>
                </div>
            </div>

            {/* ── STAT CARDS ── */}
            <div className="stat-row">
                {statCards.map((s, i) => (
                    <div className="stat-card" key={i}>
                        <div className="stat-icon">{s.icon}</div>
                        <div className="stat-content">
                            <div className="stat-num">{loading ? '—' : s.value}</div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ── BOTTOM PANELS ── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>

                {/* Quick Links */}
                <div className="card">
                    <div style={{ fontWeight: 800, fontSize: '13.5px', marginBottom: '14px', color: 'var(--text)', letterSpacing: '-.1px' }}>
                        ⚡ Quick Actions
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {quickLinks.map((l, i) => (
                            <Link key={i} to={l.path} className="quick-link">
                                <div className="quick-link-icon">{l.icon}</div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '12.5px', color: 'var(--text)' }}>{l.text}</div>
                                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>{l.sub}</div>
                                </div>
                                <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '14px' }}>›</span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* System Info */}
                <div className="card">
                    <div style={{ fontWeight: 800, fontSize: '13.5px', marginBottom: '14px', color: 'var(--text)', letterSpacing: '-.1px' }}>
                        ℹ️ System Information
                    </div>

                    {[
                        { label: 'Application', value: 'Hospital Records v2.0' },
                        { label: 'Database', value: 'MySQL — hospitaldb' },
                        { label: 'Backend', value: 'Node.js + Express' },
                        { label: 'Frontend', value: 'React + Vite' },
                        { label: 'Server Time', value: new Date().toLocaleTimeString() },
                    ].map(row => (
                        <div key={row.label} style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            padding: '9px 0', borderBottom: '1px solid var(--border)',
                            fontSize: '12px',
                        }}>
                            <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{row.label}</span>
                            <strong style={{
                                color: 'var(--text)', fontSize: '12.5px',
                                background: 'var(--surface-2)', padding: '2px 10px',
                                borderRadius: '20px', border: '1px solid var(--border)',
                            }}>{row.value}</strong>
                        </div>
                    ))}

                    {/* Status indicator */}
                    <div style={{
                        marginTop: '12px', padding: '10px 14px',
                        background: 'linear-gradient(135deg,rgba(16,185,129,.06),rgba(0,150,136,.04))',
                        border: '1px solid rgba(16,185,129,.2)', borderRadius: '10px',
                        display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 600, color: '#065F46',
                    }}>
                        <span style={{ fontSize: '8px', color: '#10B981', filter: 'drop-shadow(0 0 4px #10B981)', animation: 'pulse 2s ease-in-out infinite' }}>●</span>
                        All systems operational
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
