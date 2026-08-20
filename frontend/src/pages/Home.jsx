import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';

const features = [
  {
    idx: '01',
    title: 'Instant transfers',
    desc: 'Move money between your own accounts or to anyone else\'s in seconds, with a running ledger of every move.',
  },
  {
    idx: '02',
    title: 'Every transaction, logged',
    desc: 'A complete, searchable history of deposits, transfers, and payments — filterable by account or category.',
  },
  {
    idx: '03',
    title: 'Cards you control',
    desc: 'Issue debit cards for any account, lock them instantly, and set spending limits from your dashboard.',
  },
  {
    idx: '04',
    title: 'Multiple accounts',
    desc: 'Open checking and savings accounts under one login, each with its own number and balance.',
  },
  {
    idx: '05',
    title: 'Built-in security',
    desc: 'Passwords are hashed, sessions are token-based, and every route is protected end to end.',
  },
  {
    idx: '06',
    title: 'One clear dashboard',
    desc: 'Balances, recent activity, and account health, laid out like a well-kept ledger, not a dashboard maze.',
  },
];

const Home = () => {
  return (
    <div className="public-shell">
      <PublicNavbar />

      <section className="hero">
        <div>
          <div className="eyebrow">Ledgerline · Digital Banking</div>
          <h1>Banking that reads like a clean, honest ledger.</h1>
          <p className="lede">
            Open accounts, move money, and track every transaction in one place — built for people
            who want their finances to be legible, not gamified.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">Open an account</Link>
            <Link to="/login" className="btn btn-outline">Log in</Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="num">128k+</div>
              <div className="label">Accounts opened</div>
            </div>
            <div className="hero-stat">
              <div className="num">$2.4B</div>
              <div className="label">Moved this year</div>
            </div>
            <div className="hero-stat">
              <div className="num">99.98%</div>
              <div className="label">Uptime</div>
            </div>
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card-top">
            <span className="hero-card-net">Primary Checking</span>
            <span className="hero-card-net">VISA</span>
          </div>
          <div className="hero-card-balance">
            <div className="label">Available balance</div>
            <div className="amount">$12,480.32</div>
          </div>
          <div className="hero-card-number">•••• •••• •••• 4821</div>
          <div className="hero-card-bottom">
            <span>CARD HOLDER<br />A. MERIDIAN</span>
            <span>EXPIRES<br />04/30</span>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-head">
          <h2>Everything a modern account needs</h2>
          <p>No hidden menus. Every core banking action is one click from your dashboard.</p>
        </div>
        <div className="feature-grid">
          {features.map((f) => (
            <div className="feature-item" key={f.idx}>
              <div className="idx">{f.idx}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-band" id="security">
        <h2>Your money, plainly accounted for.</h2>
        <p>Create an account in under a minute — no branch visit required.</p>
        <Link to="/register" className="btn btn-primary">Get started</Link>
      </section>

      <footer className="public-footer">
        <span>© {new Date().getFullYear()} Ledgerline Bank. A demo MERN banking application.</span>
        <span>Built with MongoDB · Express · React · Node</span>
      </footer>
    </div>
  );
};

export default Home;