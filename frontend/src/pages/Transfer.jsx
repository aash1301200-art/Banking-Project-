import { useEffect, useState } from 'react';
import api from '../api/axios';
import AppLayout from '../components/AppLayout';

const Transfer = () => {
  const [accounts, setAccounts] = useState([]);
  const [form, setForm] = useState({ fromAccountId: '', toAccountNumber: '', amount: '', description: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/accounts').then((res) => {
      setAccounts(res.data.accounts);
      if (res.data.accounts.length) {
        setForm((f) => ({ ...f, fromAccountId: res.data.accounts[0]._id }));
      }
    });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await api.post('/transactions/transfer', {
        ...form,
        amount: Number(form.amount),
      });
      setSuccess('Transfer completed successfully.');
      setForm((f) => ({ ...f, toAccountNumber: '', amount: '', description: '' }));
      const res = await api.get('/accounts');
      setAccounts(res.data.accounts);
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedAccount = accounts.find((a) => a._id === form.fromAccountId);

  return (
    <AppLayout>
      <div className="page-head">
        <div className="kicker">Move money</div>
        <h1>Transfer money</h1>
        <p>Send funds between your accounts or to another Ledgerline account number.</p>
      </div>

      <div className="dash-grid">
        <div className="panel">
          {error && <div className="form-error">{error}</div>}
          {success && <div className="form-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="fromAccountId">From account</label>
              <select id="fromAccountId" name="fromAccountId" required value={form.fromAccountId} onChange={handleChange}>
                {accounts.map((a) => (
                  <option key={a._id} value={a._id}>
                    {a.nickname} — •••• {a.accountNumber.slice(-4)} (${a.balance.toFixed(2)})
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="toAccountNumber">Recipient account number</label>
              <input
                id="toAccountNumber"
                name="toAccountNumber"
                required
                value={form.toAccountNumber}
                onChange={handleChange}
                placeholder="12-digit account number"
              />
            </div>
            <div className="field">
              <label htmlFor="amount">Amount (USD)</label>
              <input
                id="amount"
                name="amount"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={form.amount}
                onChange={handleChange}
                placeholder="0.00"
              />
            </div>
            <div className="field">
              <label htmlFor="description">Note (optional)</label>
              <input id="description" name="description" value={form.description} onChange={handleChange} placeholder="e.g. Rent, groceries…" />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading || !accounts.length}>
              {loading ? 'Sending…' : 'Send transfer'}
            </button>
          </form>
        </div>

        <div className="panel">
          <div className="panel-title">Sending from</div>
          <div className="panel-sub">Double-check the balance before you send.</div>
          {selectedAccount && (
            <div className="bank-card theme-ink">
              <div className="row-top">
                <span>{selectedAccount.accountType}</span>
                <span>Ledgerline</span>
              </div>
              <div>
                <div style={{ fontSize: 11, opacity: 0.6, marginBottom: 6 }}>Available balance</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 26 }}>${selectedAccount.balance.toFixed(2)}</div>
              </div>
              <div className="row-bottom">
                <div>
                  <div className="holder">Account number</div>
                  <div className="holder-name" style={{ fontFamily: 'var(--font-mono)' }}>
                    •••• {selectedAccount.accountNumber.slice(-4)}
                  </div>
                </div>
              </div>
            </div>
          )}
          <p style={{ fontSize: 12.5, color: 'var(--slate-soft)', marginTop: 16 }}>
            Transfers between Ledgerline accounts complete instantly. Funds outside your accounts
            require the recipient's exact 12-digit account number.
          </p>
        </div>
      </div>
    </AppLayout>
  );
};

export default Transfer;