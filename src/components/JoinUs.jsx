import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ChevronDown, ChevronRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const INTERESTS = [
  { id:'robotics', label:'Robotics & Automation', icon:'🤖', teams:['Robotics Team','Mechanical Sub-team'] },
  { id:'embedded', label:'Embedded Systems', icon:'💡', teams:['Embedded Team','Hardware Sub-team'] },
  { id:'telecom', label:'Telecommunications', icon:'📡', teams:['Telecom Team','RF Sub-team'] },
  { id:'aiml', label:'AI & Machine Learning', icon:'🧠', teams:['AI/ML Team','Research Sub-team'] },
  { id:'programming', label:'Programming & Software', icon:'💻', teams:['Software Team','Web Sub-team'] },
  { id:'pcb', label:'PCB Design & Electronics', icon:'🔧', teams:['Hardware Team','PCB Sub-team'] },
];

const FAQS = [
  { q:'Who can join ROUTER?', a:'Any student of Khulna University with interest in electronics, robotics, or programming. No prior experience required — we welcome beginners!' },
  { q:'Is there a membership fee?', a:'No fee required. Just fill out the join form, attend the induction session, and you\'re in.' },
  { q:'What activities will I participate in?', a:'Workshops, competitions, hackathons, seminars, research projects, and the Annual Fest. Active members get access to all club resources.' },
  { q:'How often does the club meet?', a:'General meetings are monthly. Technical teams meet weekly. Workshop sessions are scheduled per-event — usually weekends.' },
  { q:'Can freshmen join?', a:'Absolutely! We actively recruit freshmen in the first semester. Many of our top members joined in their first year.' },
  { q:'What if I want to switch teams later?', a:'No problem. Members are free to move between teams at the start of each semester based on their evolving interests.' },
];

function FAQ() {
  const [open, setOpen] = useState(null);
  const [ref, visible] = useScrollReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
      <h3 className="font-heading text-2xl font-bold text-gray-900 dark:text-white mb-6">Frequently Asked Questions</h3>
      <div className="space-y-2">
        {FAQS.map((faq, i) => (
          <div key={i} className="border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-gray-900">
            <button
              onClick={() => setOpen(o => o === i ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <span className="font-medium text-gray-900 dark:text-white text-sm pr-4">{faq.q}</span>
              <ChevronDown size={16} className={`text-gray-400 flex-shrink-0 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-40' : 'max-h-0'}`}>
              <p className="px-5 pb-4 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SurveyStep({ selected, onToggle }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">What areas interest you?</h4>
      <div className="grid grid-cols-2 gap-2">
        {INTERESTS.map(item => {
          const isOn = selected.includes(item.id);
          return (
            <button key={item.id} type="button" onClick={() => onToggle(item.id)}
              className={`flex items-center gap-2 p-3 rounded-xl border text-left transition-all ${
                isOn
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-600'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 bg-white dark:bg-gray-800'
              }`}>
              <span className="text-lg">{item.icon}</span>
              <span className={`text-xs font-medium leading-tight ${isOn ? 'text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'}`}>{item.label}</span>
              {isOn && <CheckCircle size={13} className="text-blue-600 ml-auto flex-shrink-0" />}
            </button>
          );
        })}
      </div>
      {selected.length > 0 && (
        <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
          <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">Recommended teams for you:</div>
          <div className="flex flex-wrap gap-1.5">
            {INTERESTS.filter(i => selected.includes(i.id)).flatMap(i => i.teams)
              .filter((t, i, a) => a.indexOf(t) === i).slice(0, 4).map(t => (
              <span key={t} className="text-xs px-2 py-0.5 bg-emerald-100 dark:bg-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-full">{t}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function JoinUs() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', department:'ECE', batch:'', bio:'', password:'' });
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();
  const [ref, visible] = useScrollReveal();

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
  const toggleInterest = (id) => setInterests(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  const handle = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    const result = await register({ ...form, interests });
    setLoading(false);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Registration failed. Please try again.');
    }
  };

  const fields = [
    { k:'name', l:'Full Name', placeholder:'Your full name', col:2 },
    { k:'email', l:'Email Address', placeholder:'your@email.com', type:'email', col:1 },
    { k:'phone', l:'Phone Number', placeholder:'01XXXXXXXXX', col:1 },
    { k:'batch', l:'Year / Batch', placeholder:'e.g. 2nd Year, Batch 2022', col:1 },
    { k:'password', l:'Password', placeholder:'Min 6 characters', type:'password', col:1 },
  ];

  return (
    <section id="join" className="py-16 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-10 reveal ${visible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">Become a Member</span>
          <h2 className="section-title mt-2">Join ROUTER</h2>
          <p className="section-subtitle">Apply for membership and start building the future today.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8 shadow-sm">
            {error && (
              <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl px-4 py-3 mb-5 text-sm">
                <AlertCircle size={15} className="flex-shrink-0" />{error}
              </div>
            )}
            <form onSubmit={handle} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {fields.map(f => (
                  <div key={f.k} className={f.col === 2 ? 'col-span-2' : ''}>
                    <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">{f.l}</label>
                    <input
                      type={f.type || 'text'}
                      required={f.k !== 'phone'}
                      value={form[f.k]}
                      onChange={e => set(f.k, e.target.value)}
                      placeholder={f.placeholder}
                      className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/50 transition placeholder-gray-400 dark:placeholder-gray-600"
                    />
                  </div>
                ))}
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">Short Bio (optional)</label>
                  <textarea
                    value={form.bio}
                    onChange={e => set('bio', e.target.value)}
                    rows={2}
                    placeholder="Tell us about yourself..."
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition placeholder-gray-400 dark:placeholder-gray-600 resize-none"
                  />
                </div>
              </div>

              <div className="border-t border-gray-100 dark:border-gray-800 pt-5">
                <SurveyStep selected={interests} onToggle={toggleInterest} />
              </div>

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-colors text-sm">
                {loading
                  ? <><Loader2 size={16} className="animate-spin" /> Creating Account...</>
                  : <>Apply for Membership <ChevronRight size={16} /></>}
              </button>
              <p className="text-center text-xs text-gray-400">
                Already a member?{' '}
                <a href="/login" className="text-blue-600 hover:underline">Sign in</a>
              </p>
            </form>
          </div>

          <FAQ />
        </div>
      </div>
    </section>
  );
}
