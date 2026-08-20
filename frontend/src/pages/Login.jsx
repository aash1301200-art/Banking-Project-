import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <Link to="/" className="brand" style={{ color: '#fff' }}>
          <span className="brand-mark" />
          Ledgerline
        </Link>
        <p className="auth-visual-quote">
          "A ledger doesn't lie. Every entry, every balance, exactly where you left it."
        </p>
        <div style={{ fontSize: 13, opacity: 0.6 }}>Secure sign-in · 256-bit encrypted</div>
      </div>
      <div className="auth-form-side">
        <div className="auth-box">
          <div className="eyebrow">🔐 Welcome back</div>
          <h1>Log in to your account</h1>
          <p className="sub">Enter your details to access your dashboard.</p>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" required value={form.password} onChange={handleChange} placeholder="••••••••" />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? 'Signing in…' : 'Log in'}
            </button>
          </form>

          <div className="auth-switch">
            Don't have an account? <Link to="/register">Open one now</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;