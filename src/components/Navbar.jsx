import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, ChevronDown, LogOut, LayoutDashboard, Shield, Sun, Moon, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Activities', href: '#activities' },
  { label: 'Events', href: '#events' },
  { label: 'Workshops', href: '#workshops' },
  { label: 'Projects', href: '#projects' },
  { label: 'Team', href: '#team' },
];

const SEARCH_DATA = [
  { title: 'Arduino Workshop', type: 'Workshop', href: '#workshops' },
  { title: 'ROS2 & Robotics Workshop', type: 'Workshop', href: '#workshops' },
  { title: '5G Networks Workshop', type: 'Workshop', href: '#workshops' },
  { title: 'ROUTER Robo-Rumble 2025', type: 'Competition', href: '#competitions' },
  { title: 'ECE Innovation Showcase', type: 'Competition', href: '#competitions' },
  { title: 'Line Follower Robot', type: 'Project', href: '#projects' },
  { title: 'Smart Campus Energy Monitor', type: 'Project', href: '#projects' },
  { title: 'AI Traffic Flow Predictor', type: 'Project', href: '#projects' },
  { title: 'National Robotics Championship', type: 'Event', href: '#events' },
  { title: 'IoT & Smart Systems Workshop', type: 'Event', href: '#events' },
  { title: 'Join ROUTER', type: 'Page', href: '#join' },
  { title: 'Meet the Team', type: 'Page', href: '#team' },
];

const typeColors = {
  Workshop: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  Competition: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
  Project: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400',
  Event: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  Page: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
};

function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const q = query.toLowerCase();
    setResults(SEARCH_DATA.filter(d => d.title.toLowerCase().includes(q)).slice(0, 6));
  }, [query]);

  useEffect(() => {
    const handler = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const go = (href) => {
    setQuery(''); setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative" ref={ref}>
      <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-white/80 focus-within:bg-white/15 focus-within:border-white/30 transition-all w-44 lg:w-56">
        <Search size={14} className="flex-shrink-0 opacity-70" />
        <input
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search..."
          className="bg-transparent text-sm text-white placeholder-white/50 outline-none w-full"
        />
        {query && <button onClick={() => setQuery('')}><X size={12} className="opacity-60 hover:opacity-100" /></button>}
      </div>
      {open && results.length > 0 && (
        <div className="absolute top-full mt-2 left-0 w-72 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl overflow-hidden z-50">
          {results.map((r, i) => (
            <button key={i} onClick={() => go(r.href)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <div className="flex-1 text-sm text-gray-800 dark:text-gray-200">{r.title}</div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[r.type]}`}>{r.type}</span>
            </button>
          ))}
        </div>
      )}
      {open && query && results.length === 0 && (
        <div className="absolute top-full mt-2 left-0 w-64 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl px-4 py-3 text-sm text-gray-400">
          No results for "{query}"
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const { dark, toggle } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    if (!isHome) { navigate('/'); setTimeout(() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }), 300); }
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogout = () => { logout(); setUserOpen(false); navigate('/'); };

  return (
    <nav className={`fixed top-3 left-4 right-4 z-50 rounded-2xl transition-all duration-300 ${
      scrolled ? 'bg-blue-900/95 backdrop-blur-md shadow-lg shadow-blue-950/20' : 'bg-blue-900/80 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="font-heading text-xl font-bold text-white tracking-widest">
            ROUTER
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(l => (
              <button key={l.href} onClick={() => scrollTo(l.href)}
                className="text-blue-200 hover:text-white text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors">
                {l.label}
              </button>
            ))}
          </div>

          {/* Right controls */}
          <div className="hidden lg:flex items-center gap-3">
            <SearchBar />
            {/* Dark mode toggle */}
            <button onClick={toggle}
              className="p-2 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors">
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {user ? (
              <div className="relative">
                <button onClick={() => setUserOpen(o => !o)}
                  className="flex items-center gap-2 text-blue-200 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium">
                  <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                    {user.name?.charAt(0)}
                  </div>
                  {user.name?.split(' ')[0]}
                  <ChevronDown size={14} className={`transition-transform ${userOpen ? 'rotate-180' : ''}`} />
                </button>
                {userOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 shadow-xl overflow-hidden">
                    {isAdmin && (
                      <Link to="/admin" onClick={() => setUserOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
                        <Shield size={14} className="text-red-500" /> Admin Panel
                      </Link>
                    )}
                    <Link to="/dashboard" onClick={() => setUserOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800">
                      <LayoutDashboard size={14} className="text-blue-600" /> Dashboard
                    </Link>
                    <div className="border-t border-gray-100 dark:border-gray-700" />
                    <button onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-1.5 bg-white text-blue-900 hover:bg-blue-50 text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors">
                <User size={14} /> Sign In
              </Link>
            )}
          </div>

          {/* Mobile */}
          <div className="lg:hidden flex items-center gap-2">
            <button onClick={toggle} className="p-1.5 rounded-lg text-blue-200 hover:text-white">
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button onClick={() => setMobileOpen(o => !o)} className="p-1.5 rounded-lg text-blue-200 hover:text-white">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden px-4 pb-4 border-t border-white/10 mt-1">
          <div className="py-3">
            <SearchBar />
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map(l => (
              <button key={l.href} onClick={() => scrollTo(l.href)}
                className="text-blue-200 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 text-left transition-colors">
                {l.label}
              </button>
            ))}
            {user ? (
              <>
                <div className="border-t border-white/10 my-1" />
                {isAdmin && <Link to="/admin" onClick={() => setMobileOpen(false)} className="text-blue-200 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10">Admin Panel</Link>}
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="text-blue-200 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10">Dashboard</Link>
                <button onClick={handleLogout} className="text-red-400 text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 text-left">Sign Out</button>
              </>
            ) : (
              <Link to="/login" className="text-sm font-semibold text-blue-200 hover:text-white px-3 py-2">Sign In</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
