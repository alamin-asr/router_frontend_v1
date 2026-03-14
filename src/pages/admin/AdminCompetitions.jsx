import { useState } from 'react';
import { store } from '../../store/appStore';
import { Plus, Pencil, Trash2, X, Check, Trophy, Users, CheckCircle, XCircle, Clock, Eye } from 'lucide-react';

const EMPTY = { title:'', description:'', dateLabel:'', compDate:'', teamSize:'2-4 members', maxParticipants:80, prize:'', deadline:'', deadlineDate:'', categories:'', rules:'', isActive:true, status:'OPEN' };

function CompForm({ comp, onSave, onCancel }) {
  const [form, setForm] = useState(comp ? { ...comp, categories: Array.isArray(comp.categories) ? comp.categories.join(', ') : comp.categories } : EMPTY);
  const set = (k,v) => setForm(p => ({ ...p, [k]: v }));
  const save = () => onSave({ ...form, categories: form.categories.split(',').map(c => c.trim()).filter(Boolean) });
  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        {[{k:'title',l:'Title',col:2},{k:'dateLabel',l:'Date Label'},{k:'compDate',l:'Competition Date',t:'date'},{k:'deadline',l:'Deadline Label'},{k:'deadlineDate',l:'Deadline Date',t:'date'},{k:'teamSize',l:'Team Size'},{k:'maxParticipants',l:'Max Participants',t:'number'},{k:'prize',l:'Prize'}].map(f => (
          <div key={f.k} className={f.col===2?'col-span-2':''}>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{f.l}</label>
            <input type={f.t||'text'} value={form[f.k]||''} onChange={e=>set(f.k,e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
          </div>
        ))}
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Categories (comma separated)</label>
          <input value={form.categories||''} onChange={e=>set('categories',e.target.value)} placeholder="Line Follower, Maze Solver, Battle Bot" className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Description</label>
          <textarea value={form.description||''} onChange={e=>set('description',e.target.value)} rows={3} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition resize-none" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Rules</label>
          <textarea value={form.rules||''} onChange={e=>set('rules',e.target.value)} rows={2} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition resize-none" />
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={save} className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"><Check size={14} />Save</button>
        <button onClick={onCancel} className="flex items-center gap-1.5 text-gray-500 text-sm px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><X size={14} />Cancel</button>
      </div>
    </div>
  );
}

function RegistrationsList({ compId, onClose }) {
  const comp = store.getCompetitions().find(c => c.id === compId);
  const regs = store.getCompRegs().filter(r => r.competitionId === compId);
  const [, forceUpdate] = useState(0);

  const updateStatus = (regId, status) => {
    const updated = store.getCompRegs().map(r => r.id === regId ? { ...r, status } : r);
    store.saveCompRegs(updated); forceUpdate(n => n+1);
  };

  const publishResult = (regId, position) => {
    const reg = store.getCompRegs().find(r => r.id === regId);
    const results = store.getResults();
    const existing = results.find(r => r.competitionId === compId && r.teamId === regId);
    const notes = position === '1st' ? '🥇 First Place' : position === '2nd' ? '🥈 Second Place' : '🥉 Third Place';
    const updated = existing ? results.map(r => r.teamId === regId ? { ...r, position, notes } : r) : [...results, { id: store.nextId(results), competitionId: compId, teamId: regId, teamName: reg?.teamName, position, notes, publishedAt: new Date().toISOString() }];
    store.saveResults(updated); forceUpdate(n => n+1);
  };

  const confirmedRegs = store.getCompRegs().filter(r => r.competitionId === compId);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-3xl my-4">
        <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
          <div><h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">{comp?.title}</h3><p className="text-sm text-gray-400">{confirmedRegs.length} registrations</p></div>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-5 space-y-3">
          {regs.length === 0 ? <div className="text-center py-8 text-gray-400 text-sm">No registrations yet.</div> : regs.map(r => {
            const result = store.getResults().find(res => res.competitionId === compId && res.teamId === r.id);
            return (
              <div key={r.id} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{r.teamName} <span className="text-xs text-gray-400 font-normal">— {r.category}</span></div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{r.leaderName} · {r.leaderEmail} · {r.userUniversity}</div>
                    {r.teamMembers?.length > 0 && r.teamMembers[0] && <div className="text-xs text-gray-400 mt-0.5">Members: {r.teamMembers.join(', ')}</div>}
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {r.status === 'PENDING' && <>
                      <button onClick={() => updateStatus(r.id,'CONFIRMED')} className="flex items-center gap-1 text-xs bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-2.5 py-1.5 rounded-lg hover:bg-emerald-200 transition-colors font-semibold"><CheckCircle size={12} />Approve</button>
                      <button onClick={() => updateStatus(r.id,'REJECTED')} className="flex items-center gap-1 text-xs bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400 px-2.5 py-1.5 rounded-lg hover:bg-red-200 transition-colors font-semibold"><XCircle size={12} />Reject</button>
                    </>}
                    {r.status === 'CONFIRMED' && <>
                      <span className="text-xs bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-2.5 py-1.5 rounded-lg font-semibold flex items-center gap-1"><CheckCircle size={11} />Confirmed</span>
                      {!result && <>
                        {['1st','2nd','3rd'].map(pos => <button key={pos} onClick={() => publishResult(r.id, pos)} className="text-xs bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 px-2 py-1.5 rounded-lg hover:bg-amber-200 transition-colors font-semibold">{pos}</button>)}
                      </>}
                      {result && <span className="text-xs bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400 px-2.5 py-1.5 rounded-lg font-semibold">{result.notes}</span>}
                    </>}
                    {r.status === 'REJECTED' && <span className="text-xs bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-400 px-2.5 py-1.5 rounded-lg font-semibold flex items-center gap-1"><XCircle size={11} />Rejected</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function AdminCompetitions() {
  const [competitions, setCompetitions] = useState(store.getCompetitions());
  const [editing, setEditing] = useState(null);
  const [editData, setEditData] = useState(null);
  const [viewRegs, setViewRegs] = useState(null);

  const save = (data) => {
    let updated;
    if (editing === 'new') updated = [...competitions, { ...data, id: store.nextId(competitions), createdAt: new Date().toISOString() }];
    else updated = competitions.map(c => c.id === editing ? { ...c, ...data } : c);
    store.saveCompetitions(updated); setCompetitions(updated); setEditing(null);
  };

  const remove = (id) => { const updated = competitions.filter(c => c.id !== id); store.saveCompetitions(updated); setCompetitions(updated); };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Competitions</h1><p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Create, edit, and manage competitions.</p></div>
        <button onClick={() => { setEditing('new'); setEditData(null); }} className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus size={16} />New Competition</button>
      </div>

      {editing === 'new' && <CompForm comp={null} onSave={save} onCancel={() => setEditing(null)} />}

      <div className="space-y-4">
        {competitions.map(c => {
          const regCount = store.getCompRegs().filter(r => r.competitionId === c.id).length;
          const pendingCount = store.getCompRegs().filter(r => r.competitionId === c.id && r.status === 'PENDING').length;
          return (
            <div key={c.id}>
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">{c.title}</h3>
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${c.status === 'OPEN' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' : 'bg-gray-100 text-gray-500'}`}>{c.status}</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{c.description}</p>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>{c.dateLabel}</span><span>·</span><span>Deadline: {c.deadline}</span><span>·</span><span className="text-amber-600 dark:text-amber-400 font-semibold">{c.prize}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => setViewRegs(c.id)} className="flex items-center gap-1.5 text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors font-semibold">
                      <Users size={13} />{regCount} Regs {pendingCount > 0 && <span className="bg-red-500 text-white text-[10px] rounded-full px-1 ml-0.5">{pendingCount}</span>}
                    </button>
                    <button onClick={() => { setEditing(c.id); setEditData(c); }} className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"><Pencil size={15} /></button>
                    <button onClick={() => remove(c.id)} className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={15} /></button>
                  </div>
                </div>
              </div>
              {editing === c.id && <div className="mt-2"><CompForm comp={editData} onSave={save} onCancel={() => setEditing(null)} /></div>}
            </div>
          );
        })}
      </div>
      {viewRegs && <RegistrationsList compId={viewRegs} onClose={() => setViewRegs(null)} />}
    </div>
  );
}
