import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Search, Shield, User } from 'lucide-react';

export default function AdminMembers() {
  const { users } = useAuth();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  const filtered = (users || []).filter(u => {
    const matchQ = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = !roleFilter || u.role === roleFilter;
    return matchQ && matchRole;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Members</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{filtered.length} of {users?.length || 0} members shown</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/50 transition" />
        </div>
        <div className="flex gap-2">
          {[{ val:'', label:'All' }, { val:'ADMIN', label:'Admin' }, { val:'MEMBER', label:'Member' }].map(r => (
            <button key={r.val} onClick={() => setRoleFilter(r.val)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${roleFilter === r.val ? 'bg-blue-700 text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-300'}`}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
              <tr>{['Member', 'Department', 'Batch', 'Joined', 'Role'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {filtered.map(u => (
                <tr key={u.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center text-white text-xs font-bold">{u.name?.charAt(0)}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</div>
                        <div className="text-xs text-gray-400">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{u.department || '—'}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{u.batch || '—'}</td>
                  <td className="px-4 py-3 text-xs text-gray-400">{u.joinDate || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`badge text-xs ${u.role === 'ADMIN' ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400'}`}>
                      {u.role === 'ADMIN' ? <><Shield size={9} className="inline mr-1" />Admin</> : <><User size={9} className="inline mr-1" />Member</>}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-gray-400 text-sm">No members found.</div>}
      </div>
    </div>
  );
}
