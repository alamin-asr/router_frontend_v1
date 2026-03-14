import { useState } from 'react';
import { store } from '../../store/appStore';
import { Plus, Pencil, Trash2, X, Check, Code2, Star } from 'lucide-react';

const CATEGORIES = ['Robotics','IoT','AI / ML','Telecom','Embedded + AI','Software','Other'];
const EMPTY = { title:'', team:'', category:'Robotics', year: new Date().getFullYear().toString(), description:'', techStack:'', achievement:'', githubUrl:'', isFeatured:false };

function ProjectForm({ item, onSave, onCancel }) {
  const [form, setForm] = useState(item ? { ...item, techStack: Array.isArray(item.techStack) ? item.techStack.join(', ') : item.techStack || '' } : EMPTY);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const save = () => onSave({ ...form, techStack: form.techStack.split(',').map(t => t.trim()).filter(Boolean) });
  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-5 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        {[{k:'title',l:'Title',col:2},{k:'team',l:'Team Name'},{k:'year',l:'Year'},{k:'achievement',l:'Achievement / Award',col:2},{k:'githubUrl',l:'GitHub URL',col:2}].map(f => (
          <div key={f.k} className={f.col===2?'col-span-2':''}>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{f.l}</label>
            <input value={form[f.k]||''} onChange={e=>set(f.k,e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
          </div>
        ))}
        <div>
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Category</label>
          <select value={form.category} onChange={e=>set('category',e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Tech Stack (comma separated)</label>
          <input value={form.techStack||''} onChange={e=>set('techStack',e.target.value)} placeholder="Python, TensorFlow, FastAPI" className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
        </div>
        <div className="col-span-2">
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">Description</label>
          <textarea value={form.description||''} onChange={e=>set('description',e.target.value)} rows={2} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition resize-none" />
        </div>
      </div>
      <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
        <input type="checkbox" checked={form.isFeatured||false} onChange={e=>set('isFeatured',e.target.checked)} className="rounded" />Featured project
      </label>
      <div className="flex gap-2">
        <button onClick={save} className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"><Check size={14}/>Save</button>
        <button onClick={onCancel} className="flex items-center gap-1.5 text-gray-500 text-sm px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"><X size={14}/>Cancel</button>
      </div>
    </div>
  );
}

const catColors = { Robotics:'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400', IoT:'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400', 'AI / ML':'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400', Telecom:'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400' };

export default function AdminProjects() {
  const [projects, setProjects] = useState(() => {
    const stored = store.getWorkshops(); // fallback — load from store if stored, else use defaults
    try {
      const p = localStorage.getItem('router_projects');
      if (p) return JSON.parse(p);
    } catch {}
    return [
      { id:1, title:'Autonomous Line Following Robot', team:'Team RoboTrace', category:'Robotics', year:'2024', description:'PID-controlled line follower using IR sensors.', techStack:['STM32','PID','C++'], achievement:'1st Place – KUET Robocon 2024', isFeatured:true },
      { id:2, title:'Smart Campus Energy Monitor', team:'Team GreenGrid', category:'IoT', year:'2024', description:'Real-time energy monitoring with ESP32.', techStack:['ESP32','MQTT','InfluxDB'], achievement:'Best IoT – Annual Fest 2024', isFeatured:true },
      { id:3, title:'AI Traffic Flow Predictor', team:'Team NeuralNet', category:'AI / ML', year:'2025', description:'LSTM-based traffic prediction API.', techStack:['Python','TensorFlow','FastAPI'], achievement:'2nd Place – KUET Hackathon 2025', isFeatured:true },
    ];
  });

  const persist = (updated) => { localStorage.setItem('router_projects', JSON.stringify(updated)); setProjects(updated); };

  const [editing, setEditing] = useState(null);
  const [editData, setEditData] = useState(null);

  const save = (data) => {
    const tech = Array.isArray(data.techStack) ? data.techStack : (data.techStack||'').split(',').map(t=>t.trim()).filter(Boolean);
    let updated;
    if (editing === 'new') updated = [...projects, { ...data, techStack: tech, id: projects.length > 0 ? Math.max(...projects.map(p=>p.id))+1 : 1 }];
    else updated = projects.map(p => p.id === editing ? { ...p, ...data, techStack: tech } : p);
    persist(updated); setEditing(null);
  };

  const remove = (id) => persist(projects.filter(p => p.id !== id));

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white">Projects</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage club project showcase.</p>
        </div>
        <button onClick={() => { setEditing('new'); setEditData(null); }} className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"><Plus size={16}/>Add Project</button>
      </div>

      {editing === 'new' && <ProjectForm item={null} onSave={save} onCancel={() => setEditing(null)} />}

      <div className="space-y-3">
        {projects.map(p => (
          <div key={p.id}>
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${catColors[p.category] || 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>{p.category}</span>
                    {p.isFeatured && <span className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 font-semibold"><Star size={10} />Featured</span>}
                    <span className="text-xs text-gray-400">{p.year}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{p.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 truncate">{p.team} · {p.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {(Array.isArray(p.techStack) ? p.techStack : []).map(t => (
                      <span key={t} className="inline-flex items-center gap-1 text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-md"><Code2 size={9}/>{t}</span>
                    ))}
                  </div>
                  {p.achievement && <p className="text-xs text-amber-600 dark:text-amber-400 mt-1.5 font-medium">🏆 {p.achievement}</p>}
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button onClick={() => { setEditing(p.id); setEditData(p); }} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"><Pencil size={14}/></button>
                  <button onClick={() => remove(p.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={14}/></button>
                </div>
              </div>
            </div>
            {editing === p.id && <div className="mt-2"><ProjectForm item={editData} onSave={save} onCancel={() => setEditing(null)} /></div>}
          </div>
        ))}
      </div>
    </div>
  );
}
