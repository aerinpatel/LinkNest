export const Navbar = () => {
    return 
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
}