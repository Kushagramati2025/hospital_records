import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';

const navItems = [
    { name: 'Dashboard', path: '/', icon: '🏠', roles: ['Administrator', 'ER', 'Station 1', 'Station 2'] },
    { name: 'Rooms & Beds', path: '/rooms-beds', icon: '🛏️', roles: ['Administrator', 'ER', 'Station 1', 'Station 2'] },
    { name: 'Patients', path: '/patients', icon: '👤', roles: ['Administrator', 'ER', 'Station 1', 'Station 2'] },
    { name: 'Admitting / ER', path: '/admissions', icon: '🚑', roles: ['Administrator', 'ER'] },
    { name: 'Discharge', path: '/discharge', icon: '✅', roles: ['Administrator', 'Station 1', 'Station 2'] },
    { name: 'Newborn', path: '/newborns', icon: '👶', roles: ['Administrator', 'Station 1'] },
    { name: 'Physicians', path: '/physicians', icon: '👨‍⚕️', roles: ['Administrator'] },
    { name: 'Diagnosis', path: '/diagnosis', icon: '🔬', roles: ['Administrator'] },
    { name: 'Billing', path: '/billing', icon: '💰', roles: ['Administrator'] },
    { name: 'Manage Users', path: '/manage-users', icon: '👥', roles: ['Administrator'] },
    { name: 'Reports', path: '/report', icon: '📊', roles: ['Administrator'] },
    { name: 'Stations', path: '/stations', icon: '🏥', roles: ['Administrator'] },
    { name: 'Audit Logs', path: '/audit', icon: '📝', roles: ['Administrator'] },
];

const Layout = ({ user, onLogout }) => {
    const location = useLocation();
    if (!user) return <Navigate to="/login" replace />;

    const visible = navItems.filter(n => n.roles.includes(user.type));
    const currentPage = visible.find(n =>
        n.path === '/' ? location.pathname === '/' : location.pathname.startsWith(n.path)
    );

    const isActive = (path) =>
        path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

    return (
        <div className="app-shell">
            {/* ── SIDEBAR ── */}
            <aside className="sidebar">
                {/* Animated top strip */}
                <div className="sidebar-strip" />

                {/* Logo */}
                <div className="sidebar-header">
                    <Link to="/" className="sidebar-logo">
                        <div className="sidebar-logo-icon">🏥</div>
                        <div className="sidebar-logo-text">
                            Hospital Records
                            <span>Management System</span>
                        </div>
                    </Link>
                </div>

                {/* Nav */}
                <nav className="sidebar-nav">
                    <div className="nav-section-label">Menu</div>
                    {visible.map(item => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Footer */}
                <div className="sidebar-footer">
                    <div className="user-card">
                        <div className="user-avatar">
                            {(user.name || user.user_name || 'U')[0].toUpperCase()}
                        </div>
                        <div className="user-info">
                            <div className="user-name">{user.name || user.user_name}</div>
                            <div className="user-role">{user.type}</div>
                        </div>
                    </div>
                    <button className="btn-logout" onClick={onLogout}>
                        🚪 Sign Out
                    </button>
                </div>
            </aside>

            {/* ── MAIN ── */}
            <div className="main-content">
                <header className="topbar">
                    <span className="topbar-title">
                        {currentPage
                            ? `${currentPage.icon}  ${currentPage.name}`
                            : '🏥  Hospital Records'}
                    </span>
                    <span className="topbar-badge">{user.type}</span>
                    <span className="topbar-date">
                        📅 {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                </header>

                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
