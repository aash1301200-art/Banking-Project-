import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import AppLayout from '../components/AppLayout';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [notif, setNotif] = useState(user?.notificationsEnabled ?? true);
  const [twoFA, setTwoFA] = useState(user?.twoFactorEnabled ?? false);
  const [msg, setMsg] = useState('');

  const persist = async (patch) => {
    const { data } = await api.put('/users/settings', patch);
    updateUser(data.user);
    setMsg('Preferences saved.');
    setTimeout(() => setMsg(''), 2000);
  };

  const toggleNotif = () => {
    const next = !notif;
    setNotif(next);
    persist({ notificationsEnabled: next });
  };

  const toggleTwoFA = () => {
    const next = !twoFA;
    setTwoFA(next);
    persist({ twoFactorEnabled: next });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppLayout>
      <div className="page-head">
        <div className="kicker">Preferences</div>
        <h1>Settings</h1>
        <p>Control notifications, security preferences, and your session.</p>
      </div>

      {msg && <div className="form-success">{msg}</div>}

      <div className="panel" style={{ marginBottom: 20 }}>
        <div className="panel-title">Notifications</div>
        <div className="panel-sub">How we let you know about account activity.</div>
        <div className="settings-row">
          <div>
            <div className="title">Email & push notifications</div>
            <div className="desc">Get notified about transfers, deposits, and card activity.</div>
          </div>
          <button className={`toggle ${notif ? 'on' : ''}`} onClick={toggleNotif} aria-label="Toggle notifications">
            <span className="knob" />
          </button>
        </div>
      </div>

      <div className="panel" style={{ marginBottom: 20 }}>
        <div className="panel-title">Security</div>
        <div className="panel-sub">Extra protection for your account.</div>
        <div className="settings-row">
          <div>
            <div className="title">Two-factor authentication</div>
            <div className="desc">Require a second step when signing in from a new device.</div>
          </div>
          <button className={`toggle ${twoFA ? 'on' : ''}`} onClick={toggleTwoFA} aria-label="Toggle two-factor authentication">
            <span className="knob" />
          </button>
        </div>
      </div>

      <div className="panel">
        <div className="panel-title">Session</div>
        <div className="panel-sub">Sign out of Ledgerline on this device.</div>
        <button className="btn btn-danger-outline" onClick={handleLogout}>🚪 Log out</button>
      </div>
    </AppLayout>
  );
};

export default Settings;