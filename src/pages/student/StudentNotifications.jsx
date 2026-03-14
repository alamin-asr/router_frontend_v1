import { useAuth } from '../../context/AuthContext';
import { store } from '../../store/appStore';
import { Bell, AlertTriangle, Info } from 'lucide-react';

export default function StudentNotifications() {
  const { user } = useAuth();
  const announcements = store.getAnnouncements().filter(a => a.isActive && (a.audience === 'ALL' || a.audience === 'STUDENT'));
  const myRegs = store.getCompRegs().filter(r => r.userId === user?.id);
  const regsWithStatus = myRegs.map(r => {
    const comp = store.getCompetitions().find(c => c.id === r.competitionId);
    return { ...r, compTitle: comp?.title };
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>

      {/* Registration statuses */}
      {regsWithStatus.length > 0 && (
        <div>
          <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-3 text-sm">Registration Updates</h3>
          <div className="space-y-2">
            {regsWithStatus.map(r => (
              <div key={r.id} className={`flex items-center gap-3 p-4 rounded-xl border ${r.status === 'CONFIRMED' ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' : r.status === 'REJECTED' ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800' : 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'}`}>
                <Bell size={18} className={r.status === 'CONFIRMED' ? 'text-emerald-600' : r.status === 'REJECTED' ? 'text-red-600' : 'text-amber-600'} />
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{r.compTitle}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Team <strong>{r.teamName}</strong> — Status: <strong>{r.status}</strong></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Announcements */}
      <div>
        <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-3 text-sm">Club Announcements</h3>
        <div className="space-y-3">
          {announcements.map(a => (
            <div key={a.id} className={`p-4 rounded-xl border-l-4 ${a.priority === 'HIGH' ? 'bg-red-50 dark:bg-red-900/10 border-red-500' : a.priority === 'MEDIUM' ? 'bg-amber-50 dark:bg-amber-900/10 border-amber-500' : 'bg-blue-50 dark:bg-blue-900/10 border-blue-500'}`}>
              <div className="flex items-start gap-2">
                {a.priority === 'HIGH' ? <AlertTriangle size={15} className="text-red-500 mt-0.5 flex-shrink-0" /> : <Info size={15} className="text-blue-500 mt-0.5 flex-shrink-0" />}
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">{a.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{a.body}</p>
                  <p className="text-[10px] text-gray-400 mt-1">{new Date(a.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
