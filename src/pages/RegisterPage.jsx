import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, AlertCircle, ChevronRight, Loader2, GraduationCap, Users } from 'lucide-react';

export default function RegisterPage() {
  const [params] = useSearchParams();
  const defaultRole = params.get('role') || 'STUDENT';
  const [role, setRole] = useState(defaultRole);
  const [form, setForm] = useState({ name:'', email:'', password:'', phone:'', department:'', batch:'', university:'', bio:'' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handle = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setError('');
    setLoading(true);
    const userData = { ...form, role, emailVerified: false };
    const result = await register(userData);
    setLoading(false);
    if (result.needsOTP) {
      navigate(`/verify-otp?email=${encodeURIComponent(form.email)}&mode=verify&otp=${result.otp}`);
    } else if (!result.success) {
      setError(result.error);
    }
  };

  const isStudent = role === 'STUDENT';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white text-sm mb-6 transition-colors">
          <ArrowLeft size={14} /> Back to login
        </Link>
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <div className="font-heading text-3xl font-bold text-blue-700 dark:text-blue-400 tracking-widest mb-1">ROUTER</div>
            <h1 className="font-heading text-xl font-bold text-gray-900 dark:text-white">Create Account</h1>
          </div>

          {/* Role Toggle */}
          <div className="grid grid-cols-2 gap-2 mb-6">
            {[
              { v: 'STUDENT', l: 'Student', sub: 'Other university student', Icon: GraduationCap },
              { v: 'MEMBER', l: 'Club Member', sub: 'KU ECE club member', Icon: Users },
            ].map(({ v, l, sub, Icon }) => (
              <button key={v} type="button" onClick={() => setRole(v)}
                className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                  role === v ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                }`}>
                <Icon size={18} className={role === v ? 'text-blue-600' : 'text-gray-400'} />
                <div>
                  <div className={`text-sm font-semibold ${role === v ? 'text-blue-700 dark:text-blue-300' : 'text-gray-700 dark:text-gray-300'}`}>{l}</div>
                  <div className="text-xs text-gray-400">{sub}</div>
                </div>
              </button>
            ))}
          </div>

          {error && (
            <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm">
              <AlertCircle size={15} />{error}
            </div>
          )}

          <form onSubmit={handle} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                { k:'name', l:'Full Name', col:2, placeholder:'Your full name' },
                { k:'email', l:'Email', type:'email', placeholder:'your@email.com' },
                { k:'password', l:'Password', type:'password', placeholder:'Min 6 characters' },
                { k:'phone', l:'Phone', placeholder:'01XXXXXXXXX' },
                ...(isStudent ? [{ k:'university', l:'University', placeholder:'e.g. KUET, RUET' }] : [{ k:'batch', l:'Year / Batch', placeholder:'e.g. 3rd Year' }]),
                { k:'department', l:'Department', placeholder:'e.g. ECE, CSE' },
              ].map(f => (
                <div key={f.k} className={f.col === 2 ? 'col-span-2' : ''}>
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">{f.l}</label>
                  <input type={f.type || 'text'} required={f.k !== 'phone' && f.k !== 'university'} value={form[f.k]} onChange={e => set(f.k, e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition" />
                </div>
              ))}
            </div>

            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
              {loading ? <><Loader2 size={15} className="animate-spin" /> Creating account...</> : <>Create Account & Verify Email <ChevronRight size={15} /></>}
            </button>
          </form>
          <p className="text-center text-xs text-gray-400 mt-4">
            Already have an account? <Link to="/login" className="text-blue-600 hover:underline font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
