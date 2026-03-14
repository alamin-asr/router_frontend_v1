import { useState } from 'react';
import { store } from '../../store/appStore';
import { useAuth } from '../../context/AuthContext';
import { Search, Shield, Users, GraduationCap, ToggleLeft, ToggleRight, Plus, X, Check } from 'lucide-react';

const roleIcon = { ADMIN: Shield, MEMBER: Users, STUDENT: GraduationCap };
const roleColors = { ADMIN:'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400', MEMBER:'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400', STUDENT:'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' };

function CreateMemberModal({ onClose, onCreate }) {
  const [form, setForm] = useState({ name:'', email:'', password:'temp123', role:'MEMBER', department:'ECE', batch:'', phone:'' });
  const set = (k,v) => setForm(p => ({ ...p, [k]: v }));
  const submit = (e) => { e.preventDefault(); onCreate(form); };
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">Create Account</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Role</label>
            <select value={form.role} onChange={e=>set('role',e.target.value)} className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
              <option value="MEMBER">Club Member</option>
              <option value="STUDENT">Student</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          {[{k:'name',l:'Full Name'},{k:'email',l:'Email',t:'email'},{k:'password',l:'Password',t:'password'},{k:'department',l:'Department'},{k:'batch',l:'Batch/Year'},{k:'phone',l:'Phone'}].map(f => (
            <div key={f.k}>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{f.l}</label>
              <input type={f.t||'text'} required={f.k !== 'phone' && f.k !== 'batch'} value={form[f.k]} onChange={e=>set(f.k,e.target.value)} className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
            </div>
          ))}
          <div className="flex gap-2 pt-1">
            <button type="submit" className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Check size={14} />Create Account</button>
            <button type="button" onClick={onClose} className="text-gray-500 text-sm px-4 py-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState(store.getUsers());
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const filtered = users.filter(u => {
    const q = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const r = !roleFilter || u.role === roleFilter;
    return q && r;
  });

  const toggle = (id) => {
    if (id === currentUser.id) return;
    const updated = users.map(u => u.id === id ? { ...u, isActive: !u.isActive } : u);
    store.saveUsers(updated); setUsers(updated);
  };

  const create = (data) => {
    const updated = [...users, { ...data, id: store.nextId(users), emailVerified: true, isActive: true, joinDate: new Date().toISOString().slice(0,10), avatarUrl: null, registeredWorkshops:[], registeredCompetitions:[] }];
    store.saveUsers(updated); setUsers(updated); setShowCreate(false);
  };

  const counts = { total: users.length, ADMIN: users.filter(u=>u.role==='ADMIN').length, MEMBER: users.filter(u=>u.role==='MEMBER').length, STUDENT: users.filter(u=>u.role==='STUDENT').length };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div><h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">User Management</h1><p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{counts.total} total users</p></div>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus size={16} />Create Account</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        {[['Total',counts.total,'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'],['Admins',counts.ADMIN,'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'],['Members',counts.MEMBER,'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'],['Students',counts.STUDENT,'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400']].map(([l,v,cls]) => (
          <div key={l} className={`${cls} rounded-xl p-4 text-center`}><div className="font-heading text-2xl font-bold">{v}</div><div className="text-xs font-medium mt-0.5">{l}</div></div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search users..." className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
        </div>
        <div className="flex gap-2">
          {[{v:'',l:'All'},{v:'ADMIN',l:'Admin'},{v:'MEMBER',l:'Member'},{v:'STUDENT',l:'Student'}].map(r => (
            <button key={r.v} onClick={() => setRoleFilter(r.v)} className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${roleFilter===r.v ? 'bg-blue-700 text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-300'}`}>{r.l}</button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700"><tr>{['User','Role','Department','Joined','Status','Actions'].map(h => <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {filtered.map(u => {
                const Icon = roleIcon[u.role] || Users;
                return (
                  <tr key={u.id} className={`hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors ${!u.isActive ? 'opacity-50' : ''}`}>
                    <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0 overflow-hidden">{u.avatarUrl ? <img src={u.avatarUrl} className="w-full h-full object-cover" /> : u.name?.charAt(0)}</div><div><div className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</div><div className="text-xs text-gray-400">{u.email}</div></div></div></td>
                    <td className="px-4 py-3"><span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 w-fit ${roleColors[u.role]}`}><Icon size={10} />{u.role}</span></td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{u.department || '—'}</td>
                    <td className="px-4 py-3 text-xs text-gray-400">{u.joinDate || '—'}</td>
                    <td className="px-4 py-3"><span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${u.isActive ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                    <td className="px-4 py-3">
                      {u.id !== currentUser.id && (
                        <button onClick={() => toggle(u.id)} className={`p-1.5 rounded-lg transition-colors ${u.isActive ? 'text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20' : 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'}`}>
                          {u.isActive ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-gray-400 text-sm">No users found.</div>}
      </div>

      {showCreate && <CreateMemberModal onClose={() => setShowCreate(false)} onCreate={create} />}
    </div>
  );
}
