import { useAuth } from '../../context/AuthContext';
import { store } from '../../store/appStore';
import { Users, BookOpen, Trophy, Calendar, FolderKanban, Bell, Image, ClipboardList, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminOverview() {
  const { user } = useAuth();
  const users = store.getUsers();
  const workshops = store.getWorkshops();
  const competitions = store.getCompetitions();
  const events = store.getEvents();
  const announcements = store.getAnnouncements();
  const compRegs = store.getCompRegs();
  const workshopRegs = store.getWorkshopRegs();

  const pendingRegs = compRegs.filter(r => r.status === 'PENDING').length;

  const statCards = [
    { label:'Total Users', value: users.length, icon: Users, color:'text-blue-700', bg:'bg-blue-50 dark:bg-blue-900/20', path:'/admin/users' },
    { label:'Events', value: events.length, icon: Calendar, color:'text-emerald-700', bg:'bg-emerald-50 dark:bg-emerald-900/20', path:'/admin/events' },
    { label:'Workshops', value: workshops.length, icon: BookOpen, color:'text-violet-700', bg:'bg-violet-50 dark:bg-violet-900/20', path:'/admin/workshops' },
    { label:'Competitions', value: competitions.length, icon: Trophy, color:'text-amber-700', bg:'bg-amber-50 dark:bg-amber-900/20', path:'/admin/competitions' },
    { label:'Announcements', value: announcements.filter(a => a.isActive).length, icon: Bell, color:'text-cyan-700', bg:'bg-cyan-50 dark:bg-cyan-900/20', path:'/admin/announcements' },
    { label:'Hero Slides', value: store.getSlides().filter(s => s.active).length, icon: Image, color:'text-rose-700', bg:'bg-rose-50 dark:bg-rose-900/20', path:'/admin/slides' },
  ];

  const roleBreakdown = [
    { label:'Admins', count: users.filter(u=>u.role==='ADMIN').length, color:'text-red-600', bg:'bg-red-50 dark:bg-red-900/20' },
    { label:'Members', count: users.filter(u=>u.role==='MEMBER').length, color:'text-blue-600', bg:'bg-blue-50 dark:bg-blue-900/20' },
    { label:'Students', count: users.filter(u=>u.role==='STUDENT').length, color:'text-emerald-600', bg:'bg-emerald-50 dark:bg-emerald-900/20' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Admin Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Welcome back, {user?.name?.split(' ')[0]}. Here's your club at a glance.</p>
      </div>

      {/* Alert for pending registrations */}
      {pendingRegs > 0 && (
        <div className="flex items-center gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl px-4 py-3">
          <Clock size={18} className="text-amber-600 flex-shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-300 font-medium">
            {pendingRegs} competition registration{pendingRegs > 1 ? 's' : ''} pending your approval.
          </p>
          <Link to="/admin/competitions" className="ml-auto text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline">Review →</Link>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, bg, path }) => (
          <Link key={label} to={path} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-4 card-hover text-center group">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform`}>
              <Icon size={18} className={color} />
            </div>
            <div className={`font-heading text-2xl font-bold ${color}`}>{value}</div>
            <div className="text-xs text-gray-400 font-medium mt-0.5 leading-tight">{label}</div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* User breakdown */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">Users</h3>
            <Link to="/admin/users" className="text-xs text-blue-600 font-medium hover:underline">Manage →</Link>
          </div>
          <div className="space-y-2 mb-4">
            {roleBreakdown.map(r => (
              <div key={r.label} className={`flex items-center justify-between p-2.5 ${r.bg} rounded-lg`}>
                <span className={`text-sm font-semibold ${r.color}`}>{r.label}</span>
                <span className={`font-heading text-xl font-bold ${r.color}`}>{r.count}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 dark:border-gray-800 pt-3">
            <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">Recent</h4>
            {users.slice(-3).reverse().map(u => (
              <div key={u.id} className="flex items-center gap-2 py-1.5">
                <div className="w-7 h-7 bg-blue-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0 overflow-hidden">
                  {u.avatarUrl ? <img src={u.avatarUrl} className="w-full h-full object-cover" /> : u.name?.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-gray-900 dark:text-white truncate">{u.name}</div>
                  <div className="text-[10px] text-gray-400">{u.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workshop fill rates */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">Workshop Fill</h3>
            <Link to="/admin/workshop-regs" className="text-xs text-blue-600 font-medium hover:underline">View Regs →</Link>
          </div>
          <div className="space-y-3">
            {workshops.map(w => {
              const regCount = workshopRegs.filter(r => r.workshopId === w.id).length;
              const pct = Math.round((regCount / w.totalSeats) * 100);
              return (
                <div key={w.id}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300 truncate pr-2">{w.title.length > 24 ? w.title.slice(0,24)+'…' : w.title}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0">{regCount}/{w.totalSeats}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${pct>=90?'bg-red-500':pct>=70?'bg-amber-500':'bg-emerald-500'}`} style={{width:`${pct}%`}} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Competition registrations */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">Comp Regs</h3>
            <Link to="/admin/competitions" className="text-xs text-blue-600 font-medium hover:underline">Manage →</Link>
          </div>
          <div className="space-y-2">
            {compRegs.slice(-5).reverse().map(r => (
              <div key={r.id} className="flex items-center gap-2.5 py-1.5 border-b border-gray-50 dark:border-gray-800 last:border-0">
                <div className="w-7 h-7 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Trophy size={13} className="text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-gray-900 dark:text-white truncate">{r.teamName}</div>
                  <div className="text-[10px] text-gray-400">{r.userName} · {r.category}</div>
                </div>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 ${r.status==='CONFIRMED'?'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400':r.status==='REJECTED'?'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400':'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400'}`}>{r.status}</span>
              </div>
            ))}
            {compRegs.length === 0 && <div className="text-center py-4 text-gray-400 text-xs">No registrations yet</div>}
          </div>
        </div>
      </div>

      {/* Active announcements */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">Active Announcements</h3>
          <Link to="/admin/announcements" className="text-xs text-blue-600 font-medium hover:underline">Manage →</Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {announcements.filter(a => a.isActive).slice(0, 4).map(a => (
            <div key={a.id} className={`p-3 rounded-xl border-l-4 ${a.priority==='HIGH'?'bg-red-50 dark:bg-red-900/10 border-red-500':a.priority==='MEDIUM'?'bg-amber-50 dark:bg-amber-900/10 border-amber-500':'bg-blue-50 dark:bg-blue-900/10 border-blue-500'}`}>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className={`text-[10px] font-bold uppercase ${a.priority==='HIGH'?'text-red-600':a.priority==='MEDIUM'?'text-amber-600':'text-blue-600'}`}>{a.priority}</span>
                <span className="text-[10px] text-gray-400">· {a.audience}</span>
              </div>
              <p className="text-xs font-semibold text-gray-900 dark:text-white leading-snug">{a.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
