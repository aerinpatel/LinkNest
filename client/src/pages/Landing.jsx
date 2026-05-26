import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiMenu, HiX, HiArrowRight, HiLink, HiChartBar, HiColorSwatch, HiShieldCheck, HiCode, HiGlobe } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';

const features = [
  {
    icon: <HiLink className="w-5 h-5" />,
    title: 'Unlimited Links',
    description: 'Add as many links as you want. No limits, no paywalls, no restrictions.',
    accent: '#fdf6ee',
  },
  {
    icon: <HiColorSwatch className="w-5 h-5" />,
    title: 'Beautiful Themes',
    description: 'Choose from stunning built-in themes or craft your own custom look.',
    accent: '#f0f8f3',
  },
  {
    icon: <HiChartBar className="w-5 h-5" />,
    title: 'Privacy-First Analytics',
    description: 'Track clicks and views without invasive third-party trackers.',
    accent: '#f0f4f8',
  },
  {
    icon: <HiShieldCheck className="w-5 h-5" />,
    title: 'Self-Hostable',
    description: 'Own your data. Deploy on your own server with Docker in minutes.',
    accent: '#fdf6ee',
  },
  {
    icon: <HiCode className="w-5 h-5" />,
    title: '100% Open Source',
    description: 'MIT licensed. Fork it, customize it, make it yours. Community driven.',
    accent: '#f8f0f8',
  },
  {
    icon: <HiGlobe className="w-5 h-5" />,
    title: 'SEO Optimized',
    description: 'Server-rendered public profiles that rank well on search engines.',
    accent: '#f0f8f3',
  },
];

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen paper-bg paper-texture relative overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.08) 0%, transparent 70%)' }} />
      <div className="absolute top-32 right-0 w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.05) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[600px] h-[400px] rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.04) 0%, transparent 70%)' }} />

      {/* ── Navbar ── */}
      <nav className="relative z-20" style={{ background: 'rgba(253,248,240,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(212,130,42,0.10)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-[68px]">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm" style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)' }}>
                <HiLink className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>
                Link<span className="gradient-text">Nest</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium transition-colors" style={{ color: '#7a6450' }}
                onMouseEnter={e => e.target.style.color='#d4822a'}
                onMouseLeave={e => e.target.style.color='#7a6450'}>Features</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-sm font-medium transition-colors" style={{ color: '#7a6450' }}
                onMouseEnter={e => e.target.style.color='#d4822a'}
                onMouseLeave={e => e.target.style.color='#7a6450'}>GitHub</a>
              {user ? (
                <Link to="/dashboard" className="btn-primary" style={{ padding: '10px 22px', fontSize: '13px' }}>
                  Dashboard <HiArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" className="text-sm font-medium transition-colors" style={{ color: '#7a6450' }}
                    onMouseEnter={e => e.target.style.color='#d4822a'}
                    onMouseLeave={e => e.target.style.color='#7a6450'}>Sign In</Link>
                  <Link to="/register" className="btn-primary" style={{ padding: '10px 22px', fontSize: '13px' }}>
                    Get Started <HiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg transition-colors" style={{ color: '#7a6450' }}>
              {menuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden pb-5 space-y-1 slide-up">
              <a href="#features" className="block px-4 py-2.5 rounded-xl text-sm font-medium" style={{ color: '#7a6450' }}>Features</a>
              {user ? (
                <Link to="/dashboard" className="block px-4 py-2.5 rounded-xl text-sm font-medium" style={{ color: '#d4822a' }}>Dashboard</Link>
              ) : (
                <>
                  <Link to="/login" className="block px-4 py-2.5 rounded-xl text-sm font-medium" style={{ color: '#7a6450' }}>Sign In</Link>
                  <Link to="/register" className="block px-4 py-2.5 rounded-xl text-sm font-semibold" style={{ color: '#d4822a' }}>Get Started</Link>
                </>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-28 lg:pt-28 lg:pb-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">

          {/* Left: Content */}
          <div className="text-center lg:text-left">
            <div className="pill fade-in inline-flex mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse-dot" />
              Open Source · Free Forever
            </div>

            <h1 className="fade-in" style={{ animationDelay: '0.1s', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2.8rem, 6vw, 4.5rem)', lineHeight: 1.05, letterSpacing: '-0.03em', color: '#1a1209' }}>
              Your links,
              <br />
              <span className="serif-italic gradient-text">beautifully nested.</span>
            </h1>

            <p className="mt-7 text-lg leading-relaxed fade-in max-w-lg mx-auto lg:mx-0" style={{ animationDelay: '0.2s', color: '#7a6450', fontWeight: 400 }}>
              Create a stunning link-in-bio page in seconds. Open source, self-hostable,
              and packed with beautiful themes — no vendor lock-in, ever.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 fade-in" style={{ animationDelay: '0.3s' }}>
              <Link to="/register" className="btn-primary w-full sm:w-auto" style={{ fontSize: '15px', padding: '15px 32px' }}>
                Start for Free
                <HiArrowRight className="w-4 h-4" />
              </Link>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="btn-ghost w-full sm:w-auto" style={{ fontSize: '15px', padding: '14px 28px' }}>
                <HiCode className="w-4 h-4" />
                View on GitHub
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-14 pt-10 grid grid-cols-3 gap-6 max-w-md mx-auto lg:mx-0 fade-in" style={{ animationDelay: '0.4s', borderTop: '1px solid rgba(212,130,42,0.15)' }}>
              {[
                { value: '100%', label: 'Open Source' },
                { value: '4+', label: 'Themes' },
                { value: '$0', label: 'Cost' },
              ].map((s) => (
                <div key={s.label} className="text-center lg:text-left">
                  <div className="gradient-text" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', letterSpacing: '-0.03em' }}>{s.value}</div>
                  <div className="text-xs font-semibold uppercase tracking-widest mt-1" style={{ color: '#c9b08a' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Mockup card */}
          <div className="w-full max-w-sm mx-auto fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="card-elevated p-7 relative float">
              {/* Decorative corner dot */}
              <div className="absolute top-5 right-5 w-2 h-2 rounded-full" style={{ background: '#e89e3a' }} />

              <div className="flex flex-col items-center mb-7">
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-4 shadow-lg" style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)', boxShadow: '0 12px 32px rgba(212,130,42,0.3)' }}>
                  🐦
                </div>
                <h3 className="text-lg font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>@linknest</h3>
                <p className="text-sm mt-1" style={{ color: '#7a6450' }}>Your links, beautifully nested 🪺</p>
              </div>

              <div className="space-y-3">
                {['🌐 My Website', '🐙 GitHub Profile', '🐦 Follow on Twitter', '📺 YouTube Channel', '📝 Read My Blog'].map((link, i) => (
                  <div
                    key={i}
                    className="w-full py-3.5 px-4 rounded-2xl text-center text-sm font-semibold cursor-pointer transition-all duration-200"
                    style={{
                      background: 'rgba(253,246,238,0.8)',
                      border: '1px solid rgba(212,130,42,0.12)',
                      color: '#3d2f1f',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(212,130,42,0.08)';
                      e.currentTarget.style.borderColor = 'rgba(212,130,42,0.25)';
                      e.currentTarget.style.transform = 'scale(1.02)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(253,246,238,0.8)';
                      e.currentTarget.style.borderColor = 'rgba(212,130,42,0.12)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    {link}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="relative z-10 py-28" style={{ background: 'rgba(255,252,248,0.7)', borderTop: '1px solid rgba(212,130,42,0.10)', borderBottom: '1px solid rgba(212,130,42,0.10)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-18">
            <div className="pill inline-flex mb-6">Features</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.03em', color: '#1a1209', lineHeight: 1.1 }}>
              Everything you need,<br />
              <span className="serif-italic gradient-text">nothing you don't.</span>
            </h2>
            <p className="mt-5 max-w-lg mx-auto text-base" style={{ color: '#7a6450' }}>
              Built with simplicity and power in mind. No bloat, no tracking, no limits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {features.map((feature, i) => (
              <div
                key={i}
                className="feature-card p-8 rounded-2xl"
                style={{
                  background: 'rgba(255,252,248,0.95)',
                  border: '1px solid rgba(212,130,42,0.10)',
                  boxShadow: '0 2px 16px rgba(26,18,9,0.05)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(26,18,9,0.10), 0 0 0 1px rgba(212,130,42,0.20)';
                  e.currentTarget.style.borderColor = 'rgba(212,130,42,0.25)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = '0 2px 16px rgba(26,18,9,0.05)';
                  e.currentTarget.style.borderColor = 'rgba(212,130,42,0.10)';
                }}
              >
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300" style={{ background: 'rgba(212,130,42,0.10)', color: '#d4822a' }}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>{feature.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#7a6450' }}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-28">
        <div className="relative rounded-3xl p-12 sm:p-16 text-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #fdf6ee 0%, #faeacc 100%)', border: '1px solid rgba(212,130,42,0.20)', boxShadow: '0 20px 60px rgba(212,130,42,0.12)' }}>
          {/* decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.12) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.08) 0%, transparent 70%)' }} />

          <div className="relative z-10">
            <div className="pill inline-flex mb-8">Ready to start?</div>
            <h2 className="mb-5" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.03em', color: '#1a1209', lineHeight: 1.1 }}>
              Build your{' '}
              <span className="serif-italic gradient-text">LinkNest</span> today
            </h2>
            <p className="max-w-md mx-auto mb-10 text-base" style={{ color: '#7a6450' }}>
              Join the open-source community. Create your beautiful link page in under 60 seconds.
            </p>
            <Link to="/register" className="btn-primary" style={{ fontSize: '16px', padding: '16px 36px' }}>
              Get Started — It's Free
              <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-10 py-8" style={{ borderTop: '1px solid rgba(212,130,42,0.12)', background: 'rgba(253,248,240,0.8)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)' }}>
              <HiLink className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>LinkNest</span>
          </div>
          <p className="text-sm" style={{ color: '#c9b08a' }}>
            Open source · MIT License · Made with <span style={{ color: '#d4822a' }}>♥</span> for GSSOC
          </p>
        </div>
      </footer>
    </div>
  );
}
