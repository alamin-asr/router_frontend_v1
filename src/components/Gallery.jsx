import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, Grid, Columns } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const items = [
  { id:1, label:'KUET Hackathon 2025', category:'Competition', icon:'🏆', bg:'from-blue-700 to-blue-900', detail:'2nd Place — Team NeuralNet', year:'2025' },
  { id:2, label:'PCB Design Bootcamp', category:'Workshop', icon:'🔧', bg:'from-emerald-700 to-emerald-900', detail:'30 Participants · 2 Days', year:'2024' },
  { id:3, label:'Robo-Rumble 2024', category:'Competition', icon:'🤖', bg:'from-amber-700 to-amber-900', detail:'National Champions · 12 Teams', year:'2024' },
  { id:4, label:'Annual Fest 2024', category:'Fest', icon:'🎉', bg:'from-violet-700 to-violet-900', detail:'200+ Attendees · 20 Projects', year:'2024' },
  { id:5, label:'SDR Workshop', category:'Workshop', icon:'📡', bg:'from-cyan-700 to-cyan-900', detail:'GNU Radio · RTL-SDR Hands-on', year:'2025' },
  { id:6, label:'Line Follower Demo', category:'Robotics', icon:'⚡', bg:'from-teal-700 to-teal-900', detail:'PID Tuning Competition', year:'2024' },
  { id:7, label:'AI Tech Talk', category:'Seminar', icon:'🧠', bg:'from-indigo-700 to-indigo-900', detail:'ML in Telecom · 80 Attendees', year:'2025' },
  { id:8, label:'Drone Racing Event', category:'Competition', icon:'🚁', bg:'from-rose-700 to-rose-900', detail:'FPV Drone Course · 8 Teams', year:'2024' },
  { id:9, label:'Arduino Workshop', category:'Workshop', icon:'💡', bg:'from-orange-700 to-orange-900', detail:'Beginner Embedded · 40 Students', year:'2024' },
  { id:10, label:'5G Seminar', category:'Seminar', icon:'📶', bg:'from-sky-700 to-sky-900', detail:'NR Architecture · Industry Talk', year:'2025' },
  { id:11, label:'Research Symposium', category:'Research', icon:'🔬', bg:'from-purple-700 to-purple-900', detail:'5 Papers Presented · Faculty', year:'2025' },
  { id:12, label:'Team Building Day', category:'Fest', icon:'🤝', bg:'from-green-700 to-green-900', detail:'Annual Team Outing · KU Campus', year:'2024' },
];

const catFilters = ['All', 'Competition', 'Workshop', 'Fest', 'Seminar', 'Robotics', 'Research'];

function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const item = items[index];
  useEffect(() => {
    const h = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content relative max-w-lg w-full mx-4" onClick={e => e.stopPropagation()}>
        {/* Main image */}
        <div className={`w-full h-80 bg-gradient-to-br ${item.bg} rounded-2xl flex flex-col items-center justify-center relative overflow-hidden shadow-2xl`}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
          <div className="text-8xl mb-4 z-10">{item.icon}</div>
          <div className="z-10 text-center px-6">
            <h3 className="font-heading text-2xl font-bold text-white">{item.label}</h3>
            <p className="text-white/70 text-sm mt-1">{item.detail}</p>
          </div>
          {/* Year badge */}
          <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">{item.year}</div>
        </div>

        {/* Close */}
        <button onClick={onClose}
          className="absolute -top-4 -right-4 w-9 h-9 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">
          <X size={16} />
        </button>

        {/* Prev / Next */}
        <button onClick={onPrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors">
          <ChevronLeft size={20} />
        </button>
        <button onClick={onNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors">
          <ChevronRight size={20} />
        </button>

        {/* Counter */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-sm">{index + 1} / {items.length}</div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [layout, setLayout] = useState('masonry'); // masonry | grid
  const [lightbox, setLightbox] = useState(null);
  const [ref, visible] = useScrollReveal();

  const filtered = filter === 'All' ? items : items.filter(i => i.category === filter);

  const open = (idx) => setLightbox(idx);
  const close = () => setLightbox(null);
  const prev = () => setLightbox(i => (i - 1 + filtered.length) % filtered.length);
  const next = () => setLightbox(i => (i + 1) % filtered.length);

  return (
    <section id="gallery" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-10 reveal ${visible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">Club Life</span>
          <h2 className="section-title mt-2">Gallery</h2>
          <p className="section-subtitle mb-4">Click any image to view fullscreen. Use arrow keys to navigate.</p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex flex-wrap gap-2">
            {catFilters.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  filter === c ? 'bg-blue-700 text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-blue-300'
                }`}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex gap-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-1">
            {[['masonry', Columns], ['grid', Grid]].map(([v, Icon]) => (
              <button key={v} onClick={() => setLayout(v)}
                className={`p-1.5 rounded-md transition-colors ${layout === v ? 'bg-blue-700 text-white' : 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>

        {/* Masonry layout */}
        {layout === 'masonry' ? (
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-0">
            {filtered.map((item, i) => {
              const [itemRef, itemVisible] = useScrollReveal();
              const tall = i % 5 === 0 || i % 7 === 0; // some taller cards
              return (
                <div key={item.id} ref={itemRef}
                  className={`break-inside-avoid mb-4 reveal ${itemVisible ? 'visible' : ''}`}
                  style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
                  <button onClick={() => open(i)}
                    className={`group relative w-full rounded-2xl overflow-hidden cursor-pointer card-hover ${tall ? 'h-72' : 'h-52'}`}>
                    <div className={`w-full h-full bg-gradient-to-br ${item.bg} flex flex-col items-center justify-center relative`}>
                      <div className="absolute inset-0 opacity-10"
                        style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                      <span className="text-5xl z-10 group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-200 flex items-center justify-center">
                        <ZoomIn size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 scale-75 group-hover:scale-100 transform" />
                      </div>
                      {/* Bottom label */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                        <div className="text-white text-xs font-bold">{item.label}</div>
                        <div className="text-white/60 text-xs">{item.detail}</div>
                      </div>
                      {/* Year tag */}
                      <div className="absolute top-2 right-2 bg-black/30 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{item.year}</div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          /* Uniform grid layout */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item, i) => {
              const [itemRef, itemVisible] = useScrollReveal();
              return (
                <div key={item.id} ref={itemRef}
                  className={`reveal ${itemVisible ? 'visible' : ''}`}
                  style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
                  <button onClick={() => open(i)} className="group relative w-full aspect-square rounded-2xl overflow-hidden cursor-pointer card-hover">
                    <div className={`w-full h-full bg-gradient-to-br ${item.bg} flex items-center justify-center`}>
                      <span className="text-6xl group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-200 flex items-center justify-center">
                      <ZoomIn size={26} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                      <div className="text-white text-xs font-bold truncate">{item.label}</div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {lightbox !== null && (
        <Lightbox items={filtered} index={lightbox} onClose={close} onPrev={prev} onNext={next} />
      )}
    </section>
  );
}
