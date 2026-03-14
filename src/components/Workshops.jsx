import { useState } from 'react';
import { Calendar, User, Clock, Users, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useNavigate } from 'react-router-dom';

const workshops = [
  { id:1, title:'Arduino & Embedded Systems Fundamentals', instructor:'Md. Rafiqul Islam', instructorRole:'Technical Lead', dateLabel:'April 8–10, 2025', startDate:'2025-04-08', duration:'3 Days', level:'BEGINNER', description:'Learn microcontroller programming, GPIO control, serial communication, and sensor interfacing.', totalSeats:25, registeredCount:17, isActive:true },
  { id:2, title:'ROS2 & Autonomous Robotics', instructor:'Nusrat Jahan', instructorRole:'Robotics Lead', dateLabel:'April 20–22, 2025', startDate:'2025-04-20', duration:'3 Days', level:'INTERMEDIATE', description:'Hands-on sessions with ROS2, URDF modelling, SLAM, and navigation stack.', totalSeats:20, registeredCount:20, isActive:true },
  { id:3, title:'Python for Signal Processing', instructor:'Dr. Anisur Rahman', instructorRole:'Faculty Advisor', dateLabel:'May 3–5, 2025', startDate:'2025-05-03', duration:'3 Days', level:'INTERMEDIATE', description:'Practical signal processing using NumPy, SciPy — FFT, filters, and spectrogram analysis.', totalSeats:30, registeredCount:12, isActive:true },
  { id:4, title:'5G Networks & SDR Basics', instructor:'Farhan Hossain', instructorRole:'Telecom Lead', dateLabel:'May 15, 2025', startDate:'2025-05-15', duration:'1 Day', level:'ADVANCED', description:'Introduction to 5G NR architecture and SDR using GNU Radio and RTL-SDR hardware.', totalSeats:20, registeredCount:8, isActive:true },
];

const levelColors = {
  BEGINNER:'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  INTERMEDIATE:'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  ADVANCED:'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
};

function RegisterModal({ workshop, onClose, onSuccess }) {
  const [form, setForm] = useState({ name:'', email:'', phone:'', department:'', level:'BEGINNER' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(p => ({ ...p, [k]:v }));

  const handle = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
    onSuccess?.();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-800">
          <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Workshop Registration</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400"><X size={18} /></button>
        </div>
        {submitted ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-emerald-600" />
            </div>
            <h4 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-2">You're Registered!</h4>
            <p className="text-gray-500 text-sm mb-6">Confirmation sent to <strong>{form.email}</strong></p>
            <button onClick={onClose} className="btn-primary w-full text-center">Done</button>
          </div>
        ) : (
          <form onSubmit={handle} className="p-6 space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 text-sm text-blue-800 dark:text-blue-300 font-medium">{workshop.title}</div>
            {[{k:'name',l:'Full Name'},{k:'email',l:'Email',t:'email'},{k:'phone',l:'Phone'},{k:'department',l:'Department'}].map(f => (
              <div key={f.k}>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">{f.l}</label>
                <input type={f.t||'text'} required value={form[f.k]} onChange={e=>set(f.k,e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900 transition" />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">Experience Level</label>
              <select value={form.level} onChange={e=>set('level',e.target.value)}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition">
                <option value="BEGINNER">Beginner</option>
                <option value="INTERMEDIATE">Intermediate</option>
                <option value="ADVANCED">Advanced</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full text-center flex items-center justify-center gap-2">
              {loading && <Loader2 size={14} className="animate-spin" />} Confirm Registration
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Workshops() {
  const [selected, setSelected] = useState(null);
  const [registered, setRegistered] = useState([]);
  const { isAuthenticated } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [titleRef, titleVisible] = useScrollReveal();

  const handleSuccess = (workshopId) => {
    setRegistered(r => [...r, workshopId]);
    toast.success('Registration confirmed! Check your email.', 'Workshop Registered');
  };

  return (
    <section id="workshops" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={titleRef} className={`text-center mb-10 reveal ${titleVisible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">Learn & Grow</span>
          <h2 className="section-title mt-2">Workshops</h2>
          <p className="section-subtitle">Hands-on technical workshops led by club members and faculty advisors.</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {workshops.map((w, i) => {
            const [ref, visible] = useScrollReveal();
            const pct = Math.round((w.registeredCount / w.totalSeats) * 100);
            const full = w.registeredCount >= w.totalSeats;
            const isRegistered = registered.includes(w.id);

            return (
              <div key={w.id} ref={ref}
                className={`card card-hover flex flex-col gap-4 reveal ${visible ? 'visible' : ''}`}
                style={{ transitionDelay:`${i * 100}ms` }}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <span className={`badge text-xs ${levelColors[w.level]}`}>{w.level}</span>
                    <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white mt-2 mb-1">{w.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">{w.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400"><User size={13} className="text-blue-500" />{w.instructor}</div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400"><Calendar size={13} className="text-blue-500" />{w.dateLabel}</div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400"><Clock size={13} className="text-blue-500" />{w.duration}</div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400"><Users size={13} className="text-blue-500" />{w.registeredCount}/{w.totalSeats} seats</div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                    <span>Seats filled</span>
                    <span className={pct >= 90 ? 'text-red-500 font-semibold' : ''}>{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all duration-700 ${pct >= 90 ? 'bg-red-500' : pct >= 70 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                      style={{ width:`${pct}%` }} />
                  </div>
                  {pct >= 90 && !full && <p className="text-xs text-red-500 font-medium mt-1">Only {w.totalSeats - w.registeredCount} seats left!</p>}
                </div>

                {isRegistered ? (
                  <div className="flex items-center gap-2 justify-center py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 text-sm font-semibold">
                    <CheckCircle size={15} /> Registered
                  </div>
                ) : full ? (
                  <div className="flex items-center gap-2 justify-center py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-400 text-sm font-semibold cursor-not-allowed">
                    <AlertCircle size={15} /> Fully Booked
                  </div>
                ) : (
                  <button
                    onClick={() => { if (!isAuthenticated) { navigate('/login'); return; } setSelected(w); }}
                    className="btn-primary text-sm text-center w-full !py-2.5">
                    Register Now
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {selected && (
        <RegisterModal
          workshop={selected}
          onClose={() => setSelected(null)}
          onSuccess={() => { handleSuccess(selected.id); setSelected(null); }}
        />
      )}
    </section>
  );
}
