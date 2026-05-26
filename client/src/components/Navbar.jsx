import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HiLink, HiMenu, HiX, HiPlus, HiColorSwatch, HiUserGroup, HiHome } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleAddCard = () => {
    navigate('/add-card');
    setMenuOpen(false);
  };

  const navLinks = [
    { to: '/', icon: HiHome, label: 'Home' },
    { to: '/templates', icon: HiColorSwatch, label: 'Templates' },
    { to: '/teammates', icon: HiUserGroup, label: 'Find Teammates' },
  ];

  return (
    <nav
      className="relative z-50 sticky top-0"
      style={{
        background: 'rgba(253,248,240,0.92)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(212,130,42,0.12)',
        boxShadow: '0 1px 0 rgba(255,255,255,0.8)',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between h-[66px]">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)' }}
            >
              <HiLink className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight hidden sm:block" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>
              Link<span className="gradient-text">Nest</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, icon: Icon, label }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  color: isActive(to) ? '#d4822a' : '#7a6450',
                  background: isActive(to) ? 'rgba(212,130,42,0.08)' : 'transparent',
                  fontFamily: 'Syne, sans-serif',
                }}
                onMouseEnter={e => {
                  if (!isActive(to)) {
                    e.currentTarget.style.color = '#d4822a';
                    e.currentTarget.style.background = 'rgba(212,130,42,0.05)';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive(to)) {
                    e.currentTarget.style.color = '#7a6450';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Profile */}
            <Link
              to="/profile"
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl transition-all duration-200 group"
              style={{
                background: 'rgba(255,252,248,0.8)',
                border: '1.5px solid rgba(212,130,42,0.18)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(212,130,42,0.4)';
                e.currentTarget.style.background = 'rgba(255,252,248,1)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(212,130,42,0.18)';
                e.currentTarget.style.background = 'rgba(255,252,248,0.8)';
              }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                style={{
                  background: user ? 'linear-gradient(135deg, #d4822a, #e89e3a)' : 'rgba(212,130,42,0.12)',
                  color: user ? '#fff' : '#d4822a',
                }}
              >
                {user ? (user.name?.[0]?.toUpperCase() || user.username?.[0]?.toUpperCase() || '?') : '?'}
              </div>
              <span className="text-sm font-semibold" style={{ fontFamily: 'Syne, sans-serif', color: '#3d2f1f' }}>
                {user ? (user.name || user.username || 'Profile') : 'Guest'}
              </span>
            </Link>

            {/* Add Card button */}
            <button
              onClick={handleAddCard}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 shadow-sm"
              style={{
                background: 'linear-gradient(135deg, #d4822a, #e89e3a)',
                boxShadow: '0 4px 14px rgba(212,130,42,0.35)',
              }}
              title="Add new card"
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'scale(1.08)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(212,130,42,0.45)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(212,130,42,0.35)';
              }}
            >
              <HiPlus className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-xl transition-colors"
            style={{ color: '#7a6450' }}
          >
            {menuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div
            className="md:hidden pb-5 pt-2 space-y-1 slide-up"
            style={{ borderTop: '1px solid rgba(212,130,42,0.10)' }}
          >
            {navLinks.map(({ to, icon: Icon, label }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors"
                style={{
                  color: isActive(to) ? '#d4822a' : '#7a6450',
                  background: isActive(to) ? 'rgba(212,130,42,0.08)' : 'transparent',
                }}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}

            <div className="pt-2" style={{ borderTop: '1px solid rgba(212,130,42,0.08)' }}>
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold"
                style={{ color: '#3d2f1f' }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                  style={{
                    background: user ? 'linear-gradient(135deg, #d4822a, #e89e3a)' : 'rgba(212,130,42,0.12)',
                    color: user ? '#fff' : '#d4822a',
                  }}
                >
                  {user ? (user.name?.[0]?.toUpperCase() || '?') : '?'}
                </div>
                {user ? (user.name || 'My Profile') : 'Guest — Sign In'}
              </Link>

              <button
                onClick={handleAddCard}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold mt-1"
                style={{
                  background: 'linear-gradient(135deg, #d4822a, #e89e3a)',
                  color: 'white',
                }}
              >
                <HiPlus className="w-4 h-4" />
                Add New Card
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
