import { useEffect, useState } from 'react';
import api from '../api/axios';
import AppLayout from '../components/AppLayout';

const Accounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    const res = await api.get('/accounts');
    setAccounts(res.data.accounts);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const openSavings = async () => {
    setCreating(true);
    setError('');
    try {
      await api.post('/accounts', { accountType: 'savings', nickname: 'My Savings' });
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not open account');
    } finally {
      setCreating(false);
    }
  };

  const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);

  return (
    <AppLayout>
      <div className="page-head">
        <div className="kicker">Your holdings</div>
        <h1>Accounts</h1>
        <p>Every account you hold with Ledgerline, and what's in it.</p>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="stat-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="stat-card">
          <div className="label">Total across accounts <span>💰</span></div>
          <div className="value">${totalBalance.toFixed(2)}</div>
        </div>
        <div className="stat-card">
          <div className="label">Open accounts <span>🏦</span></div>
          <div className="value">{accounts.length}</div>
        </div>
      </div>

      {loading ? (
        <div className="loading-block">Loading accounts…</div>
      ) : (
        <div>
          {accounts.map((a) => (
            <div className="account-row" key={a._id}>
              <div>
                <div className="acc-type">{a.accountType}{a.isPrimary ? ' · primary' : ''}</div>
                <div className="acc-name">{a.nickname}</div>
                <div className="acc-number">{a.accountNumber}</div>
              </div>
              <div>
                <div className="acc-balance">${a.balance.toFixed(2)}</div>
                <div style={{ textAlign: 'right', marginTop: 6 }}>
                  <span className={`badge ${a.status}`}>{a.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button className="btn btn-dark" onClick={openSavings} disabled={creating}>
        {creating ? 'Opening…' : '+ Open a savings account'}
      </button>
    </AppLayout>
  );
};

export default Accounts;