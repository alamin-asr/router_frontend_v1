import { useState } from 'react';
import { store } from '../../store/appStore';
import { Plus, Trash2, ToggleLeft, ToggleRight, GripVertical, Pencil, X, Check } from 'lucide-react';

const GRADIENTS = ['from-blue-900 via-blue-800 to-indigo-900','from-violet-900 via-purple-800 to-blue-900','from-emerald-900 via-teal-800 to-cyan-900','from-rose-900 via-red-800 to-orange-900','from-amber-900 via-yellow-800 to-orange-900','from-cyan-900 via-sky-800 to-blue-900','from-slate-900 via-gray-800 to-zinc-900'];
const ICONS_LIST = ['🤖','🏆','💡','📡','🚁','⚡','🎉','🧠','🔬','🔧','🎓','📶'];

const EMPTY_SLIDE = { title:'', subtitle:'', tag:'', gradient:'from-blue-900 via-blue-800 to-indigo-900', icon:'🏆', year: new Date().getFullYear().toString(), active:true };

function SlideForm({ slide, onSave, onCancel }) {
  const [form, setForm] = useState(slide || EMPTY_SLIDE);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        {[{k:'title',l:'Title'},{k:'subtitle',l:'Subtitle'},{k:'tag',l:'Tag (e.g. 🏆 National Champions)'},{k:'year',l:'Year'}].map(f => (
          <div key={f.k}>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{f.l}</label>
            <input value={form[f.k]} onChange={e=>set(f.k,e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
          </div>
        ))}
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Icon</label>
        <div className="flex flex-wrap gap-2">
          {ICONS_LIST.map(ic => <button key={ic} type="button" onClick={() => set('icon', ic)} className={`text-2xl p-1.5 rounded-lg transition-all ${form.icon===ic ? 'bg-blue-100 dark:bg-blue-900/40 ring-2 ring-blue-500' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>{ic}</button>)}
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Gradient</label>
        <div className="flex flex-wrap gap-2">
          {GRADIENTS.map(g => <button key={g} type="button" onClick={() => set('gradient', g)} className={`w-10 h-8 rounded-lg bg-gradient-to-br ${g} transition-all ${form.gradient===g ? 'ring-2 ring-blue-500 scale-110' : 'hover:scale-105'}`} />)}
        </div>
      </div>
      {/* Preview */}
      <div className={`h-20 rounded-xl bg-gradient-to-br ${form.gradient} flex items-center gap-4 px-5 relative overflow-hidden`}>
        <span className="text-3xl">{form.icon}</span>
        <div>
          <div className="text-white font-bold text-sm">{form.title || 'Title'}</div>
          <div className="text-white/70 text-xs">{form.subtitle || 'Subtitle'}</div>
        </div>
        {form.tag && <span className="absolute top-2 right-2 text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">{form.tag}</span>}
      </div>
      <div className="flex gap-2 pt-1">
        <button onClick={() => onSave(form)} className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"><Check size={14} />Save Slide</button>
        <button onClick={onCancel} className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-sm px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><X size={14} />Cancel</button>
      </div>
    </div>
  );
}

export default function AdminSlides() {
  const [slides, setSlides] = useState(store.getSlides());
  const [editing, setEditing] = useState(null); // null | 'new' | slide.id
  const [editData, setEditData] = useState(null);

  const save = (data) => {
    let updated;
    if (editing === 'new') {
      const newSlide = { ...data, id: store.nextId(slides), order: slides.length + 1 };
      updated = [...slides, newSlide];
    } else {
      updated = slides.map(s => s.id === editing ? { ...s, ...data } : s);
    }
    store.saveSlides(updated); setSlides(updated); setEditing(null); setEditData(null);
  };

  const remove = (id) => { const updated = slides.filter(s => s.id !== id); store.saveSlides(updated); setSlides(updated); };
  const toggle = (id) => { const updated = slides.map(s => s.id === id ? { ...s, active: !s.active } : s); store.saveSlides(updated); setSlides(updated); };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Hero Slides</h1><p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage the sliding banner on the homepage.</p></div>
        <button onClick={() => { setEditing('new'); setEditData(EMPTY_SLIDE); }} className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus size={16} />Add Slide</button>
      </div>

      {editing === 'new' && <SlideForm slide={editData} onSave={save} onCancel={() => setEditing(null)} />}

      <div className="space-y-3">
        {slides.map(s => (
          <div key={s.id}>
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="flex items-stretch">
                {/* Preview strip */}
                <div className={`w-24 sm:w-32 bg-gradient-to-br ${s.gradient} flex items-center justify-center text-4xl flex-shrink-0 ${!s.active ? 'opacity-40 grayscale' : ''}`}>{s.icon}</div>
                <div className="flex-1 p-4 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className={!s.active ? 'opacity-50' : ''}>
                      <h3 className="font-semibold text-gray-900 dark:text-white leading-tight">{s.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 truncate">{s.subtitle}</p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                        {s.tag && <span>{s.tag}</span>}
                        <span>{s.year}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button onClick={() => toggle(s.id)} title={s.active ? 'Deactivate' : 'Activate'} className={`p-1.5 rounded-lg transition-colors ${s.active ? 'text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20' : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                        {s.active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                      </button>
                      <button onClick={() => { setEditing(s.id); setEditData(s); }} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"><Pencil size={15} /></button>
                      <button onClick={() => remove(s.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={15} /></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {editing === s.id && <div className="mt-2"><SlideForm slide={editData} onSave={save} onCancel={() => setEditing(null)} /></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
