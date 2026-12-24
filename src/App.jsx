import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/AuthContext';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Lists from './pages/Lists';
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
    <Navigate to="/lists" replace />
  ) : (
    <Navigate to="/login" replace />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/lists"
            element={
              <ProtectedRoute>
                <Lists />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
