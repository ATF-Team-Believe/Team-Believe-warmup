import { AuthProvider, useAuth } from './context/AuthContext';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
  useParams,
  Link,
} from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Lists from './pages/Lists';
import Logout from './pages/Logout';
import { getNextPath } from './lib/redirect';
import './App.css';

// Redirects the root path based on auth state.
function Home() {
  const { isAuthenticated, loading, authError } = useAuth();
  if (loading) return null;
  if (authError) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#991b1b' }}>
        <p>Auth error: {authError}</p>
        <p>
          Copy <code>.env.example</code> to <code>.env</code> and fill in your
          real Supabase URL and anon key.
        </p>
      </div>
    );
  }
  return isAuthenticated ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <Navigate to="/login" replace />
  );
}

function PublicRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const { pathname, search } = useLocation();
  if (loading) return null;
  const target = pathname === '/login' ? getNextPath(search) : '/dashboard';
  return isAuthenticated ? <Navigate to={target} replace /> : children;
}

function ListDetail() {
  const { id } = useParams();
  const { pathname } = useLocation();
  return (
    <main className="lists-page">
      <p><Link to="/dashboard">Back to dashboard</Link></p>
      <h1>{pathname.endsWith('/items') ? 'List items' : 'List details'}</h1>
      <p>This view is ready for the list and item features.</p>
      <p><Link to={`/lists/${encodeURIComponent(id)}/items`}>View items</Link></p>
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Lists />
              </ProtectedRoute>
            }
          />
          <Route path="/lists" element={<Navigate to="/dashboard" replace />} />
          <Route path="/lists/:id" element={<ProtectedRoute><ListDetail /></ProtectedRoute>} />
          <Route path="/lists/:id/items" element={<ProtectedRoute><ListDetail /></ProtectedRoute>} />
          <Route path="/logout" element={<ProtectedRoute><Logout /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
