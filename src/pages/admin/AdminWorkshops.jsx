import { useState } from 'react';
import { store } from '../../store/appStore';
import { Plus, Pencil, Trash2, X, Check, BookOpen, Users } from 'lucide-react';

const LEVELS = ['BEGINNER','INTERMEDIATE','ADVANCED'];
const EMPTY = { title:'', instructor:'', instructorRole:'', dateLabel:'', startDate:'', duration:'3 Days', level:'BEGINNER', description:'', totalSeats:25, isActive:true };

function WorkshopForm({ item, onSave, onCancel }) {
  const [form, setForm] = useState(item || EMPTY);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        {[{k:'title',l:'Title',col:2},{k:'instructor',l:'Instructor'},{k:'instructorRole',l:'Instructor Role'},{k:'dateLabel',l:'Date Label'},{k:'startDate',l:'Start Date',t:'date'},{k:'duration',l:'Duration'},{k:'totalSeats',l:'Total Seats',t:'number'}].map(f => (
          <div key={f.k} className={f.col===2?'col-span-2':''}>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{f.l}</label>
            <input type={f.t||'text'} value={form[f.k]||''} onChange={e=>set(f.k,e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
          </div>
        ))}
        <div>
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Level</label>
          <select value={form.level} onChange={e=>set('level',e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
            {LEVELS.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Description</label>
          <textarea value={form.description||''} onChange={e=>set('description',e.target.value)} rows={2} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition resize-none" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
          <input type="checkbox" checked={form.isActive} onChange={e=>set('isActive',e.target.checked)} className="rounded" />
          Active (visible on website)
        </label>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"><Check size={14}/>Save</button>
        <button onClick={onCancel} className="flex items-center gap-1.5 text-gray-500 text-sm px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><X size={14}/>Cancel</button>
      </div>
    </div>
  );
}

const levelColors = { BEGINNER:'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400', INTERMEDIATE:'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400', ADVANCED:'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400' };

export default function AdminWorkshops() {
  const [workshops, setWorkshops] = useState(store.getWorkshops());
  const [editing, setEditing] = useState(null);
  const [editData, setEditData] = useState(null);

  const save = (data) => {
    let updated;
    if (editing === 'new') updated = [...workshops, { ...data, id: store.nextId(workshops) }];
    else updated = workshops.map(w => w.id === editing ? { ...w, ...data } : w);
    store.saveWorkshops(updated); setWorkshops(updated); setEditing(null);
  };

  const remove = (id) => { const updated = workshops.filter(w => w.id !== id); store.saveWorkshops(updated); setWorkshops(updated); };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Workshops</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage club workshops and training sessions.</p>
        </div>
        <button onClick={() => { setEditing('new'); setEditData(null); }} className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus size={16}/>Add Workshop</button>
      </div>

      {editing === 'new' && <WorkshopForm item={null} onSave={save} onCancel={() => setEditing(null)} />}

      <div className="space-y-3">
        {workshops.map(w => {
          const regCount = store.getWorkshopRegs().filter(r => r.workshopId === w.id).length;
          const pct = Math.round((regCount / w.totalSeats) * 100);
          return (
            <div key={w.id}>
              <div className={`bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5 ${!w.isActive ? 'opacity-60' : ''}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${levelColors[w.level]}`}>{w.level}</span>
                      {!w.isActive && <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-500 px-2.5 py-0.5 rounded-full">Hidden</span>}
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{w.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{w.instructor} · {w.dateLabel} · {w.duration}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex-1 max-w-xs">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>{regCount}/{w.totalSeats} registered</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${pct>=90?'bg-red-500':pct>=70?'bg-amber-500':'bg-emerald-500'}`} style={{width:`${pct}%`}} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button onClick={() => { setEditing(w.id); setEditData(w); }} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"><Pencil size={14}/></button>
                    <button onClick={() => remove(w.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={14}/></button>
                  </div>
                </div>
              </div>
              {editing === w.id && <div className="mt-2"><WorkshopForm item={editData} onSave={save} onCancel={() => setEditing(null)} /></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
