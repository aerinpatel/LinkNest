import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api';
import { themes } from '../themes';

export default function PublicProfile() {
  const { username } = useParams();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get(`/links/public/${username}`);
        setProfileData(data);
      } catch (err) {
        setError(err.response?.status === 404 ? 'Profile not found' : 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [username]);

  const handleLinkClick = (linkId, url) => {
    // Fire and forget tracking
    api.post('/analytics/track', { linkId }).catch(console.error);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f0f23]">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !profileData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0f0f23] text-white">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-surface-100/60 mb-8">{error || 'Profile not found'}</p>
        <Link to="/" className="px-6 py-2 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-500 transition">
          Build your LinkNest
        </Link>
      </div>
    );
  }

  const { user, links } = profileData;
  const activeTheme = themes[user.theme] || themes.default;

  return (
    <div 
      className="min-h-screen relative font-sans"
      style={{ 
        background: activeTheme.bgGradient || activeTheme.bgColor,
        fontFamily: activeTheme.fontFamily,
        color: activeTheme.textColor
      }}
    >
      <div className="max-w-xl mx-auto px-4 py-20 flex flex-col items-center z-10 relative fade-in">
        
        {/* Avatar */}
        <div className="w-24 h-24 mb-4 rounded-full overflow-hidden border-2 border-white/20 shadow-xl bg-white/10 flex items-center justify-center text-3xl font-bold uppercase">
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
          ) : (
             user.name.charAt(0)
          )}
        </div>

        {/* Profile Info */}
        <h1 className="text-2xl font-bold tracking-tight mb-2 text-center" style={{ color: activeTheme.textColor }}>
          {user.name}
        </h1>
        {user.bio && (
          <p className="text-center mb-8 max-w-sm" style={{ color: activeTheme.textColor, opacity: 0.8 }}>
            {user.bio}
          </p>
        )}

        {/* Links */}
        <div className="w-full space-y-4">
          {links.length === 0 ? (
            <p className="text-center opacity-60">No links added yet.</p>
          ) : (
            links.map((link, i) => (
              <button
                key={link._id}
                onClick={() => handleLinkClick(link._id, link.url)}
                className={`w-full block p-4 text-center font-medium transition-transform hover:scale-[1.02] active:scale-[0.98] ${activeTheme.buttonStyle}`}
                style={{
                  background: activeTheme.cardColor,
                  border: `1px solid ${activeTheme.cardBorder}`,
                  color: activeTheme.textColor,
                  animationDelay: `${i * 0.1}s`,
                }}
                onMouseOver={(e) => (e.currentTarget.style.background = activeTheme.cardHover)}
                onMouseOut={(e) => (e.currentTarget.style.background = activeTheme.cardColor)}
              >
                {link.title}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Branding */}
      <div className="fixed bottom-6 left-0 right-0 text-center z-10">
        <Link 
          to="/" 
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-md border border-white/10 text-xs font-medium text-white/80 hover:text-white transition-colors"
        >
          Built with <strong>LinkNest</strong>
        </Link>
      </div>
    </div>
  );
}
