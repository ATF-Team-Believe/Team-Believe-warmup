import { useAuth } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';

export function ProtectedRoute({ children }) {
  const { loading, isAuthenticated } = useAuth();
  const { pathname, search, hash } = useLocation();

  if (loading) {
    return null;
  }

  if (!isAuthenticated) {
    const next = pathname === '/logout' ? '' : `?next=${encodeURIComponent(pathname + search + hash)}`;
    return <Navigate to={`/login${next}`} replace />;
  }

  return <>{children}</>;
}
