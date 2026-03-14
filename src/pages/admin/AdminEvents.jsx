import { useState } from 'react';
import { store } from '../../store/appStore';
import { Plus, Pencil, Trash2, X, Check, Calendar, MapPin } from 'lucide-react';

const CATEGORIES = ['COMPETITION','WORKSHOP','SEMINAR','FEST','OTHER'];
const COLORS = ['from-blue-600 to-blue-800','from-emerald-600 to-teal-800','from-violet-600 to-purple-800','from-amber-600 to-orange-800','from-rose-600 to-pink-800','from-cyan-600 to-blue-800'];
const ICONS_LIST = ['🤖','🏆','💡','📡','🚁','⚡','🎉','🧠','🔬','🔧','🎓','📶'];
const EMPTY = { title:'', dateLabel:'', eventDate:'', location:'', description:'', category:'COMPETITION', isUpcoming:true, color:'from-blue-600 to-blue-800', icon:'🏆', result:'' };

function EventForm({ item, onSave, onCancel }) {
  const [form, setForm] = useState(item || EMPTY);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        {[{k:'title',l:'Title',col:2},{k:'dateLabel',l:'Date Label'},{k:'eventDate',l:'Event Date',t:'date'},{k:'location',l:'Location',col:2}].map(f => (
          <div key={f.k} className={f.col===2?'col-span-2':''}>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{f.l}</label>
            <input type={f.t||'text'} value={form[f.k]||''} onChange={e=>set(f.k,e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
          </div>
        ))}
        <div>
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Category</label>
          <select value={form.category} onChange={e=>set('category',e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Status</label>
          <select value={form.isUpcoming ? 'upcoming' : 'past'} onChange={e => set('isUpcoming', e.target.value === 'upcoming')} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
            <option value="upcoming">Upcoming</option>
            <option value="past">Past</option>
          </select>
        </div>
        {!form.isUpcoming && (
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Result (optional)</label>
            <input value={form.result||''} onChange={e=>set('result',e.target.value)} placeholder="e.g. 🥇 1st Place" className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
          </div>
        )}
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Description</label>
          <textarea value={form.description||''} onChange={e=>set('description',e.target.value)} rows={2} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition resize-none" />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">Icon</label>
        <div className="flex flex-wrap gap-2">{ICONS_LIST.map(ic => <button key={ic} type="button" onClick={() => set('icon', ic)} className={`text-2xl p-1.5 rounded-lg transition-all ${form.icon===ic ? 'bg-blue-100 dark:bg-blue-900/40 ring-2 ring-blue-500' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>{ic}</button>)}</div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">Color</label>
        <div className="flex flex-wrap gap-2">{COLORS.map(c => <button key={c} type="button" onClick={() => set('color', c)} className={`w-10 h-7 rounded-lg bg-gradient-to-br ${c} transition-all ${form.color===c ? 'ring-2 ring-blue-500 scale-110' : 'hover:scale-105'}`} />)}</div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"><Check size={14}/>Save</button>
        <button onClick={onCancel} className="flex items-center gap-1.5 text-gray-500 text-sm px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><X size={14}/>Cancel</button>
      </div>
    </div>
  );
}

export default function AdminEvents() {
  const [events, setEvents] = useState(store.getEvents());
  const [editing, setEditing] = useState(null);
  const [editData, setEditData] = useState(null);
  const [tab, setTab] = useState('upcoming');

  const save = (data) => {
    let updated;
    if (editing === 'new') updated = [...events, { ...data, id: store.nextId(events) }];
    else updated = events.map(e => e.id === editing ? { ...e, ...data } : e);
    store.saveEvents(updated); setEvents(updated); setEditing(null);
  };

  const remove = (id) => { const updated = events.filter(e => e.id !== id); store.saveEvents(updated); setEvents(updated); };

  const filtered = events.filter(e => tab === 'upcoming' ? e.isUpcoming : !e.isUpcoming);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Events</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage upcoming and past club events.</p>
        </div>
        <button onClick={() => { setEditing('new'); setEditData(null); }} className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus size={16}/>Add Event</button>
      </div>

      <div className="flex gap-2">
        {[['upcoming','Upcoming'],['past','Past']].map(([v,l]) => (
          <button key={v} onClick={() => setTab(v)} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${tab===v ? 'bg-blue-700 text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-300'}`}>{l} <span className="ml-1 opacity-60">({events.filter(e => v==='upcoming' ? e.isUpcoming : !e.isUpcoming).length})</span></button>
        ))}
      </div>

      {editing === 'new' && <EventForm item={null} onSave={save} onCancel={() => setEditing(null)} />}

      <div className="space-y-3">
        {filtered.map(e => (
          <div key={e.id}>
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden flex">
              <div className={`w-16 sm:w-20 bg-gradient-to-br ${e.color} flex items-center justify-center text-3xl flex-shrink-0`}>{e.icon}</div>
              <div className="flex-1 p-4 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">{e.category}</span>
                      {e.result && <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">{e.result}</span>}
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">{e.title}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Calendar size={10} className="text-blue-500"/>{e.dateLabel}</span>
                      {e.location && <span className="flex items-center gap-1"><MapPin size={10} className="text-blue-500"/>{e.location}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button onClick={() => { setEditing(e.id); setEditData(e); }} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"><Pencil size={14}/></button>
                    <button onClick={() => remove(e.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={14}/></button>
                  </div>
                </div>
              </div>
            </div>
            {editing === e.id && <div className="mt-2"><EventForm item={editData} onSave={save} onCancel={() => setEditing(null)} /></div>}
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center py-10 text-gray-400 text-sm">No {tab} events. Add one above.</div>}
      </div>
    </div>
  );
}
