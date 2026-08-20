import { useEffect, useState } from 'react';
import api from '../api/axios';
import AppLayout from '../components/AppLayout';

const themeFor = (i) => ['theme-ink', 'theme-emerald', 'theme-gold'][i % 3];

const Cards = () => {
  const [cards, setCards] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [issuing, setIssuing] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    const [cardRes, accRes] = await Promise.all([api.get('/cards'), api.get('/accounts')]);
    setCards(cardRes.data.cards);
    setAccounts(accRes.data.accounts);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const issueCard = async () => {
    if (!accounts.length) return;
    setIssuing(true);
    setError('');
    try {
      await api.post('/cards', { accountId: accounts[0]._id, cardType: 'debit', network: 'visa' });
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not issue card');
    } finally {
      setIssuing(false);
    }
  };

  const toggleLock = async (card) => {
    const newStatus = card.status === 'active' ? 'locked' : 'active';
    await api.put(`/cards/${card._id}/status`, { status: newStatus });
    await load();
  };

  return (
    <AppLayout>
      <div className="page-head">
        <div className="kicker">Plastic & digital</div>
        <h1>Cards</h1>
        <p>Manage debit cards linked to your accounts. Lock instantly if something feels off.</p>
      </div>

      {error && <div className="form-error">{error}</div>}

      {loading ? (
        <div className="loading-block">Loading cards…</div>
      ) : (
        <>
          <div className="card-grid">
            {cards.map((c, i) => (
              <div key={c._id}>
                <div className={`bank-card ${themeFor(i)}`}>
                  <div className="row-top">
                    <span>{c.cardType}</span>
                    <span>{c.network}</span>
                  </div>
                  <div className="number">•••• •••• •••• {c.cardNumber.slice(-4)}</div>
                  <div className="row-bottom">
                    <div>
                      <div className="holder">Card holder</div>
                      <div className="holder-name">{c.cardHolder}</div>
                    </div>
                    <div>
                      <div className="holder">Expires</div>
                      <div className="holder-name">{String(c.expiryMonth).padStart(2, '0')}/{String(c.expiryYear).slice(-2)}</div>
                    </div>
                    <span className="status-pill">{c.status}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
                  <button className="btn btn-outline btn-sm" onClick={() => toggleLock(c)}>
                    {c.status === 'active' ? 'Lock card' : 'Unlock card'}
                  </button>
                  <span className={`badge ${c.status}`} style={{ display: 'flex', alignItems: 'center' }}>
                    Limit ${c.spendingLimit}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {cards.length === 0 && (
            <div className="panel empty-state">
              <h3>No cards issued yet</h3>
              <p>Issue a debit card linked to your primary account.</p>
            </div>
          )}

          <div style={{ marginTop: 24 }}>
            <button className="btn btn-primary" onClick={issueCard} disabled={issuing || !accounts.length}>
              {issuing ? 'Issuing…' : '+ Issue new card'}
            </button>
          </div>
        </>
      )}
    </AppLayout>
  );
};

export default Cards;