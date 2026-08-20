import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import AppLayout from '../components/AppLayout';
import { useAuth } from '../context/AuthContext';

const categoryIcon = {
  Transfer: '💸',
  Deposit: '⬇️',
  Payment: '🧾',
  General: '💰',
};

const Dashboard = () => {
  const { user } = useAuth();
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [accRes, txnRes] = await Promise.all([
          api.get('/accounts'),
          api.get('/transactions?limit=6'),
        ]);
        setAccounts(accRes.data.accounts);
        setTransactions(txnRes.data.transactions);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0);
  const primary = accounts.find((a) => a.isPrimary) || accounts[0];

  const isIncoming = (txn) => txn.toAccount && primary && txn.toAccount._id === primary._id;

  return (
    <AppLayout>
      <div className="page-head">
        <div className="kicker">Overview</div>
        <h1>Welcome back, {user?.fullName?.split(' ')[0]}.</h1>
        <p>Here's where things stand across your accounts today.</p>
      </div>

      {loading ? (
        <div className="loading-block">Fetching your accounts…</div>
      ) : (
        <>
          <div className="stat-grid">
            <div className="stat-card">
              <div className="label">Total balance <span>💰</span></div>
              <div className="value">${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
              <div className="delta">Across {accounts.length} account{accounts.length !== 1 ? 's' : ''}</div>
            </div>
            <div className="stat-card">
              <div className="label">Primary account <span>🏦</span></div>
              <div className="value" style={{ fontSize: 18 }}>{primary?.nickname || '—'}</div>
              <div className="delta" style={{ color: 'var(--slate-soft)' }}>
                {primary ? `•••• ${primary.accountNumber.slice(-4)}` : 'No accounts yet'}
              </div>
            </div>
            <div className="stat-card">
              <div className="label">Recent activity <span>📜</span></div>
              <div className="value">{transactions.length}</div>
              <div className="delta" style={{ color: 'var(--slate-soft)' }}>Transactions this view</div>
            </div>
          </div>

          <div className="dash-grid">
            <div className="panel">
              <div className="panel-title">Recent transactions</div>
              <div className="panel-sub">Your latest activity, most recent first.</div>

              {transactions.length === 0 ? (
                <div className="empty-state">
                  <h3>No transactions yet</h3>
                  <p>Make your first transfer to see activity here.</p>
                </div>
              ) : (
                <div className="ledger-stripe">
                  {transactions.map((t) => {
                    const incoming = isIncoming(t) || t.type === 'deposit';
                    return (
                      <div className="txn-row" key={t._id}>
                        <div className="txn-left">
                          <div className="txn-icon">{categoryIcon[t.category] || '💰'}</div>
                          <div>
                            <div className="txn-desc">{t.description}</div>
                            <div className="txn-meta">{new Date(t.createdAt).toLocaleString()}</div>
                          </div>
                        </div>
                        <div className={`txn-amount ${incoming ? 'pos' : 'neg'}`}>
                          {incoming ? '+' : '−'}${t.amount.toFixed(2)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <div style={{ marginTop: 18 }}>
                <Link to="/transactions" className="btn btn-outline btn-sm">View full history</Link>
              </div>
            </div>

            <div className="panel">
              <div className="panel-title">Your accounts</div>
              <div className="panel-sub">Balances across checking and savings.</div>
              {accounts.map((a) => (
                <div key={a._id} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid var(--rule)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{a.nickname}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>${a.balance.toFixed(2)}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--slate-soft)', fontFamily: 'var(--font-mono)' }}>
                    •••• {a.accountNumber.slice(-4)}
                  </div>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                <Link to="/transfer" className="btn btn-primary btn-sm">Send money</Link>
                <Link to="/accounts" className="btn btn-outline btn-sm">Manage</Link>
              </div>
            </div>
          </div>
        </>
      )}
    </AppLayout>
  );
};

export default Dashboard;
