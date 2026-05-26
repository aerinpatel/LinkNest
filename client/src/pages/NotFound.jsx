import { Link } from 'react-router-dom';
import { HiLink, HiHome } from 'react-icons/hi';

export default function NotFound() {
  return (
    <div className="min-h-screen gradient-bg noise-bg flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl float" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-accent-400/8 rounded-full blur-3xl float" style={{ animationDelay: '2s' }} />

      <div className="text-center relative z-10 fade-in">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-400/20 flex items-center justify-center mx-auto mb-6">
          <HiLink className="w-10 h-10 text-primary-400" />
        </div>
        <h1 className="text-8xl font-extrabold font-display gradient-text mb-4">404</h1>
        <p className="text-xl text-surface-100/60 mb-2">This link doesn't nest here</p>
        <p className="text-sm text-surface-100/40 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium text-sm hover:shadow-lg hover:shadow-primary-500/25 transition-all hover:-translate-y-0.5"
        >
          <HiHome className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
