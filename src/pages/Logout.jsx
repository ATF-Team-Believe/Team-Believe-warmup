import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Logout() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const started = useRef(false);
  const [error, setError] = useState('');

  const logout = async () => {
    setError('');
    try {
      await signOut();
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to log out. Please try again.');
    }
  };

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      void logout();
    }
  }, []);

  return (
    <main className="auth-page">
      <div className="auth-card">
        {error ? (
          <>
            <p role="alert" className="error">{error}</p>
            <button type="button" onClick={logout}>Retry log out</button>
          </>
        ) : <p role="status">Logging out…</p>}
      </div>
    </main>
  );
}
