import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Editor from './pages/Editor';
import PublicProfile from './pages/PublicProfile';
import NotFound from './pages/NotFound';
import Templates from './pages/Templates';
import Teammates from './pages/Teammates';
import ProfilePage from './pages/ProfilePage';
import AddCard from './pages/AddCard';

function GuestRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#fdf8f0' }}>
        <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'rgba(212,130,42,0.3)', borderTopColor: '#d4822a' }} />
      </div>
    );
  }
  return !user ? children : <Navigate to="/profile" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

      {/* Profile is the new hub — no auth guard, shows guest state itself */}
      <Route path="/profile" element={<ProfilePage />} />

      {/* Redirect old dashboard/analytics URLs to profile */}
      <Route path="/dashboard" element={<Navigate to="/profile" replace />} />
      <Route path="/analytics" element={<Navigate to="/profile" replace />} />

      {/* Editor still accessible for advanced editing */}
      <Route path="/editor" element={<Editor />} />

      <Route path="/templates" element={<Templates />} />
      <Route path="/teammates" element={<Teammates />} />
      <Route path="/add-card" element={<AddCard />} />
      <Route path="/u/:username" element={<PublicProfile />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
