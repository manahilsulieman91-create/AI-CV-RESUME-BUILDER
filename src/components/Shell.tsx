import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { LayoutGrid, FilePlus2 } from 'lucide-react';

export default function Shell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-ink-50 paper-texture flex flex-col">
      <header className="border-b border-ink-200/70 bg-ink-50/90 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <nav className="flex items-center gap-1.5">
            <Link
              to="/versions"
              className={`hidden sm:flex items-center gap-1.5 text-sm font-medium px-3.5 py-2 rounded-full transition-colors ${
                isActive('/versions') ? 'bg-ink-900 text-white' : 'text-ink-700 hover:bg-ink-100'
              }`}
            >
              <LayoutGrid size={15} />
              My Resumes
            </Link>
            <Link
              to="/build"
              className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-full bg-clay-500 text-white hover:bg-clay-600 transition-colors shadow-paper"
            >
              <FilePlus2 size={15} />
              <span className="hidden sm:inline">New Resume</span>
              <span className="sm:hidden">New</span>
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-ink-200/70 py-6">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-ink-400">
          <p>Keystone — tailored resumes, minus the guesswork.</p>
          <p>Your data stays on this device.</p>
        </div>
      </footer>
    </div>
  );
}
