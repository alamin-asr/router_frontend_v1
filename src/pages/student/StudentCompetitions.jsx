import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { store } from '../../store/appStore';
import { Trophy, Calendar, Users, Tag, X, CheckCircle, Loader2, Clock, AlertCircle } from 'lucide-react';

const statusColors = {
  PENDING: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  CONFIRMED: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
  REJECTED: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
};
const statusIcons = { PENDING: Clock, CONFIRMED: CheckCircle, REJECTED: AlertCircle };

function RegModal({ comp, onClose, onSuccess }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ teamName:'', leaderName: user?.name||'', leaderEmail: user?.email||'', phone: user?.phone||'', category:'', teamMembers:[''] });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const addMember = () => setForm(p => ({ ...p, teamMembers: [...p.teamMembers, ''] }));
  const updateMember = (i, v) => setForm(p => { const m = [...p.teamMembers]; m[i] = v; return { ...p, teamMembers: m }; });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const regs = store.getCompRegs();
    const newReg = { id: store.nextId(regs), competitionId: comp.id, userId: user.id, userName: user.name, userEmail: user.email, userUniversity: user.university || user.department, ...form, status: 'PENDING', registeredAt: new Date().toISOString() };
    store.saveCompRegs([...regs, newReg]);
    setLoading(false); setDone(true);
    onSuccess?.();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md my-4">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
          <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">Team Registration</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        {done ? (
          <div className="p-8 text-center">
            <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-3"><CheckCircle size={28} className="text-emerald-600" /></div>
            <h4 className="font-heading text-lg font-bold text-gray-900 dark:text-white mb-1">Registration Submitted!</h4>
            <p className="text-sm text-gray-500 mb-5">Your registration is <strong>pending admin approval</strong>. You'll be notified once confirmed.</p>
            <button onClick={onClose} className="bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-600 transition-colors">Done</button>
          </div>
        ) : (
          <form onSubmit={submit} className="p-5 space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 text-sm font-medium text-blue-800 dark:text-blue-300">{comp.title}</div>
            {[{k:'teamName',l:'Team Name',req:true},{k:'leaderName',l:'Team Leader',req:true},{k:'leaderEmail',l:'Leader Email',t:'email',req:true},{k:'phone',l:'Phone'}].map(f => (
              <div key={f.k}>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{f.l}</label>
                <input type={f.t||'text'} required={f.req} value={form[f.k]} onChange={e=>set(f.k,e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Category</label>
              <select value={form.category} onChange={e=>set('category',e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
                <option value="">Select category</option>
                {comp.categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1"><label className="text-xs font-semibold text-gray-600 dark:text-gray-400">Team Members</label><button type="button" onClick={addMember} className="text-xs text-blue-600 hover:underline">+ Add</button></div>
              {form.teamMembers.map((m,i) => <input key={i} value={m} onChange={e=>updateMember(i,e.target.value)} placeholder={`Member ${i+1}`} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition mb-2" />)}
            </div>
            <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors">
              {loading && <Loader2 size={14} className="animate-spin" />}Register Team
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function StudentCompetitions() {
  const { user } = useAuth();
  const [tab, setTab] = useState('available');
  const [selected, setSelected] = useState(null);
  const [, forceUpdate] = useState(0);

  const competitions = store.getCompetitions().filter(c => c.isActive);
  const myRegs = store.getCompRegs().filter(r => r.userId === user?.id);
  const myCompIds = myRegs.map(r => r.competitionId);

  const results = store.getResults();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Competitions</h1>
      <div className="flex gap-2">
        {[['available','Available'],['registered','My Registrations']].map(([v,l]) => (
          <button key={v} onClick={() => setTab(v)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${tab===v ? 'bg-blue-700 text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-300'}`}>{l}</button>
        ))}
      </div>

      {tab === 'available' ? (
        <div className="grid sm:grid-cols-2 gap-5">
          {competitions.map(c => {
            const alreadyReg = myCompIds.includes(c.id);
            const myReg = myRegs.find(r => r.competitionId === c.id);
            return (
              <div key={c.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <Trophy size={24} className="text-amber-500" />
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${c.status === 'OPEN' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-gray-100 text-gray-500'}`}>{c.status}</span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">{c.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 line-clamp-2">{c.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1"><Calendar size={11} className="text-blue-500" />{c.dateLabel}</span>
                  <span className="flex items-center gap-1"><Users size={11} className="text-blue-500" />{c.teamSize}</span>
                  <span className="text-amber-600 dark:text-amber-400 font-semibold">{c.prize}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {c.categories.map(cat => <span key={cat} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full"><Tag size={8} className="inline mr-1" />{cat}</span>)}
                </div>
                <div className="text-xs text-red-500 font-medium">Deadline: {c.deadline}</div>
                {alreadyReg ? (
                  <div className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-semibold ${statusColors[myReg?.status]}`}>
                    {(() => { const Icon = statusIcons[myReg?.status]; return <Icon size={14} />; })()}{myReg?.status}
                  </div>
                ) : (
                  <button onClick={() => setSelected(c)} className="w-full bg-blue-700 hover:bg-blue-600 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors">Register Team</button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {myRegs.length === 0 ? (
            <div className="text-center py-12 text-gray-400"><Trophy size={40} className="mx-auto mb-3 opacity-30" />No registrations yet.</div>
          ) : myRegs.map(reg => {
            const comp = competitions.find(c => c.id === reg.competitionId);
            const result = results.find(r => r.competitionId === reg.competitionId && r.teamId === reg.id);
            return (
              <div key={reg.id} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">{comp?.title || 'Competition'}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Team: <strong>{reg.teamName}</strong> · {reg.category}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Registered: {new Date(reg.registeredAt).toLocaleDateString()}</p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 flex-shrink-0 ${statusColors[reg.status]}`}>
                    {(() => { const Icon = statusIcons[reg.status]; return <Icon size={11} />; })()}{reg.status}
                  </span>
                </div>
                {result && (
                  <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg flex items-center gap-2">
                    <Trophy size={14} className="text-amber-500" />
                    <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">{result.position} — {result.notes}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {selected && <RegModal comp={selected} onClose={() => setSelected(null)} onSuccess={() => { setSelected(null); forceUpdate(n => n + 1); }} />}
    </div>
  );
}
