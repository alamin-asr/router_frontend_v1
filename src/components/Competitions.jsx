import { useState } from 'react';
import { Trophy, Calendar, Users, Tag, X, CheckCircle, Loader2, Clock, ChevronDown, ChevronUp, Medal } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { store } from '../store/appStore';

const leaderboard = [
  { rank:1, team:'Team AeroByte', members:'Rahim, Karim, Sumaiya', pts:2840, cat:'Drone Racing', medal:'gold' },
  { rank:2, team:'Team NeuralNet', members:'Arif, Nusrat, Farhan', pts:2610, cat:'AI/ML', medal:'silver' },
  { rank:3, team:'Team RoboTrace', members:'Imran, Tania', pts:2490, cat:'Line Follower', medal:'bronze' },
  { rank:4, team:'Team GreenGrid', members:'Sadia, Rafiq, Omar', pts:2200, cat:'Green Energy', medal:null },
];
const medalColors = { gold:'text-amber-500', silver:'text-slate-400', bronze:'text-orange-600' };
const medalBg = { gold:'bg-amber-50 dark:bg-amber-900/20', silver:'bg-slate-50 dark:bg-slate-900/20', bronze:'bg-orange-50 dark:bg-orange-900/20' };

function LeaderboardView() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-100 dark:border-gray-800">
        <Trophy size={18} className="text-amber-500" />
        <h3 className="font-heading text-lg font-bold text-gray-900 dark:text-white">Live Leaderboard</h3>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />LIVE
        </span>
      </div>
      {leaderboard.map(row => (
        <div key={row.rank} className={`flex items-center gap-4 px-5 py-3 border-b border-gray-50 dark:border-gray-800 last:border-0 ${row.medal ? medalBg[row.medal] : ''}`}>
          <div className="w-8 text-center">
            {row.medal ? <Medal size={18} className={medalColors[row.medal]} /> : <span className="text-sm font-semibold text-gray-400">#{row.rank}</span>}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-gray-900 dark:text-white text-sm">{row.team}</div>
            <div className="text-xs text-gray-400 truncate">{row.members} · {row.cat}</div>
          </div>
          <div className="text-right">
            <div className="font-heading font-bold text-blue-700 dark:text-blue-400 text-base">{row.pts.toLocaleString()}</div>
            <div className="text-xs text-gray-400">pts</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Competitions() {
  const competitions = store.getCompetitions().filter(c => c.isActive);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [ref, visible] = useScrollReveal();

  const handleRegister = () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    if (user?.role === 'STUDENT') { navigate('/student/competitions'); return; }
    if (user?.role === 'MEMBER') { navigate('/dashboard/competitions'); return; }
    navigate('/login');
  };

  return (
    <section id="competitions" className="py-16 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-10 reveal ${visible ? 'visible' : ''}`}>
          <span className="text-blue-700 text-sm font-semibold tracking-widest uppercase">Compete & Win</span>
          <h2 className="section-title mt-2">Competitions</h2>
          <p className="section-subtitle">Register your team and compete for prizes.</p>
          <button onClick={() => setShowLeaderboard(s => !s)}
            className="inline-flex items-center gap-2 mt-2 px-4 py-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 rounded-xl text-sm font-medium hover:bg-amber-100 transition-colors">
            <Trophy size={14} className="text-amber-500" />
            {showLeaderboard ? 'Hide' : 'View'} Leaderboard
            {showLeaderboard ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>

        {showLeaderboard && <div className="max-w-xl mx-auto mb-10"><LeaderboardView /></div>}

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {competitions.map((c, i) => {
            const [cRef, cVisible] = useScrollReveal();
            const cats = Array.isArray(c.categories) ? c.categories : (c.categories || '').split(',').map(s => s.trim()).filter(Boolean);
            return (
              <div key={c.id} ref={cRef} className={`card card-hover flex flex-col gap-4 reveal ${cVisible ? 'visible' : ''}`} style={{ transitionDelay:`${i*150}ms` }}>
                <div className="flex items-start justify-between">
                  <Trophy size={24} className="text-amber-500" />
                  <span className={`badge text-xs ${c.status === 'OPEN' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-gray-100 text-gray-500'}`}>{c.status}</span>
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-1">{c.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{c.description}</p>
                  <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1"><Calendar size={13} className="text-blue-500"/>{c.dateLabel}</span>
                    <span className="flex items-center gap-1"><Users size={13} className="text-blue-500"/>{c.teamSize}</span>
                  </div>
                </div>
                <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg flex items-center gap-2">
                  <Trophy size={14} className="text-amber-500" />
                  <span className="text-amber-800 dark:text-amber-300 font-semibold text-sm">{c.prize}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cats.map(cat => <span key={cat} className="badge bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs"><Tag size={9} className="inline mr-1"/>{cat}</span>)}
                </div>
                <div className="text-xs text-red-500 font-medium">Registration deadline: {c.deadline}</div>
                <button onClick={handleRegister} className="btn-primary text-sm text-center w-full !py-2.5">
                  {!isAuthenticated ? 'Sign In to Register' : user?.role === 'STUDENT' ? 'Register Team' : 'View in Dashboard'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
