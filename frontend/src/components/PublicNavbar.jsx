import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicNavbar = () => {
  const { user } = useAuth();
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-mark" />
        Ledgerline
      </Link>
      <nav className="nav-links">
        <Link to="/#features">Features</Link>
        <Link to="/#security">Security</Link>
        {user ? (
          <Link to="/dashboard" className="btn-ghost-nav">Go to dashboard</Link>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register" className="btn-ghost-nav">Open an account</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default PublicNavbar;