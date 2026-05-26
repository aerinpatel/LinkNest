import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiColorSwatch, HiEye, HiSparkles } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

const templates = [
  {
    id: 'minimal',
    name: 'Minimal Warm',
    tag: 'Popular',
    tagColor: '#d4822a',
    description: 'Clean, warm tones with generous whitespace. Perfect for creatives and writers.',
    preview: {
      bg: 'linear-gradient(135deg, #fdf8f0 0%, #faeacc 100%)',
      accent: '#d4822a',
      links: ['My Portfolio', 'Blog Posts', 'Contact Me'],
      avatar: '🪺',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight Dark',
    tag: 'Sleek',
    tagColor: '#6366f1',
    description: 'Deep dark backgrounds with electric purple accents. Ideal for developers and designers.',
    preview: {
      bg: 'linear-gradient(135deg, #0f0f1a 0%, #1a1030 100%)',
      accent: '#818cf8',
      links: ['GitHub', 'Dribbble', 'Resume'],
      avatar: '🌙',
    },
  },
  {
    id: 'forest',
    name: 'Forest Sage',
    tag: 'Nature',
    tagColor: '#16a34a',
    description: 'Earthy greens and organic textures. A grounded, natural feel for wellness creators.',
    preview: {
      bg: 'linear-gradient(135deg, #f0f7f2 0%, #d4e4d8 100%)',
      accent: '#16a34a',
      links: ['My Garden', 'Recipes', 'Yoga Studio'],
      avatar: '🌿',
    },
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    tag: 'Fresh',
    tagColor: '#0ea5e9',
    description: 'Crisp blues and aqua tones inspired by the sea. Great for travelers and photographers.',
    preview: {
      bg: 'linear-gradient(135deg, #f0f8ff 0%, #d8eaf5 100%)',
      accent: '#0ea5e9',
      links: ['My Photos', 'Travel Blog', 'Gear List'],
      avatar: '🌊',
    },
  },
  {
    id: 'rose',
    name: 'Rose Gold',
    tag: 'Elegant',
    tagColor: '#e11d48',
    description: 'Soft blush pinks with gold accents. Sophisticated and feminine aesthetic.',
    preview: {
      bg: 'linear-gradient(135deg, #fff0f3 0%, #fde8ed 100%)',
      accent: '#e11d48',
      links: ['Shop My Looks', 'Wishlist', 'Collabs'],
      avatar: '🌸',
    },
  },
  {
    id: 'mono',
    name: 'Monochrome',
    tag: 'Timeless',
    tagColor: '#374151',
    description: 'Pure black and white with strong typography. Bold and editorial in character.',
    preview: {
      bg: 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
      accent: '#111827',
      links: ['Portfolio', 'Essays', 'Newsletter'],
      avatar: '✦',
    },
  },
];

export default function Templates() {
  const { user } = useAuth();
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="min-h-screen paper-bg paper-texture">
      <Navbar />

      {/* Decorative orbs */}
      <div className="fixed top-20 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-40" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.08) 0%, transparent 70%)' }} />
      <div className="fixed bottom-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-30" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 relative z-10">

        {/* Header */}
        <div className="text-center mb-14 fade-in">
          <div className="pill inline-flex mb-6">
            <HiColorSwatch className="w-3.5 h-3.5" />
            Templates
          </div>
          <h1
            className="mb-5"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              letterSpacing: '-0.03em',
              color: '#1a1209',
              lineHeight: 1.1,
            }}
          >
            Find your perfect <span className="serif-italic gradient-text">style</span>
          </h1>
          <p className="max-w-xl mx-auto text-base" style={{ color: '#7a6450' }}>
            Choose from our curated collection of beautiful, hand-crafted templates.
            Customize every detail to match your unique personality.
          </p>
        </div>

        {/* Template grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((tpl, i) => (
            <div
              key={tpl.id}
              className="fade-in rounded-2xl overflow-hidden cursor-pointer group"
              style={{
                animationDelay: `${i * 0.07}s`,
                background: 'rgba(255,252,248,0.97)',
                border: `1px solid ${hoveredId === tpl.id ? 'rgba(212,130,42,0.30)' : 'rgba(212,130,42,0.12)'}`,
                boxShadow: hoveredId === tpl.id
                  ? '0 16px 48px rgba(26,18,9,0.12), 0 4px 16px rgba(26,18,9,0.06)'
                  : '0 2px 12px rgba(26,18,9,0.06)',
                transform: hoveredId === tpl.id ? 'translateY(-6px)' : 'translateY(0)',
                transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
              onMouseEnter={() => setHoveredId(tpl.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Preview card */}
              <div
                className="p-6 h-52 flex flex-col items-center justify-center relative overflow-hidden"
                style={{ background: tpl.preview.bg }}
              >
                <div className="text-3xl mb-3">{tpl.preview.avatar}</div>
                <div className="w-full max-w-[160px] space-y-2">
                  {tpl.preview.links.map((link, j) => (
                    <div
                      key={j}
                      className="w-full py-2 px-3 rounded-xl text-center text-xs font-semibold"
                      style={{
                        background: 'rgba(255,255,255,0.7)',
                        border: `1px solid ${tpl.preview.accent}22`,
                        color: tpl.preview.accent,
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {link}
                    </div>
                  ))}
                </div>

                {/* Overlay on hover */}
                <div
                  className="absolute inset-0 flex items-center justify-center gap-3 transition-opacity duration-200"
                  style={{ opacity: hoveredId === tpl.id ? 1 : 0, background: 'rgba(0,0,0,0.22)', backdropFilter: 'blur(4px)' }}
                >
                  <button
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white"
                    style={{ background: tpl.preview.accent, boxShadow: '0 4px 12px rgba(0,0,0,0.25)' }}
                  >
                    <HiEye className="w-3.5 h-3.5" /> Preview
                  </button>
                  <Link
                    to={user ? '/editor' : '/register'}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold"
                    style={{ background: 'rgba(255,255,255,0.95)', color: '#1a1209', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}
                  >
                    Use This <HiArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

              {/* Info */}
              <div className="px-6 py-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', fontSize: '16px' }}>
                    {tpl.name}
                  </h3>
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: `${tpl.tagColor}18`, color: tpl.tagColor }}
                  >
                    {tpl.tag}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#7a6450' }}>{tpl.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        {!user && (
          <div
            className="mt-16 text-center p-12 rounded-3xl fade-in"
            style={{
              background: 'linear-gradient(135deg, #fdf6ee 0%, #faeacc 100%)',
              border: '1px solid rgba(212,130,42,0.2)',
            }}
          >
            <HiSparkles className="w-8 h-8 mx-auto mb-4" style={{ color: '#d4822a' }} />
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>
              Ready to pick yours?
            </h2>
            <p className="mb-7 text-sm" style={{ color: '#7a6450' }}>
              Sign up for free and apply any template to your link page instantly.
            </p>
            <Link to="/register" className="btn-primary">
              Create Free Account <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
