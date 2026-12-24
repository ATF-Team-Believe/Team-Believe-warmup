import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { getNextPath } from '../lib/redirect';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { signIn, loading: authLoading, authError } = useAuth();
  const navigate = useNavigate();
  const { search } = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }

    setSubmitting(true);
    try {
      const { error: err } = await signIn(email, password);
      if (err) {
        // Wrong credentials or account not confirmed.
        setError(err.message || 'Unable to log in. Please try again.');
      } else {
        navigate(getNextPath(search), { replace: true });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Log in</h1>
        <form onSubmit={handleSubmit} noValidate>
          {error && <div className="error" role="alert">{error}</div>}
          {authError && (
            <div className="error" role="alert">
              {authError}
            </div>
          )}
          <div className="field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              disabled={submitting}
            />
          </div>
          <div className="field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={submitting}
            />
          </div>
          <button type="submit" disabled={submitting || authLoading}>
            {submitting ? 'Signing in…' : 'Log in'}
          </button>
        </form>
        <p className="footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
