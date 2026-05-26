import { useState, useEffect } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { HiChartBar, HiDeviceMobile, HiGlobeAlt, HiDesktopComputer } from 'react-icons/hi';

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('7d');

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/analytics?period=${period}`);
        setData(res.data);
      } catch (error) {
        toast.error('Failed to load analytics');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [period]);

  const getDeviceIcon = (device) => {
    switch(device) {
      case 'mobile': return <HiDeviceMobile className="w-5 h-5" style={{ color: '#0ea5e9' }} />;
      case 'desktop': return <HiDesktopComputer className="w-5 h-5" style={{ color: '#d4822a' }} />;
      default: return <HiGlobeAlt className="w-5 h-5" style={{ color: '#c9b08a' }} />;
    }
  };

  if (loading && !data) {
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
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.05) 0%, transparent 70%)' }} />
      <Sidebar />

      <main className="flex-1 p-8 overflow-y-auto z-10">
        <div className="max-w-5xl mx-auto space-y-8 fade-in">

          <header className="flex justify-between items-end flex-wrap gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#c9b08a', letterSpacing: '0.08em' }}>Insights</p>
              <h1 className="text-3xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', letterSpacing: '-0.02em' }}>Analytics</h1>
              <p className="text-sm mt-1" style={{ color: '#7a6450' }}>Deep dive into your link performance.</p>
            </div>

            {/* Period selector */}
            <div className="flex items-center gap-1 p-1 rounded-2xl" style={{ background: 'rgba(255,252,248,0.95)', border: '1px solid rgba(212,130,42,0.15)' }}>
              {['24h', '7d', '30d', '90d'].map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
                  style={{
                    background: period === p ? 'linear-gradient(135deg, #d4822a, #e89e3a)' : 'transparent',
                    color: period === p ? '#fefcf8' : '#7a6450',
                    boxShadow: period === p ? '0 2px 8px rgba(212,130,42,0.3)' : 'none',
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Top Links */}
            <div
              className="lg:col-span-2 p-7 rounded-3xl"
              style={{ background: 'rgba(255,252,248,0.95)', border: '1px solid rgba(212,130,42,0.10)', boxShadow: '0 2px 16px rgba(26,18,9,0.05)' }}
            >
              <h3 className="font-bold mb-6 flex items-center gap-2.5" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209', fontSize: '17px' }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(212,130,42,0.10)' }}>
                  <HiChartBar className="w-4 h-4" style={{ color: '#d4822a' }} />
                </div>
                Top Performing Links
              </h3>

              <div className="space-y-3">
                {!data?.topLinks?.length ? (
                  <div className="text-center py-10 text-sm" style={{ color: '#c9b08a' }}>No clicks recorded in this period.</div>
                ) : (
                  data.topLinks.map((link, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-2xl transition-all"
                      style={{ background: 'rgba(253,246,238,0.6)', border: '1px solid rgba(212,130,42,0.08)' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(212,130,42,0.07)'; e.currentTarget.style.borderColor = 'rgba(212,130,42,0.15)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(253,246,238,0.6)'; e.currentTarget.style.borderColor = 'rgba(212,130,42,0.08)'; }}
                    >
                      <div className="flex-1 truncate pr-4">
                        <h4 className="font-semibold text-sm truncate" style={{ color: '#1a1209' }}>{link.title}</h4>
                        <p className="text-xs truncate mt-0.5" style={{ color: '#c9b08a' }}>{link.url}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#d4822a' }}>{link.clicks}</div>
                        <div className="text-xs" style={{ color: '#c9b08a' }}>clicks</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Side panels */}
            <div className="space-y-5">
              <div className="p-6 rounded-3xl" style={{ background: 'rgba(255,252,248,0.95)', border: '1px solid rgba(212,130,42,0.10)', boxShadow: '0 2px 16px rgba(26,18,9,0.05)' }}>
                <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: '#c9b08a', letterSpacing: '0.08em' }}>Devices</h3>
                <div className="space-y-3">
                  {!data?.devices?.length ? (
                    <div className="text-sm" style={{ color: '#c9b08a' }}>No data available</div>
                  ) : (
                    data.devices.map(d => (
                      <div key={d._id} className="flex justify-between items-center">
                        <div className="flex items-center gap-2 capitalize text-sm" style={{ color: '#3d2f1f' }}>
                          {getDeviceIcon(d._id)}
                          {d._id}
                        </div>
                        <span className="font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>{d.count}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="p-6 rounded-3xl" style={{ background: 'rgba(255,252,248,0.95)', border: '1px solid rgba(212,130,42,0.10)', boxShadow: '0 2px 16px rgba(26,18,9,0.05)' }}>
                <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: '#c9b08a', letterSpacing: '0.08em' }}>Referrers</h3>
                <div className="space-y-3">
                  {!data?.referrers?.length ? (
                    <div className="text-sm" style={{ color: '#c9b08a' }}>No data available</div>
                  ) : (
                    data.referrers.map(r => (
                      <div key={r._id} className="flex justify-between items-center text-sm">
                        <div className="truncate pr-4" style={{ color: '#3d2f1f' }}>{r._id}</div>
                        <span className="font-bold" style={{ fontFamily: 'Syne, sans-serif', color: '#1a1209' }}>{r.count}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
