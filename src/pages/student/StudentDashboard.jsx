import { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Trophy, User, Bell, LogOut, Menu, Home, LayoutDashboard } from 'lucide-react';
import StudentHome from './StudentHome';
import StudentCompetitions from './StudentCompetitions';
import StudentNotifications from './StudentNotifications';
import ProfileSettings from '../../components/shared/ProfileSettings';

const NAV = [
  { path:'/student', label:'Dashboard', icon: LayoutDashboard, exact:true },
  { path:'/student/competitions', label:'Competitions', icon: Trophy },
  { path:'/student/notifications', label:'Notifications', icon: Bell },
  { path:'/student/profile', label:'My Profile', icon: User },
];

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isActive = (path, exact) => exact ? location.pathname === path : location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}>
        <div className="p-5 border-b border-gray-100 dark:border-gray-800">
          <Link to="/" className="font-heading text-xl font-bold text-blue-700 dark:text-blue-400 tracking-widest">ROUTER</Link>
          <p className="text-xs text-gray-400 mt-0.5">Student Portal</p>
        </div>
        <div className="p-4 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {user?.avatarUrl ? <img src={user.avatarUrl} className="w-full h-full object-cover" /> : user?.name?.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-gray-900 dark:text-white text-sm truncate">{user?.name}</div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400">{user?.university || user?.department}</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map(item => (
            <Link key={item.path} to={item.path} onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive(item.path, item.exact) ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'}`}>
              <item.icon size={17} />{item.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-100 dark:border-gray-800 space-y-1">
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"><Home size={17} />Home</Link>
          <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><LogOut size={17} />Sign Out</button>
        </div>
      </aside>
      {mobileOpen && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />}
      <div className="flex-1 min-w-0">
        <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-0 z-30">
          <button onClick={() => setMobileOpen(true)} className="p-1.5 rounded-lg text-gray-500"><Menu size={20} /></button>
          <span className="font-heading font-bold text-blue-700 dark:text-blue-400">Student Portal</span>
          <div className="w-8" />
        </div>
        <main className="p-6 lg:p-8">
          <Routes>
            <Route index element={<StudentHome />} />
            <Route path="competitions" element={<StudentCompetitions />} />
            <Route path="notifications" element={<StudentNotifications />} />
            <Route path="profile" element={<ProfileSettings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
