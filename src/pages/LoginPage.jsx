import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Loader2, AlertCircle, ArrowLeft, Shield, Users, GraduationCap } from 'lucide-react';

const ROLES = [
  { value: 'ADMIN', label: 'Admin', icon: Shield, color: 'border-red-400 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300', demo: { email: 'admin@router.ku.ac.bd', pwd: 'admin123' } },
  { value: 'MEMBER', label: 'Club Member', icon: Users, color: 'border-blue-400 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300', demo: { email: 'arif@ku.ac.bd', pwd: 'member123' } },
  { value: 'STUDENT', label: 'Student', icon: GraduationCap, color: 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300', demo: { email: 'rahim@gmail.com', pwd: 'student123' } },
];

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', role: 'MEMBER' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(form.email, form.password, form.role);
    setLoading(false);
    if (result.success) {
      if (result.role === 'ADMIN') navigate('/admin', { replace: true });
      else if (result.role === 'MEMBER') navigate('/dashboard', { replace: true });
      else navigate('/student', { replace: true });
    } else if (result.needsVerification) {
      navigate(`/verify-otp?email=${encodeURIComponent(result.email)}&mode=verify`);
    } else {
      setError(result.error);
    }
  };

  const fillDemo = (r) => setForm(p => ({ ...p, email: r.demo.email, password: r.demo.pwd, role: r.value }));

  const selectedRole = ROLES.find(r => r.value === form.role);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white text-sm mb-6 transition-colors">
          <ArrowLeft size={14} /> Back to home
        </Link>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-7 text-center">
            <div className="font-heading text-4xl font-bold text-white tracking-widest mb-1">ROUTER</div>
            <p className="text-blue-200 text-sm">ECE Club · Khulna University</p>
          </div>

          <div className="px-8 py-7">
            <h1 className="font-heading text-xl font-bold text-gray-900 dark:text-white text-center mb-6">Sign In to Your Account</h1>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl px-4 py-3 mb-5 text-sm">
                <AlertCircle size={15} className="flex-shrink-0" />{error}
              </div>
            )}

            {/* Role Selector */}
            <div className="mb-5">
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">Login As</label>
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map(r => {
                  const Icon = r.icon;
                  const active = form.role === r.value;
                  return (
                    <button key={r.value} type="button" onClick={() => setForm(p => ({ ...p, role: r.value }))}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                        active ? r.color + ' border-opacity-100 shadow-sm' : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:border-gray-300'
                      }`}>
                      <Icon size={18} />
                      <span className="text-xs font-semibold leading-tight text-center">{r.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handle} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">Email Address</label>
                <input type="email" required autoComplete="email" value={form.email}
                  onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                  placeholder="your@email.com"
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/50 transition" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPwd ? 'text' : 'password'} required autoComplete="current-password"
                    value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                    placeholder="••••••••"
                    className="w-full px-3 py-2.5 pr-10 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/50 transition" />
                  <button type="button" onClick={() => setShowPwd(s => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end">
                <Link to="/forgot-password" className="text-xs text-blue-600 hover:underline">Forgot password?</Link>
              </div>

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
                {loading && <Loader2 size={15} className="animate-spin" />}
                {loading ? 'Signing in...' : `Sign In as ${selectedRole?.label}`}
              </button>
            </form>

            {/* Demo */}
            <div className="mt-5 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">🔑 Demo — click to fill</p>
              <div className="space-y-1.5">
                {ROLES.map(r => {
                  const Icon = r.icon;
                  return (
                    <button key={r.value} type="button" onClick={() => fillDemo(r)}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-left">
                      <Icon size={14} className="text-gray-400 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{r.label}:</span>
                        <span className="text-xs text-gray-400 ml-1 truncate">{r.demo.email}</span>
                      </div>
                      <span className="text-xs text-gray-400 font-mono flex-shrink-0">{r.demo.pwd}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 text-center space-y-1.5">
              <p className="text-xs text-gray-400">New student? <Link to="/register" className="text-blue-600 hover:underline font-medium">Create student account</Link></p>
              <p className="text-xs text-gray-400">Club member? <Link to="/register?role=MEMBER" className="text-blue-600 hover:underline font-medium">Member registration</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
