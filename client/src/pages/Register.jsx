import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiUser, HiAtSymbol, HiMail, HiLockClosed, HiLink, HiArrowRight } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.username, form.email, form.password);
      toast.success('Account created! Welcome to LinkNest 🪺');
      navigate('/profile');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name', label: 'Full Name', type: 'text', icon: HiUser, placeholder: 'Jane Doe' },
    { name: 'username', label: 'Username', type: 'text', icon: HiAtSymbol, placeholder: 'janedoe' },
    { name: 'email', label: 'Email', type: 'email', icon: HiMail, placeholder: 'you@example.com' },
    { name: 'password', label: 'Password', type: 'password', icon: HiLockClosed, placeholder: '••••••••' },
  ];

  return (
    <div className="min-h-screen paper-bg paper-texture flex items-center justify-center px-4 py-14 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.07) 0%, transparent 70%)' }} />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.05) 0%, transparent 70%)' }} />

      <div className="w-full max-w-md relative z-10 fade-in">
        <Link to="/" className="flex items-center justify-center gap-3 mb-10 group">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-transform group-hover:scale-105" style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)' }}>
            <HiLink className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>
            Link<span className="gradient-text">Nest</span>
          </span>
        </Link>

        <div className="card-elevated p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', letterSpacing: '-0.02em' }}>
              Create your nest
            </h1>
            <p className="text-sm" style={{ color: '#7a6450' }}>Set up your link page in seconds</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#3d2f1f' }}>{field.label}</label>
                <div className="relative">
                  <field.icon className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: '#c9b08a', width: '18px', height: '18px' }} />
                  <input
                    id={`register-${field.name}`}
                    type={field.type}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    required
                    placeholder={field.placeholder}
                    className="input-field"
                  />
                </div>
              </div>
            ))}

            {form.username && (
              <div className="px-4 py-3 rounded-xl text-xs font-medium" style={{ background: 'rgba(212,130,42,0.07)', border: '1px solid rgba(212,130,42,0.15)', color: '#7a6450' }}>
                Your page: <span className="font-bold" style={{ color: '#d4822a' }}>linknest.io/u/{form.username.toLowerCase()}</span>
              </div>
            )}

            <button
              id="register-submit"
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-2"
              style={{ fontSize: '15px', padding: '15px', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: 'rgba(255,255,255,0.3)', borderTopColor: 'white' }} />
                  Creating...
                </span>
              ) : (
                <>Create Account <HiArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="divider-ornament my-8">
            <span style={{ fontSize: '12px', color: 'rgba(212,130,42,0.4)', fontFamily: 'serif' }}>✦</span>
          </div>

          <p className="text-center text-sm" style={{ color: '#7a6450' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-bold transition-colors" style={{ color: '#d4822a' }}
              onMouseEnter={e => e.target.style.color='#b8651e'}
              onMouseLeave={e => e.target.style.color='#d4822a'}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
