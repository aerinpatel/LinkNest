import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HiArrowRight, HiPencil, HiLink, HiPlus, HiTrash, HiSave,
  HiColorSwatch, HiEye, HiLogout, HiCheck, HiX, HiExternalLink,
} from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { themes } from '../themes';

// ── Guest view ────────────────────────────────────────────────
function GuestView() {
  return (
    <div className="min-h-screen paper-bg paper-texture">
      <Navbar />
      <div
        className="fixed top-20 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.08) 0%, transparent 70%)' }}
      />
      <div className="max-w-lg mx-auto px-5 py-20 text-center relative z-10">
        <div className="fade-in">
          <div
            className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl"
            style={{ background: 'rgba(212,130,42,0.10)', border: '2px dashed rgba(212,130,42,0.25)' }}
          >
            👤
          </div>
          <div className="pill inline-flex mb-5">Guest User</div>
          <h1 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', letterSpacing: '-0.02em' }}>
            You're not signed in
          </h1>
          <p className="text-base mb-10" style={{ color: '#7a6450', lineHeight: 1.7 }}>
            Create a free account to build your stunning link page, browse templates,
            and connect with teammates.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn-primary w-full sm:w-auto" style={{ fontSize: '15px', padding: '14px 28px' }}>
              Create Free Account <HiArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/login" className="btn-ghost w-full sm:w-auto" style={{ fontSize: '15px', padding: '13px 24px' }}>
              Sign In
            </Link>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 text-left">
            {[
              { emoji: '🎨', text: 'Beautiful templates' },
              { emoji: '🔗', text: 'Unlimited links' },
              { emoji: '📊', text: 'Privacy-first analytics' },
              { emoji: '🚀', text: 'Free forever' },
            ].map(({ emoji, text }) => (
              <div
                key={text}
                className="flex items-center gap-3 px-4 py-3 rounded-xl"
                style={{ background: 'rgba(255,252,248,0.9)', border: '1px solid rgba(212,130,42,0.12)' }}
              >
                <span className="text-xl">{emoji}</span>
                <span className="text-sm font-medium" style={{ color: '#3d2f1f' }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Link row ──────────────────────────────────────────────────
function LinkRow({ link, onUpdate, onDelete }) {
  const [title, setTitle] = useState(link.title);
  const [url, setUrl] = useState(link.url);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    await onUpdate(link._id, { title, url, enabled: link.enabled });
    setSaving(false);
    setEditing(false);
  };

  const cancel = () => {
    setTitle(link.title);
    setUrl(link.url);
    setEditing(false);
  };

  return (
    <div
      className="p-4 rounded-2xl transition-all duration-200 group"
      style={{
        background: 'rgba(255,252,248,0.97)',
        border: '1px solid rgba(212,130,42,0.12)',
        boxShadow: '0 2px 8px rgba(26,18,9,0.04)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(212,130,42,0.25)';
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,18,9,0.08)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(212,130,42,0.12)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(26,18,9,0.04)';
      }}
    >
      {editing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Link title"
            className="input-field"
            style={{ padding: '10px 14px' }}
            autoFocus
          />
          <input
            type="url"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="https://..."
            className="input-field"
            style={{ padding: '10px 14px' }}
          />
          <div className="flex gap-2 justify-end">
            <button
              onClick={cancel}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-colors"
              style={{ background: 'rgba(212,130,42,0.06)', color: '#7a6450' }}
            >
              <HiX className="w-3.5 h-3.5" /> Cancel
            </button>
            <button
              onClick={save}
              disabled={saving}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition-all"
              style={{ background: 'linear-gradient(135deg, #d4822a, #e89e3a)', color: 'white', opacity: saving ? 0.7 : 1 }}
            >
              {saving ? (
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <HiCheck className="w-3.5 h-3.5" />
              )}
              Save
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          {/* Toggle */}
          <button
            onClick={() => onUpdate(link._id, { enabled: !link.enabled })}
            className="shrink-0 w-9 h-5 rounded-full transition-all duration-300 relative"
            style={{ background: link.enabled ? '#d4822a' : 'rgba(212,130,42,0.2)' }}
          >
            <span
              className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300"
              style={{ left: link.enabled ? '18px' : '2px' }}
            />
          </button>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm truncate" style={{ color: '#1a1209' }}>{link.title}</p>
            <p className="text-xs truncate mt-0.5" style={{ color: '#c9b08a' }}>{link.url}</p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg transition-colors"
              style={{ color: '#c9b08a' }}
              onMouseEnter={e => e.currentTarget.style.color = '#0ea5e9'}
              onMouseLeave={e => e.currentTarget.style.color = '#c9b08a'}
              title="Open link"
            >
              <HiExternalLink className="w-4 h-4" />
            </a>
            <button
              onClick={() => setEditing(true)}
              className="p-1.5 rounded-lg transition-colors"
              style={{ color: '#c9b08a' }}
              onMouseEnter={e => e.currentTarget.style.color = '#d4822a'}
              onMouseLeave={e => e.currentTarget.style.color = '#c9b08a'}
              title="Edit"
            >
              <HiPencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(link._id)}
              className="p-1.5 rounded-lg transition-colors"
              style={{ color: '#c9b08a' }}
              onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
              onMouseLeave={e => e.currentTarget.style.color = '#c9b08a'}
              title="Delete"
            >
              <HiTrash className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main authenticated profile ────────────────────────────────
export default function ProfilePage() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  const [links, setLinks] = useState([]);
  const [loadingLinks, setLoadingLinks] = useState(true);
  const [addingLink, setAddingLink] = useState(false);
  const [activeTab, setActiveTab] = useState('links'); // 'links' | 'profile'

  const [profileForm, setProfileForm] = useState({
    name: '',
    bio: '',
    theme: 'default',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  // Sync form when user loads
  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || '',
        bio: user.bio || '',
        theme: user.theme || 'default',
      });
    }
  }, [user]);

  useEffect(() => {
    if (user) fetchLinks();
  }, [user]);

  const fetchLinks = async () => {
    try {
      const { data } = await api.get('/links');
      setLinks(data);
    } catch {
      toast.error('Failed to load links');
    } finally {
      setLoadingLinks(false);
    }
  };

  const handleAddLink = async () => {
    setAddingLink(true);
    try {
      const { data } = await api.post('/links', { title: 'New Link', url: 'https://' });
      setLinks(prev => [...prev, data]);
      toast.success('Link added — tap the pencil to edit it');
    } catch {
      toast.error('Failed to add link');
    } finally {
      setAddingLink(false);
    }
  };

  const handleUpdateLink = async (id, updates) => {
    try {
      const { data } = await api.put(`/links/${id}`, updates);
      setLinks(prev => prev.map(l => (l._id === id ? data : l)));
    } catch {
      toast.error('Failed to update link');
    }
  };

  const handleDeleteLink = async (id) => {
    if (!window.confirm('Remove this link?')) return;
    try {
      await api.delete(`/links/${id}`);
      setLinks(prev => prev.filter(l => l._id !== id));
      toast.success('Link removed');
    } catch {
      toast.error('Failed to delete link');
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const { data } = await api.put('/users/profile', profileForm);
      updateUser(data);
      toast.success('Profile updated ✓');
    } catch {
      toast.error('Failed to save profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Signed out');
    navigate('/');
  };

  if (!user) return <GuestView />;

  const initials = user.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : (user.username?.[0]?.toUpperCase() || '?');

  const cardStyle = {
    background: 'rgba(255,252,248,0.97)',
    border: '1px solid rgba(212,130,42,0.13)',
    boxShadow: '0 2px 16px rgba(26,18,9,0.06)',
  };

  const tabActive = {
    background: 'linear-gradient(135deg, #d4822a, #e89e3a)',
    color: 'white',
    boxShadow: '0 4px 14px rgba(212,130,42,0.30)',
  };
  const tabInactive = {
    background: 'rgba(212,130,42,0.06)',
    color: '#7a6450',
  };

  return (
    <div className="min-h-screen paper-bg paper-texture">
      <Navbar />

      <div
        className="fixed top-20 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.09) 0%, transparent 70%)' }}
      />

      <div className="max-w-2xl mx-auto px-5 py-10 relative z-10">

        {/* ── Profile header card ── */}
        <div className="fade-in rounded-2xl p-7 mb-5 flex flex-col sm:flex-row items-center sm:items-start gap-5" style={cardStyle}>
          {/* Avatar */}
          <div className="relative shrink-0">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold"
              style={{
                background: 'linear-gradient(135deg, #d4822a, #e89e3a)',
                color: 'white',
                fontFamily: 'Syne, sans-serif',
                boxShadow: '0 6px 22px rgba(212,130,42,0.30)',
              }}
            >
              {initials}
            </div>
            <span
              className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white pulse-dot"
              style={{ background: '#10b981' }}
            />
          </div>

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>
              {user.name || user.username}
            </h1>
            <p className="text-sm font-semibold mt-0.5" style={{ color: '#d4822a' }}>@{user.username}</p>
            {user.bio && (
              <p className="text-sm mt-2 leading-relaxed" style={{ color: '#7a6450' }}>{user.bio}</p>
            )}
            <div className="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
              {user.username && (
                <a
                  href={`/u/${user.username}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                  style={{ background: 'rgba(212,130,42,0.09)', color: '#d4822a', border: '1px solid rgba(212,130,42,0.2)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(212,130,42,0.15)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(212,130,42,0.09)'}
                >
                  <HiEye className="w-3.5 h-3.5" />
                  View public page
                </a>
              )}
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all"
                style={{ background: 'rgba(239,68,68,0.06)', color: '#dc2626', border: '1px solid rgba(239,68,68,0.15)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.12)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.06)'}
              >
                <HiLogout className="w-3.5 h-3.5" />
                Sign out
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex sm:flex-col gap-5 sm:gap-3 shrink-0 text-center">
            <div>
              <p className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
                {links.length}
              </p>
              <p className="text-xs font-medium uppercase tracking-widest mt-0.5" style={{ color: '#c9b08a' }}>Links</p>
            </div>
            <div>
              <p className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
                {user.totalViews || 0}
              </p>
              <p className="text-xs font-medium uppercase tracking-widest mt-0.5" style={{ color: '#c9b08a' }}>Views</p>
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div
          className="fade-in flex gap-2 p-1.5 rounded-2xl mb-5"
          style={{ background: 'rgba(255,252,248,0.97)', border: '1px solid rgba(212,130,42,0.12)', animationDelay: '0.06s' }}
        >
          {[
            { key: 'links', icon: HiLink, label: 'My Links' },
            { key: 'profile', icon: HiColorSwatch, label: 'Edit Profile & Theme' },
          ].map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={activeTab === key ? tabActive : tabInactive}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* ── TAB: Links ── */}
        {activeTab === 'links' && (
          <div className="fade-in space-y-3" style={{ animationDelay: '0.1s' }}>
            {/* Add link button */}
            <button
              onClick={handleAddLink}
              disabled={addingLink}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #d4822a, #e89e3a)',
                color: 'white',
                boxShadow: '0 4px 16px rgba(212,130,42,0.32)',
                opacity: addingLink ? 0.7 : 1,
              }}
              onMouseEnter={e => !addingLink && (e.currentTarget.style.transform = 'translateY(-1px)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              {addingLink ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <HiPlus className="w-4 h-4" />
              )}
              Add New Card
            </button>

            {/* Links list */}
            {loadingLinks ? (
              <div className="py-12 flex justify-center">
                <div className="w-7 h-7 border-2 rounded-full animate-spin" style={{ borderColor: 'rgba(212,130,42,0.2)', borderTopColor: '#d4822a' }} />
              </div>
            ) : links.length === 0 ? (
              <div
                className="py-14 rounded-2xl text-center"
                style={{ background: 'rgba(255,252,248,0.8)', border: '1.5px dashed rgba(212,130,42,0.22)' }}
              >
                <p className="text-3xl mb-3">🪺</p>
                <p className="font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>Your nest is empty</p>
                <p className="text-sm mt-1" style={{ color: '#7a6450' }}>Hit the button above to add your first card</p>
              </div>
            ) : (
              links.map(link => (
                <LinkRow
                  key={link._id}
                  link={link}
                  onUpdate={handleUpdateLink}
                  onDelete={handleDeleteLink}
                />
              ))
            )}
          </div>
        )}

        {/* ── TAB: Profile & Theme ── */}
        {activeTab === 'profile' && (
          <div
            className="fade-in rounded-2xl p-6"
            style={{ ...cardStyle, animationDelay: '0.1s' }}
          >
            <form onSubmit={handleProfileSave} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#3d2f1f' }}>Display Name</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                  placeholder="Your full name"
                  className="input-field"
                  style={{ paddingLeft: '16px' }}
                />
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#3d2f1f' }}>Bio</label>
                <textarea
                  value={profileForm.bio}
                  onChange={e => setProfileForm({ ...profileForm, bio: e.target.value })}
                  rows={3}
                  placeholder="Tell the world who you are…"
                  className="input-field resize-none"
                  style={{ paddingLeft: '16px', paddingTop: '12px' }}
                />
              </div>

              {/* Theme picker */}
              <div>
                <label className="block text-sm font-semibold mb-3" style={{ color: '#3d2f1f' }}>
                  Public Page Theme
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(themes).map(([key, theme]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setProfileForm({ ...profileForm, theme: key })}
                      className="flex items-center gap-3 p-3.5 rounded-xl text-sm font-semibold text-left transition-all duration-200"
                      style={{
                        background: profileForm.theme === key
                          ? theme.bgColor
                          : 'rgba(212,130,42,0.05)',
                        border: profileForm.theme === key
                          ? `2px solid ${theme.accentColor}`
                          : '1.5px solid rgba(212,130,42,0.15)',
                        color: profileForm.theme === key ? theme.textColor : '#3d2f1f',
                        boxShadow: profileForm.theme === key ? `0 4px 16px ${theme.accentColor}33` : 'none',
                      }}
                    >
                      <span
                        className="w-6 h-6 rounded-lg shrink-0"
                        style={{ background: theme.accentColor }}
                      />
                      {theme.name}
                      {profileForm.theme === key && (
                        <HiCheck className="w-4 h-4 ml-auto shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={savingProfile}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-semibold transition-all"
                style={{
                  background: 'linear-gradient(135deg, #d4822a, #e89e3a)',
                  color: 'white',
                  boxShadow: '0 4px 16px rgba(212,130,42,0.32)',
                  opacity: savingProfile ? 0.7 : 1,
                }}
              >
                {savingProfile ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <HiSave className="w-4 h-4" />
                )}
                {savingProfile ? 'Saving…' : 'Save Profile'}
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
