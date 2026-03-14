import { useState } from 'react';
import { store } from '../../store/appStore';
import { Plus, Pencil, Trash2, X, Check, Bell, AlertTriangle, Info } from 'lucide-react';

const PRIORITIES = ['LOW','MEDIUM','HIGH'];
const AUDIENCES = ['ALL','MEMBER','STUDENT'];
const EMPTY = { title:'', body:'', priority:'MEDIUM', audience:'ALL', isActive:true };

const priorityColors = {
  HIGH: 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700',
  MEDIUM: 'bg-amber-50 dark:bg-amber-900/20 border-amber-300 dark:border-amber-700',
  LOW: 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 dark:border-blue-700',
};
const priorityIcons = { HIGH: AlertTriangle, MEDIUM: Bell, LOW: Info };
const priorityText = { HIGH:'text-red-600 dark:text-red-400', MEDIUM:'text-amber-600 dark:text-amber-400', LOW:'text-blue-600 dark:text-blue-400' };

function AnnouncementForm({ item, onSave, onCancel }) {
  const [form, setForm] = useState(item || EMPTY);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 space-y-4">
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Title</label>
        <input value={form.title} onChange={e => set('title', e.target.value)}
          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Body</label>
        <textarea value={form.body} onChange={e => set('body', e.target.value)} rows={3}
          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition resize-none" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Priority</label>
          <select value={form.priority} onChange={e => set('priority', e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
            {PRIORITIES.map(p => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Audience</label>
          <select value={form.audience} onChange={e => set('audience', e.target.value)}
            className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
            {AUDIENCES.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={() => onSave(form)} className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"><Check size={14} />Save</button>
        <button onClick={onCancel} className="flex items-center gap-1.5 text-gray-500 text-sm px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><X size={14} />Cancel</button>
      </div>
    </div>
  );
}

export default function AdminAnnouncements() {
  const [items, setItems] = useState(store.getAnnouncements());
  const [editing, setEditing] = useState(null);
  const [editData, setEditData] = useState(null);

  const save = (data) => {
    let updated;
    if (editing === 'new') updated = [...items, { ...data, id: store.nextId(items), createdAt: new Date().toISOString() }];
    else updated = items.map(a => a.id === editing ? { ...a, ...data } : a);
    store.saveAnnouncements(updated); setItems(updated); setEditing(null);
  };

  const remove = (id) => { const updated = items.filter(a => a.id !== id); store.saveAnnouncements(updated); setItems(updated); };
  const toggleActive = (id) => { const updated = items.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a); store.saveAnnouncements(updated); setItems(updated); };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Announcements</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Post updates visible to members and students.</p>
        </div>
        <button onClick={() => { setEditing('new'); setEditData(null); }}
          className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
          <Plus size={16} />New Announcement
        </button>
      </div>

      {editing === 'new' && <AnnouncementForm item={null} onSave={save} onCancel={() => setEditing(null)} />}

      <div className="space-y-3">
        {items.map(a => {
          const Icon = priorityIcons[a.priority] || Bell;
          return (
            <div key={a.id}>
              <div className={`rounded-xl border p-4 ${priorityColors[a.priority]} ${!a.isActive ? 'opacity-50' : ''}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <Icon size={16} className={`${priorityText[a.priority]} mt-0.5 flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-white/60 dark:bg-black/20 ${priorityText[a.priority]}`}>{a.priority}</span>
                        <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full">{a.audience}</span>
                        {!a.isActive && <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-500 px-2 py-0.5 rounded-full">Hidden</span>}
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{a.title}</h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5 line-clamp-2">{a.body}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button onClick={() => toggleActive(a.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${a.isActive ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-200' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600'}`}>
                      {a.isActive ? 'Live' : 'Hidden'}
                    </button>
                    <button onClick={() => { setEditing(a.id); setEditData(a); }} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"><Pencil size={14} /></button>
                    <button onClick={() => remove(a.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={14} /></button>
                  </div>
                </div>
              </div>
              {editing === a.id && <div className="mt-2"><AnnouncementForm item={editData} onSave={save} onCancel={() => setEditing(null)} /></div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
