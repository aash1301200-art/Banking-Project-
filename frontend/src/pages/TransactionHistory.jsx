import { useEffect, useMemo, useState } from 'react';
import api from '../api/axios';
import AppLayout from '../components/AppLayout';

const categoryIcon = {
  Transfer: '💸',
  Deposit: '⬇️',
  Payment: '🧾',
  General: '💰',
};

const filters = ['All', 'Transfer', 'Deposit', 'Payment'];

const TransactionHistory = () => {
  const [transactions, setTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [txnRes, accRes] = await Promise.all([
          api.get('/transactions'),
          api.get('/accounts'),
        ]);
        setTransactions(txnRes.data.transactions);
        setAccounts(accRes.data.accounts);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const myAccountIds = useMemo(() => new Set(accounts.map((a) => a._id)), [accounts]);

  const filtered = transactions.filter((t) =>
    activeFilter === 'All' ? true : (t.category || '').toLowerCase() === activeFilter.toLowerCase()
  );

  const isIncoming = (t) => t.toAccount && myAccountIds.has(t.toAccount._id) && (!t.fromAccount || !myAccountIds.has(t.fromAccount._id) || t.type === 'deposit');

  return (
    <AppLayout>
      <div className="page-head">
        <div className="kicker">Records</div>
        <h1>Transaction history</h1>
        <p>A full, searchable ledger of every deposit, transfer, and payment.</p>
      </div>

      <div className="table-filters">
        {filters.map((f) => (
          <button key={f} className={`chip-filter ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <div className="panel">
        {loading ? (
          <div className="loading-block">Loading transactions…</div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <h3>Nothing here yet</h3>
            <p>Transactions matching this filter will show up here.</p>
          </div>
        ) : (
          <div className="ledger-stripe">
            {filtered.map((t) => {
              const incoming = isIncoming(t);
              return (
                <div className="txn-row" key={t._id}>
                  <div className="txn-left">
                    <div className="txn-icon">{categoryIcon[t.category] || '💰'}</div>
                    <div>
                      <div className="txn-desc">{t.description}</div>
                      <div className="txn-meta">
                        {new Date(t.createdAt).toLocaleString()} · {t.reference}
                        {t.fromAccount && ` · from •••• ${t.fromAccount.accountNumber?.slice(-4)}`}
                        {t.toAccount && ` · to •••• ${t.toAccount.accountNumber?.slice(-4)}`}
                      </div>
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
      </div>
    </AppLayout>
  );
};

export default TransactionHistory;