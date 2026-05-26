import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HiPlus, HiLink, HiArrowRight, HiGlobe, HiMail, HiPhone, HiDocumentText, HiCode, HiVideoCamera, HiMusicNote, HiShoppingBag } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';

const LINK_TYPES = [
  { id: 'website', icon: HiGlobe, label: 'Website', placeholder: 'https://yourwebsite.com', color: '#0ea5e9' },
  { id: 'email', icon: HiMail, label: 'Email', placeholder: 'you@example.com', color: '#6366f1' },
  { id: 'phone', icon: HiPhone, label: 'Phone / WhatsApp', placeholder: '+1 234 567 8900', color: '#10b981' },
  { id: 'doc', icon: HiDocumentText, label: 'Document / Blog', placeholder: 'https://...', color: '#f59e0b' },
  { id: 'code', icon: HiCode, label: 'GitHub / Code', placeholder: 'https://github.com/...', color: '#374151' },
  { id: 'video', icon: HiVideoCamera, label: 'Video / YouTube', placeholder: 'https://youtube.com/...', color: '#ef4444' },
  { id: 'music', icon: HiMusicNote, label: 'Music / Spotify', placeholder: 'https://spotify.com/...', color: '#16a34a' },
  { id: 'shop', icon: HiShoppingBag, label: 'Shop / Store', placeholder: 'https://your.store/...', color: '#d4822a' },
];

export default function AddCard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState(null);
  const [form, setForm] = useState({ title: '', url: '', emoji: '🔗' });

  const handleSave = () => {
    if (!form.title || !form.url) {
      toast.error('Please fill in all fields');
      return;
    }
    toast.success('Card added to your profile! 🎉');
    navigate('/dashboard');
  };

  // Unauthenticated — show beautiful signup prompt
  if (!user) {
    return (
      <div className="min-h-screen paper-bg paper-texture">
        <Navbar />

        {/* Decorative orbs */}
        <div className="fixed top-20 left-1/3 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-40" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.09) 0%, transparent 70%)' }} />
        <div className="fixed bottom-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-30" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)' }} />

        <div className="max-w-lg mx-auto px-5 py-16 relative z-10">
          <div className="fade-in card-elevated p-10 text-center">
            {/* Icon */}
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-7"
              style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)', boxShadow: '0 10px 30px rgba(212,130,42,0.35)' }}
            >
              <HiPlus className="w-9 h-9 text-white" />
            </div>

            <div className="pill inline-flex mb-5">Sign up required</div>

            <h1 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', letterSpacing: '-0.02em' }}>
              Join LinkNest to add cards
            </h1>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#7a6450' }}>
              Create your free account in seconds and start building your beautiful link page.
              Add unlimited cards, pick a theme, and share your nest with the world.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              <Link to="/register" className="btn-primary" style={{ fontSize: '15px', padding: '15px' }}>
                Create Free Account <HiArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/login" className="btn-ghost" style={{ fontSize: '14px', padding: '13px' }}>
                I already have an account
              </Link>
            </div>

            {/* What you can add */}
            <div style={{ borderTop: '1px solid rgba(212,130,42,0.12)' }} className="pt-7">
              <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#c9b08a' }}>
                What you can add
              </p>
              <div className="grid grid-cols-4 gap-3">
                {LINK_TYPES.slice(0, 8).map(({ icon: Icon, label, color }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${color}18`, border: `1px solid ${color}28` }}
                    >
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <span className="text-xs text-center leading-tight" style={{ color: '#7a6450', fontSize: '10px' }}>
                      {label.split(' ')[0]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated — show the add card form
  return (
    <div className="min-h-screen paper-bg paper-texture">
      <Navbar />

      <div className="fixed top-20 right-10 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-30" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.08) 0%, transparent 70%)' }} />

      <div className="max-w-xl mx-auto px-5 py-12 relative z-10">

        {/* Header */}
        <div className="mb-8 fade-in">
          <div className="pill inline-flex mb-4">
            <HiPlus className="w-3.5 h-3.5" />
            New Card
          </div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', letterSpacing: '-0.02em' }}>
            Add a <span className="serif-italic gradient-text">new card</span>
          </h1>
          <p className="text-sm mt-2" style={{ color: '#7a6450' }}>
            Pick a link type, then fill in the details.
          </p>
        </div>

        {/* Step 1: Pick type */}
        <div
          className="fade-in p-6 rounded-2xl mb-5"
          style={{
            background: 'rgba(255,252,248,0.97)',
            border: '1px solid rgba(212,130,42,0.14)',
            boxShadow: '0 2px 16px rgba(26,18,9,0.06)',
            animationDelay: '0.08s',
          }}
        >
          <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: '#c9b08a' }}>
            1. Choose link type
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {LINK_TYPES.map(({ id, icon: Icon, label, color }) => (
              <button
                key={id}
                onClick={() => setSelectedType(id)}
                className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200"
                style={{
                  background: selectedType === id ? `${color}18` : 'rgba(212,130,42,0.04)',
                  border: selectedType === id ? `1.5px solid ${color}55` : '1px solid rgba(212,130,42,0.12)',
                  transform: selectedType === id ? 'scale(1.04)' : 'scale(1)',
                  boxShadow: selectedType === id ? `0 4px 14px ${color}28` : 'none',
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: `${color}18` }}
                >
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <span className="text-xs font-semibold text-center leading-tight" style={{ color: selectedType === id ? color : '#7a6450' }}>
                  {label.split(' / ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Fill in details */}
        {selectedType && (
          <div
            className="fade-in p-6 rounded-2xl mb-5"
            style={{
              background: 'rgba(255,252,248,0.97)',
              border: '1px solid rgba(212,130,42,0.14)',
              boxShadow: '0 2px 16px rgba(26,18,9,0.06)',
            }}
          >
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: '#c9b08a' }}>
              2. Card details
            </h2>

            {/* Emoji picker */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#3d2f1f' }}>Emoji Icon</label>
              <div className="flex gap-2 flex-wrap">
                {['🔗', '🌐', '📧', '📱', '📄', '💻', '🎵', '🛒', '⭐', '🚀', '🎨', '📸'].map(emoji => (
                  <button
                    key={emoji}
                    onClick={() => setForm({ ...form, emoji })}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-150"
                    style={{
                      background: form.emoji === emoji ? 'rgba(212,130,42,0.15)' : 'rgba(212,130,42,0.05)',
                      border: form.emoji === emoji ? '1.5px solid rgba(212,130,42,0.4)' : '1px solid rgba(212,130,42,0.12)',
                      transform: form.emoji === emoji ? 'scale(1.12)' : 'scale(1)',
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#3d2f1f' }}>Card Title</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg">{form.emoji}</span>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. My Portfolio"
                  className="input-field"
                  style={{ paddingLeft: '48px' }}
                />
              </div>
            </div>

            {/* URL */}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#3d2f1f' }}>URL / Link</label>
              <div className="relative">
                <HiLink className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: '#c9b08a' }} />
                <input
                  type="text"
                  value={form.url}
                  onChange={e => setForm({ ...form, url: e.target.value })}
                  placeholder={LINK_TYPES.find(t => t.id === selectedType)?.placeholder}
                  className="input-field"
                />
              </div>
            </div>

            {/* Preview */}
            {form.title && (
              <div
                className="p-4 rounded-xl mb-5"
                style={{ background: 'rgba(212,130,42,0.06)', border: '1px dashed rgba(212,130,42,0.25)' }}
              >
                <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#c9b08a' }}>Preview</p>
                <div
                  className="w-full py-3.5 px-4 rounded-2xl text-center text-sm font-semibold"
                  style={{ background: 'rgba(255,252,248,0.9)', border: '1px solid rgba(212,130,42,0.18)', color: '#3d2f1f' }}
                >
                  {form.emoji} {form.title}
                </div>
              </div>
            )}

            <button onClick={handleSave} className="btn-primary w-full" style={{ fontSize: '15px', padding: '15px' }}>
              Save Card <HiArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Or go to full editor */}
        <p className="text-center text-sm" style={{ color: '#7a6450' }}>
          Want more control?{' '}
          <Link to="/editor" className="font-bold transition-colors" style={{ color: '#d4822a' }}>
            Open the full editor
          </Link>
        </p>
      </div>
    </div>
  );
}
