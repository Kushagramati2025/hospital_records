import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true); setError(null);
        try {
            const res = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            const data = await res.json();
            if (data.success) { setUser(data.user); navigate('/'); }
            else setError(data.message || 'Invalid username or password.');
        } catch {
            setError('Cannot connect to the server. Please make sure the backend is running on port 5000.');
        }
        setLoading(false);
    };

    return (
        <div className="login-page">
            {/* Dot pattern overlay */}
            <div className="login-dots" />

            <div className="login-card">
                {/* Gradient header section */}
                <div className="login-card-top">
                    <span className="login-top-icon">🏥</span>
                    <h1>Hospital Records</h1>
                    <p>Management System — Please sign in to continue</p>
                </div>

                {/* Form body */}
                <div className="login-card-body">
                    <form onSubmit={handleLogin} autoComplete="on">
                        <div className="input-row">
                            <label>Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                autoFocus
                                required
                                autoComplete="username"
                            />
                        </div>

                        <div className="input-row">
                            <label>Password</label>
                            {/* Wrapper for show/hide */}
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    autoComplete="current-password"
                                    style={{ paddingRight: '42px' }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(p => !p)}
                                    style={{
                                        position: 'absolute', right: '12px', top: '50%',
                                        transform: 'translateY(-50%)',
                                        border: 'none', background: 'none',
                                        cursor: 'pointer', fontSize: '16px',
                                        color: 'var(--text-muted)', padding: '0',
                                        lineHeight: 1,
                                    }}
                                    tabIndex={-1}
                                    title={showPass ? 'Hide password' : 'Show password'}
                                >
                                    {showPass ? '🙈' : '👁️'}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="error-msg">⚠️ {error}</div>
                        )}

                        <button type="submit" className="btn-login" disabled={loading}>
                            {loading ? '⏳ Authenticating...' : '🔐 Sign In'}
                        </button>
                        <button
                            type="button"
                            className="btn-login-secondary"
                            onClick={() => { setUsername(''); setPassword(''); setError(null); }}
                        >
                            ✕ Clear
                        </button>
                    </form>

                    <div style={{
                        marginTop: '22px',
                        paddingTop: '16px',
                        borderTop: '1px solid var(--border)',
                        textAlign: 'center',
                    }}>
                        <p style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                            Hospital Records Management System v2.0<br />
                            <span style={{ color: 'var(--border-2)' }}>Powered by Node.js + React</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
