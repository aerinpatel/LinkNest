import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiMail, HiLockClosed, HiLink, HiArrowRight } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back! 🪺');
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed — check your email & password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen paper-bg paper-texture flex items-center justify-center px-4 relative overflow-hidden">
      {/* Orbs */}
      <div className="absolute top-10 right-10 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.07) 0%, transparent 70%)' }} />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.05) 0%, transparent 70%)' }} />

      <div className="w-full max-w-md relative z-10 fade-in">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-3 mb-10 group">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-transform group-hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)' }}
          >
            <HiLink className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>
            Link<span className="gradient-text">Nest</span>
          </span>
        </Link>

        <div className="card-elevated p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', letterSpacing: '-0.02em' }}>
              Welcome back
            </h1>
            <p className="text-sm" style={{ color: '#7a6450' }}>Sign in to manage your links</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#3d2f1f' }}>Email</label>
              <div className="relative">
                <HiMail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: '#c9b08a', width: '18px', height: '18px' }}
                />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#3d2f1f' }}>Password</label>
              <div className="relative">
                <HiLockClosed
                  className="absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: '#c9b08a', width: '18px', height: '18px' }}
                />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="input-field"
                />
              </div>
            </div>

            <button
              id="login-submit"
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-2"
              style={{ fontSize: '15px', padding: '15px', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div
                    className="w-4 h-4 border-2 rounded-full animate-spin"
                    style={{ borderColor: 'rgba(255,255,255,0.3)', borderTopColor: 'white' }}
                  />
                  Signing in…
                </span>
              ) : (
                <>Sign In <HiArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="divider-ornament my-8">
            <span style={{ fontSize: '12px', color: 'rgba(212,130,42,0.4)', fontFamily: 'serif' }}>✦</span>
          </div>

          <p className="text-center text-sm" style={{ color: '#7a6450' }}>
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-bold transition-colors"
              style={{ color: '#d4822a' }}
              onMouseEnter={e => e.target.style.color = '#b8651e'}
              onMouseLeave={e => e.target.style.color = '#d4822a'}
            >
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
