import { Link, useLocation } from 'react-router-dom';
import { HiHome, HiPencilAlt, HiChartBar, HiUser, HiLogout, HiLink } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: HiHome },
    { name: 'Editor', path: '/editor', icon: HiPencilAlt },
    { name: 'Analytics', path: '/analytics', icon: HiChartBar },
  ];

  return (
    <aside
      className="w-64 hidden md:flex flex-col m-4 rounded-3xl h-[calc(100vh-32px)] overflow-hidden"
      style={{
        background: 'rgba(255,252,248,0.95)',
        border: '1px solid rgba(212,130,42,0.12)',
        boxShadow: '0 4px 24px rgba(26,18,9,0.06)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="p-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 mb-8 group">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm" style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)' }}>
            <HiLink className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>
            Link<span className="gradient-text">Nest</span>
          </span>
        </Link>

        {/* Label */}
        <p className="text-xs font-semibold uppercase tracking-widest mb-4 px-1" style={{ color: '#c9b08a', letterSpacing: '0.08em' }}>Navigation</p>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 text-sm font-medium"
                style={{
                  background: isActive ? 'rgba(212,130,42,0.10)' : 'transparent',
                  color: isActive ? '#d4822a' : '#7a6450',
                  border: isActive ? '1px solid rgba(212,130,42,0.18)' : '1px solid transparent',
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: isActive ? 600 : 500,
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'rgba(212,130,42,0.05)';
                    e.currentTarget.style.color = '#3d2f1f';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#7a6450';
                  }
                }}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 space-y-3">
        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(212,130,42,0.12)', marginBottom: '12px' }} />

        {user?.username && (
          <a
            href={`/u/${user.username}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl transition-all"
            style={{ background: 'rgba(212,130,42,0.06)', border: '1px solid rgba(212,130,42,0.12)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,130,42,0.10)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(212,130,42,0.06)'; }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)' }}>
              <HiUser className="w-4 h-4 text-white" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate" style={{ color: '#1a1209', fontFamily: 'Syne, sans-serif' }}>{user.name}</p>
              <p className="text-xs truncate" style={{ color: '#d4822a' }}>/u/{user.username}</p>
            </div>
          </a>
        )}

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-sm font-medium transition-all"
          style={{ color: '#7a6450', background: 'transparent' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.07)'; e.currentTarget.style.color = '#dc2626'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#7a6450'; }}
        >
          <HiLogout className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
