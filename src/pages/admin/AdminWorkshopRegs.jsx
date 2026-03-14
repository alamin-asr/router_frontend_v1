import { useState } from 'react';
import { store } from '../../store/appStore';
import { Search, Users, CheckCircle, X, Download } from 'lucide-react';

export default function AdminWorkshopRegs() {
  const workshops = store.getWorkshops();
  const [selected, setSelected] = useState(workshops[0]?.id || null);
  const [search, setSearch] = useState('');

  const workshop = workshops.find(w => w.id === selected);
  const allRegs = store.getWorkshopRegs();
  const regs = allRegs.filter(r => r.workshopId === selected && (!search || r.userName?.toLowerCase().includes(search.toLowerCase()) || r.userEmail?.toLowerCase().includes(search.toLowerCase())));

  const exportCSV = () => {
    const rows = [['Name','Email','Department','Level','Status','Registered At'], ...regs.map(r => [r.userName, r.userEmail, r.userDept||'', r.experienceLevel||'', r.status, new Date(r.registeredAt).toLocaleDateString()])];
    const csv = rows.map(r => r.join(',')).join('\n');
    const a = document.createElement('a'); a.href = 'data:text/csv,' + encodeURIComponent(csv); a.download = `workshop-${selected}-regs.csv`; a.click();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Workshop Registrations</h1><p className="text-gray-500 dark:text-gray-400 text-sm mt-1">View who registered for each workshop.</p></div>
        {regs.length > 0 && <button onClick={exportCSV} className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 text-sm font-medium px-4 py-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"><Download size={15} />Export CSV</button>}
      </div>

      {/* Workshop tabs */}
      <div className="flex flex-wrap gap-2">
        {workshops.map(w => {
          const count = allRegs.filter(r => r.workshopId === w.id).length;
          return (
            <button key={w.id} onClick={() => setSelected(w.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${selected === w.id ? 'bg-blue-700 text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-300'}`}>
              {w.title.length > 28 ? w.title.slice(0,28)+'...' : w.title}
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${selected===w.id ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {workshop && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
          {/* Workshop header */}
          <div className="px-5 py-4 bg-blue-50 dark:bg-blue-900/20 border-b border-blue-100 dark:border-blue-800">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">{workshop.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{workshop.instructor} · {workshop.dateLabel}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <div className="font-heading text-2xl font-bold text-blue-700 dark:text-blue-400">{regs.length}</div>
                  <div className="text-xs text-gray-400">Registered</div>
                </div>
                <div className="text-center">
                  <div className="font-heading text-2xl font-bold text-gray-400">{workshop.totalSeats}</div>
                  <div className="text-xs text-gray-400">Total Seats</div>
                </div>
              </div>
            </div>
            {/* Seat fill bar */}
            <div className="mt-3">
              <div className="h-2 bg-white/50 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${regs.length/workshop.totalSeats > 0.9 ? 'bg-red-500' : regs.length/workshop.totalSeats > 0.7 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                  style={{ width: `${Math.min(regs.length/workshop.totalSeats * 100, 100)}%` }} />
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="p-4 border-b border-gray-100 dark:border-gray-800">
            <div className="relative max-w-sm">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search registrants..." className="w-full pl-8 pr-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
            </div>
          </div>

          {/* Table */}
          {regs.length === 0 ? (
            <div className="text-center py-12 text-gray-400"><Users size={36} className="mx-auto mb-2 opacity-30" />No registrations yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800"><tr>{['#','Name','Email','Department','Level','Status','Date'].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {regs.map((r, i) => (
                    <tr key={r.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-4 py-3 text-sm text-gray-400">{i + 1}</td>
                      <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="w-7 h-7 bg-blue-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{r.userName?.charAt(0)}</div><span className="text-sm font-medium text-gray-900 dark:text-white">{r.userName}</span></div></td>
                      <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{r.userEmail}</td>
                      <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{r.userDept || '—'}</td>
                      <td className="px-4 py-3"><span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-full font-medium">{r.experienceLevel || '—'}</span></td>
                      <td className="px-4 py-3"><span className="flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 rounded-full font-medium w-fit"><CheckCircle size={10} />{r.status}</span></td>
                      <td className="px-4 py-3 text-xs text-gray-400">{new Date(r.registeredAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
