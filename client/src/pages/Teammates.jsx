import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiSearch, HiUserGroup, HiArrowRight, HiLocationMarker, HiCode, HiBadgeCheck } from 'react-icons/hi';
import Navbar from '../components/Navbar';

const SKILLS_LIST = ['React', 'Python', 'Design', 'Marketing', 'iOS', 'Backend', 'ML/AI', 'DevOps', 'Writing', 'Video'];

const teammates = [
  {
    id: 1, name: 'Priya Sharma', username: 'priyasharma', avatar: '👩‍💻',
    role: 'Full Stack Developer', location: 'Bangalore, India',
    skills: ['React', 'Python', 'Backend'], online: true,
    bio: 'Building open-source tools for developers. Love contributing to GSSOC!',
    links: 4,
  },
  {
    id: 2, name: 'Marcus Chen', username: 'marcusdesigns', avatar: '🎨',
    role: 'UI/UX Designer', location: 'Singapore',
    skills: ['Design', 'React'], online: true,
    bio: 'Crafting beautiful interfaces. Looking for dev partners for my next project.',
    links: 7,
  },
  {
    id: 3, name: 'Aisha Nkosi', username: 'aishatech', avatar: '🚀',
    role: 'ML Engineer', location: 'Nairobi, Kenya',
    skills: ['ML/AI', 'Python', 'Backend'], online: false,
    bio: 'Working on AI tools for African language processing. Open to collabs!',
    links: 5,
  },
  {
    id: 4, name: 'Diego Rivera', username: 'diegomakes', avatar: '📱',
    role: 'iOS Developer', location: 'Mexico City, Mexico',
    skills: ['iOS', 'Design'], online: true,
    bio: 'Swift enthusiast. Building apps that make a difference in LATAM.',
    links: 3,
  },
  {
    id: 5, name: 'Sanya Kapoor', username: 'sanya_writes', avatar: '✍️',
    role: 'Technical Writer', location: 'Delhi, India',
    skills: ['Writing', 'Marketing'], online: false,
    bio: 'Turning complex tech into clear, human-friendly docs. Let\'s collab!',
    links: 6,
  },
  {
    id: 6, name: 'Luca Bianchi', username: 'lucadevops', avatar: '⚙️',
    role: 'DevOps Engineer', location: 'Milan, Italy',
    skills: ['DevOps', 'Backend', 'Python'], online: true,
    bio: 'Kubernetes wizard. Love helping teams ship faster with good CI/CD.',
    links: 2,
  },
];

export default function Teammates() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [onlineOnly, setOnlineOnly] = useState(false);

  const filtered = teammates.filter(t => {
    const matchSearch = !searchQuery ||
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchSkill = !selectedSkill || t.skills.includes(selectedSkill);
    const matchOnline = !onlineOnly || t.online;
    return matchSearch && matchSkill && matchOnline;
  });

  return (
    <div className="min-h-screen paper-bg paper-texture">
      <Navbar />

      {/* Decorative */}
      <div className="fixed top-20 right-10 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-30" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.08) 0%, transparent 70%)' }} />
      <div className="fixed bottom-0 left-0 w-72 h-72 rounded-full blur-3xl pointer-events-none opacity-20" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 relative z-10">

        {/* Header */}
        <div className="text-center mb-12 fade-in">
          <div className="pill inline-flex mb-6">
            <HiUserGroup className="w-3.5 h-3.5" />
            Community
          </div>
          <h1
            className="mb-4"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              letterSpacing: '-0.03em',
              color: '#1a1209',
              lineHeight: 1.1,
            }}
          >
            Find your <span className="serif-italic gradient-text">teammates</span>
          </h1>
          <p className="max-w-lg mx-auto text-base" style={{ color: '#7a6450' }}>
            Connect with fellow creators, developers and designers from the GSSOC community.
            Build something amazing together.
          </p>
        </div>

        {/* Filters */}
        <div
          className="fade-in mb-8 p-5 rounded-2xl"
          style={{
            background: 'rgba(255,252,248,0.97)',
            border: '1px solid rgba(212,130,42,0.12)',
            boxShadow: '0 2px 16px rgba(26,18,9,0.06)',
            animationDelay: '0.1s',
          }}
        >
          {/* Search bar */}
          <div className="relative mb-4">
            <HiSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
              style={{ color: '#c9b08a' }}
            />
            <input
              type="text"
              placeholder="Search by name, username, or role..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="input-field"
              style={{ paddingLeft: '48px' }}
            />
          </div>

          {/* Skill chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#c9b08a' }}>Filter:</span>
            {SKILLS_LIST.map(skill => (
              <button
                key={skill}
                onClick={() => setSelectedSkill(selectedSkill === skill ? null : skill)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200"
                style={{
                  background: selectedSkill === skill ? 'linear-gradient(135deg, #d4822a, #e89e3a)' : 'rgba(212,130,42,0.08)',
                  color: selectedSkill === skill ? 'white' : '#b8651e',
                  border: selectedSkill === skill ? 'none' : '1px solid rgba(212,130,42,0.2)',
                  boxShadow: selectedSkill === skill ? '0 4px 12px rgba(212,130,42,0.35)' : 'none',
                }}
              >
                {skill}
              </button>
            ))}

            <button
              onClick={() => setOnlineOnly(!onlineOnly)}
              className="ml-auto px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all duration-200"
              style={{
                background: onlineOnly ? 'rgba(16,185,129,0.12)' : 'rgba(212,130,42,0.06)',
                color: onlineOnly ? '#059669' : '#7a6450',
                border: onlineOnly ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(212,130,42,0.15)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: onlineOnly ? '#10b981' : '#c9b08a' }}
              />
              Online only
            </button>
          </div>
        </div>

        {/* Result count */}
        <p className="text-sm mb-6 font-medium" style={{ color: '#7a6450' }}>
          Showing <span style={{ color: '#d4822a', fontWeight: 700 }}>{filtered.length}</span> members
        </p>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((member, i) => (
            <div
              key={member.id}
              className="fade-in p-6 rounded-2xl group transition-all duration-300"
              style={{
                animationDelay: `${i * 0.06}s`,
                background: 'rgba(255,252,248,0.97)',
                border: '1px solid rgba(212,130,42,0.12)',
                boxShadow: '0 2px 12px rgba(26,18,9,0.05)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(26,18,9,0.10), 0 0 0 1px rgba(212,130,42,0.2)';
                e.currentTarget.style.borderColor = 'rgba(212,130,42,0.25)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(26,18,9,0.05)';
                e.currentTarget.style.borderColor = 'rgba(212,130,42,0.12)';
              }}
            >
              {/* Avatar + online indicator */}
              <div className="flex items-start justify-between mb-4">
                <div className="relative">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(212,130,42,0.12), rgba(232,158,58,0.08))',
                      border: '1px solid rgba(212,130,42,0.15)',
                    }}
                  >
                    {member.avatar}
                  </div>
                  {member.online && (
                    <span
                      className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white pulse-dot"
                      style={{ background: '#10b981' }}
                    />
                  )}
                </div>

                <Link
                  to={`/u/${member.username}`}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 opacity-0 group-hover:opacity-100"
                  style={{ background: 'rgba(212,130,42,0.08)', color: '#d4822a', border: '1px solid rgba(212,130,42,0.2)' }}
                >
                  View <HiArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Name & role */}
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>
                    {member.name}
                  </h3>
                  <HiBadgeCheck className="w-4 h-4 shrink-0" style={{ color: '#d4822a' }} />
                </div>
                <p className="text-xs font-medium" style={{ color: '#d4822a' }}>@{member.username}</p>
                <p className="text-sm mt-1 font-medium" style={{ color: '#3d2f1f' }}>{member.role}</p>
              </div>

              {/* Location */}
              <div className="flex items-center gap-1.5 mb-3">
                <HiLocationMarker className="w-3.5 h-3.5 shrink-0" style={{ color: '#c9b08a' }} />
                <span className="text-xs" style={{ color: '#7a6450' }}>{member.location}</span>
              </div>

              {/* Bio */}
              <p className="text-sm leading-relaxed mb-4" style={{ color: '#7a6450' }}>
                {member.bio}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {member.skills.map(skill => (
                  <span
                    key={skill}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold"
                    style={{ background: 'rgba(212,130,42,0.08)', color: '#b8651e', border: '1px solid rgba(212,130,42,0.15)' }}
                  >
                    <HiCode className="w-3 h-3" /> {skill}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div
                className="flex items-center justify-between pt-3"
                style={{ borderTop: '1px solid rgba(212,130,42,0.10)' }}
              >
                <span className="text-xs" style={{ color: '#c9b08a' }}>
                  {member.links} links shared
                </span>
                <span
                  className="text-xs font-semibold flex items-center gap-1"
                  style={{ color: member.online ? '#059669' : '#c9b08a' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: member.online ? '#10b981' : '#c9b08a' }} />
                  {member.online ? 'Online now' : 'Offline'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🔍</p>
            <p className="font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>No teammates found</p>
            <p className="text-sm mt-2" style={{ color: '#7a6450' }}>Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  );
}
