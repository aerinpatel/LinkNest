import { useState, useEffect } from 'react';
import { HiLink, HiEye, HiCursorClick, HiChartPie, HiChartBar, HiArrowRight } from 'react-icons/hi';
import Sidebar from '../components/dashboard/Sidebar';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalLinks: 0, totalViews: user?.totalViews || 0, totalClicks: 0, ctr: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [linksRes, analyticsRes] = await Promise.all([api.get('/links'), api.get('/analytics')]);
        const totalLinks = linksRes.data.length;
        const totalClicks = analyticsRes.data.totalClicks;
        const totalViews = user?.totalViews || 0;
        const ctr = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : 0;
        setStats({ totalLinks, totalViews, totalClicks, ctr });
      } catch {
        toast.error('Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  const statCards = [
    { label: 'Total Links', value: stats.totalLinks, icon: HiLink, accent: '#d4822a', bg: 'rgba(212,130,42,0.08)', iconColor: '#d4822a' },
    { label: 'Profile Views', value: stats.totalViews, icon: HiEye, accent: '#0ea5e9', bg: 'rgba(14,165,233,0.08)', iconColor: '#0ea5e9' },
    { label: 'Link Clicks', value: stats.totalClicks, icon: HiCursorClick, accent: '#22c55e', bg: 'rgba(34,197,94,0.08)', iconColor: '#22c55e' },
    { label: 'Avg. CTR', value: `${stats.ctr}%`, icon: HiChartPie, accent: '#a855f7', bg: 'rgba(168,85,247,0.08)', iconColor: '#a855f7' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex" style={{ background: '#fdf8f0' }}>
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-2 rounded-full animate-spin" style={{ borderColor: 'rgba(212,130,42,0.2)', borderTopColor: '#d4822a' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex relative" style={{ background: '#fdf8f0' }}>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.05) 0%, transparent 70%)' }} />
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto z-10">
        <div className="max-w-5xl mx-auto space-y-8 fade-in">

          {/* Header */}
          <header className="flex justify-between items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#c9b08a', letterSpacing: '0.08em' }}>Overview</p>
              <h1 className="text-3xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', letterSpacing: '-0.02em' }}>Dashboard</h1>
              <p className="text-sm mt-1" style={{ color: '#7a6450' }}>Welcome back, <strong style={{ color: '#3d2f1f' }}>{user?.name}</strong></p>
            </div>
            {user?.username && (
              <a
                href={`/u/${user.username}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all"
                style={{ background: 'rgba(255,252,248,0.95)', border: '1px solid rgba(212,130,42,0.15)', color: '#3d2f1f', boxShadow: '0 2px 8px rgba(26,18,9,0.05)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(212,130,42,0.30)'; e.currentTarget.style.background = '#fefcf8'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(212,130,42,0.15)'; e.currentTarget.style.background = 'rgba(255,252,248,0.95)'; }}
              >
                <HiEye className="w-4 h-4" style={{ color: '#d4822a' }} />
                View Public Page
              </a>
            )}
          </header>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {statCards.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-2xl transition-all duration-300"
                  style={{
                    background: 'rgba(255,252,248,0.95)',
                    border: '1px solid rgba(212,130,42,0.10)',
                    boxShadow: '0 2px 12px rgba(26,18,9,0.05)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(26,18,9,0.09)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(26,18,9,0.05)'; }}
                >
                  <div className="flex justify-between items-start mb-5">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
                      <Icon className="w-5 h-5" style={{ color: stat.iconColor }} />
                    </div>
                  </div>
                  <p className="text-3xl font-bold mb-1" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', letterSpacing: '-0.02em' }}>{stat.value}</p>
                  <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#c9b08a' }}>{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* CTA to analytics */}
          <div
            className="p-10 rounded-3xl text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(253,246,238,0.95) 0%, rgba(250,234,204,0.8) 100%)',
              border: '1px solid rgba(212,130,42,0.15)',
              boxShadow: '0 4px 24px rgba(212,130,42,0.08)',
            }}
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.10) 0%, transparent 70%)' }} />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: 'rgba(212,130,42,0.10)', border: '1px solid rgba(212,130,42,0.20)' }}>
                <HiChartBar className="w-7 h-7" style={{ color: '#d4822a' }} />
              </div>
              <h2 className="text-xl font-bold mb-2" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>Want deeper insights?</h2>
              <p className="text-sm mb-7 max-w-sm mx-auto" style={{ color: '#7a6450' }}>
                Check out the Analytics tab for detailed breakdowns by device, browser, referrers, and specific link performance.
              </p>
              <a
                href="/analytics"
                className="btn-primary"
                style={{ fontSize: '14px', padding: '12px 28px' }}
              >
                View Full Analytics
                <HiArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
