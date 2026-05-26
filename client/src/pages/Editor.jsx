import { useState, useEffect } from 'react';
import { HiPlus, HiTrash, HiSave, HiColorSwatch } from 'react-icons/hi';
import Sidebar from '../components/dashboard/Sidebar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { themes } from '../themes';

export default function Editor() {
  const { user, updateUser } = useAuth();
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    theme: user?.theme || 'default',
  });

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const { data } = await api.get('/links');
      setLinks(data);
    } catch (error) {
      toast.error('Failed to load links');
    } finally {
      setLoading(false);
    }
  };

  const handleAddLink = async () => {
    try {
      const { data } = await api.post('/links', {
        title: 'New Link',
        url: 'https://',
      });
      setLinks([...links, data]);
      toast.success('Link added');
    } catch (error) {
      toast.error('Failed to add link');
    }
  };

  const handleUpdateLink = async (id, updates) => {
    try {
      const { data } = await api.put(`/links/${id}`, updates);
      setLinks(links.map((link) => (link._id === id ? data : link)));
      toast.success('Saved');
    } catch (error) {
      toast.error('Failed to update link');
    }
  };

  const handleDeleteLink = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await api.delete(`/links/${id}`);
      setLinks(links.filter((link) => link._id !== id));
      toast.success('Link removed');
    } catch (error) {
      toast.error('Failed to delete link');
    }
  };

  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put('/users/profile', profileForm);
      updateUser(data);
      toast.success('Profile updated');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-950 flex">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-950 flex relative overflow-hidden">
      <div className="absolute top-40 left-1/2 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto z-10 flex gap-8 flex-col lg:flex-row">
        
        {/* Editor Controls */}
        <div className="flex-1 space-y-8 max-w-3xl">
          <header>
            <h1 className="text-3xl font-bold text-white font-display">Editor</h1>
            <p className="text-surface-100/50 mt-1">Manage your links and profile appearance.</p>
          </header>

          {/* Profile Section */}
          <section className="glass rounded-3xl p-6">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <HiColorSwatch className="w-5 h-5 text-primary-400" />
              Profile & Theme
            </h2>
            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-surface-100/70 mb-1.5">Profile Name</label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary-500 text-sm"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-surface-100/70 mb-1.5">Theme</label>
                    <select
                      value={profileForm.theme}
                      onChange={(e) => setProfileForm({ ...profileForm, theme: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-surface-900 border border-white/10 text-white focus:outline-none focus:border-primary-500 text-sm appearance-none"
                    >
                      {Object.keys(themes).map((theme) => (
                        <option key={theme} value={theme}>{themes[theme].name}</option>
                      ))}
                    </select>
                 </div>
              </div>
              <div>
                 <label className="block text-sm font-medium text-surface-100/70 mb-1.5">Bio</label>
                 <textarea
                   value={profileForm.bio}
                   onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                   rows="2"
                   className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary-500 text-sm resize-none"
                 />
              </div>
              <div className="flex justify-end mt-4">
                <button type="submit" className="flex items-center gap-2 px-6 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-colors text-sm">
                  <HiSave className="w-4 h-4" /> Save Profile
                </button>
              </div>
            </form>
          </section>

          {/* Links Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Your Links</h2>
              <button
                onClick={handleAddLink}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium hover:shadow-lg hover:shadow-primary-500/25 transition-all text-sm"
              >
                <HiPlus className="w-4 h-4" /> Add Link
              </button>
            </div>

            <div className="space-y-4">
              {links.length === 0 ? (
                <div className="glass rounded-2xl p-8 text-center border-dashed">
                  <p className="text-surface-100/50">No links added yet. Add one to get started.</p>
                </div>
              ) : (
                links.map((link) => (
                  <div key={link._id} className="glass rounded-2xl p-5 hover:border-primary-500/30 transition-colors">
                    <div className="flex flex-col md:flex-row gap-4 w-full">
                      <div className="flex-1 space-y-3">
                        <input
                          type="text"
                          defaultValue={link.title}
                          onBlur={(e) => handleUpdateLink(link._id, { title: e.target.value })}
                          className="w-full bg-transparent text-white font-semibold text-lg focus:outline-none focus:border-b focus:border-primary-500 pb-1"
                          placeholder="Link Title"
                        />
                        <input
                          type="text"
                          defaultValue={link.url}
                          onBlur={(e) => handleUpdateLink(link._id, { url: e.target.value })}
                          className="w-full bg-transparent text-surface-100/70 text-sm focus:outline-none focus:border-b focus:border-primary-500 pb-1"
                          placeholder="https://example.com"
                        />
                      </div>
                      <div className="flex items-start justify-between md:justify-end gap-3 pt-1">
                        <label className="flex items-center gap-2 cursor-pointer text-sm text-surface-100/70">
                          <input
                            type="checkbox"
                            checked={link.enabled}
                            onChange={(e) => handleUpdateLink(link._id, { enabled: e.target.checked })}
                            className="rounded text-primary-500 focus:ring-primary-500 border-surface-700 bg-surface-900"
                          />
                          Visible
                        </label>
                        <button
                          onClick={() => handleDeleteLink(link._id)}
                          className="text-surface-100/40 hover:text-red-400 transition-colors p-1"
                          title="Delete Link"
                        >
                          <HiTrash className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Live Preview Pane */}
        <div className="hidden lg:block w-[400px]">
          <div className="sticky top-8">
            <h3 className="flex items-center justify-center gap-2 text-surface-100/50 uppercase tracking-widest text-xs font-bold mb-4">
               Live Preview
            </h3>
            {/* Phone border */}
            <div className="border-[8px] border-surface-800 rounded-[3rem] h-[750px] w-full overflow-hidden shadow-2xl relative ring-1 ring-white/10 bg-surface-950">
               {/* Notch */}
               <div className="absolute top-0 inset-x-0 h-6 bg-surface-800 rounded-b-3xl w-40 mx-auto z-50"></div>
               
               {/* Frame iframe pointing to public profile */}
               {!loading && user?.username && (
                 <iframe 
                   src={`/u/${user.username}?preview=true`} 
                   title="Preview" 
                   className="w-full h-full border-0 absolute inset-0 z-0 bg-white scale-[1.01]"
                 />
               )}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
