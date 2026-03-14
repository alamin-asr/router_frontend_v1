import { useAuth } from '../../context/AuthContext';
import { store } from '../../store/appStore';
import { Trophy, Bell, CheckCircle, Clock, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StudentHome() {
  const { user } = useAuth();
  const regs = store.getCompRegs().filter(r => r.userId === user?.id);
  const competitions = store.getCompetitions().filter(c => c.isActive);
  const announcements = store.getAnnouncements().filter(a => a.isActive && (a.audience === 'ALL' || a.audience === 'STUDENT')).slice(0, 3);

  const stats = [
    { label: 'Active Competitions', value: competitions.length, icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'My Registrations', value: regs.length, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { label: 'Pending Approval', value: regs.filter(r => r.status === 'PENDING').length, icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Announcements', value: announcements.length, icon: Bell, color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{user?.university || user?.department}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4">
            <div className={`w-9 h-9 ${s.bg} rounded-lg flex items-center justify-center mb-2`}><s.icon size={18} className={s.color} /></div>
            <div className={`font-heading text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Available competitions */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">Open Competitions</h3>
            <Link to="/student/competitions" className="text-xs text-blue-600 hover:underline">View all →</Link>
          </div>
          <div className="space-y-3">
            {competitions.slice(0, 3).map(c => (
              <div key={c.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div className="w-9 h-9 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center flex-shrink-0"><Trophy size={16} className="text-amber-600" /></div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 dark:text-white text-sm truncate">{c.title}</div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                    <Calendar size={10} className="text-blue-500" />{c.deadline}
                    <span className="text-amber-600 font-semibold">{c.prize}</span>
                  </div>
                </div>
                {regs.find(r => r.competitionId === c.id) ? (
                  <span className="text-xs bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full font-semibold">Registered</span>
                ) : (
                  <Link to="/student/competitions" className="text-xs bg-blue-700 text-white px-3 py-1 rounded-full font-semibold hover:bg-blue-600 transition-colors">Register</Link>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Announcements */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white mb-4">Recent Announcements</h3>
          <div className="space-y-3">
            {announcements.map(a => (
              <div key={a.id} className={`p-3 rounded-xl border-l-4 ${a.priority === 'HIGH' ? 'bg-red-50 dark:bg-red-900/10 border-red-400' : a.priority === 'MEDIUM' ? 'bg-amber-50 dark:bg-amber-900/10 border-amber-400' : 'bg-blue-50 dark:bg-blue-900/10 border-blue-400'}`}>
                <div className="font-semibold text-gray-900 dark:text-white text-sm leading-snug">{a.title}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{a.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
