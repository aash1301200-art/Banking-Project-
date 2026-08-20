import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/transfer', label: 'Transfer Money', icon: '💸' },
  { to: '/transactions', label: 'Transaction History', icon: '📜' },
  { to: '/cards', label: 'Cards', icon: '💳' },
  { to: '/accounts', label: 'Accounts', icon: '🏦' },
  { to: '/profile', label: 'Profile', icon: '👤' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.fullName
    ? user.fullName.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : '??';

  return (
    <>
      <div className="mobile-topbar">
        <div className="sidebar-brand" style={{ padding: 0 }}>
          <span>🏦 Ledgerline</span>
        </div>
        <button className="btn btn-outline btn-sm" style={{ color: '#fff', borderColor: '#555' }} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-brand">🏦 Ledgerline</div>
        <nav className="sidebar-nav">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              <span className="ic">{l.icon}</span>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar" style={{ background: user?.avatarColor || '#1c6b4f' }}>
              {initials}
            </div>
            <div>
              <div className="name">{user?.fullName}</div>
              <div className="email">{user?.email}</div>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <span className="ic">🚪</span> Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;