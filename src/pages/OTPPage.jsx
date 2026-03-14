import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, AlertCircle, CheckCircle, ArrowLeft, Mail } from 'lucide-react';

export default function OTPPage() {
  const [params] = useSearchParams();
  const email = params.get('email') || '';
  const mode = params.get('mode') || 'verify'; // verify | reset
  const demoOtp = params.get('otp') || ''; // for demo display

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendCd, setResendCd] = useState(60);
  const [success, setSuccess] = useState(false);
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const inputsRef = useRef([]);

  const { verifyOTP, resendOTP, resetPassword } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (resendCd > 0) { const t = setTimeout(() => setResendCd(c => c - 1), 1000); return () => clearTimeout(t); }
  }, [resendCd]);

  const handleDigit = (i, val) => {
    if (!/^\d*$/.test(val)) return;
    const next = [...otp];
    next[i] = val.slice(-1);
    setOtp(next);
    if (val && i < 5) inputsRef.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) inputsRef.current[i - 1]?.focus();
  };

  const handlePaste = (e) => {
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const next = [...otp];
    text.split('').forEach((c, i) => { if (i < 6) next[i] = c; });
    setOtp(next);
    inputsRef.current[Math.min(text.length, 5)]?.focus();
  };

  const otpValue = otp.join('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (otpValue.length !== 6) { setError('Please enter all 6 digits.'); return; }
    if (mode === 'reset') {
      if (!newPwd || newPwd !== confirmPwd) { setError('Passwords do not match.'); return; }
      setLoading(true);
      const result = await resetPassword(email, otpValue, newPwd);
      setLoading(false);
      if (result.success) { setSuccess(true); setTimeout(() => navigate('/login'), 2000); }
      else setError(result.error);
    } else {
      setLoading(true);
      const result = await verifyOTP(email, otpValue);
      setLoading(false);
      if (result.success) { setSuccess(true); setTimeout(() => navigate('/dashboard'), 1500); }
      else setError(result.error);
    }
  };

  const handleResend = async () => {
    setError('');
    const result = await resendOTP(email);
    if (result.success) { setResendCd(60); }
    else setError(result.error);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white text-sm mb-6 transition-colors">
          <ArrowLeft size={14} /> Back to login
        </Link>
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8">
          {success ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-emerald-600" />
              </div>
              <h2 className="font-heading text-xl font-bold text-gray-900 dark:text-white mb-2">
                {mode === 'reset' ? 'Password Reset!' : 'Email Verified!'}
              </h2>
              <p className="text-gray-500 text-sm">Redirecting you now...</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Mail size={26} className="text-blue-600" />
                </div>
                <h1 className="font-heading text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {mode === 'reset' ? 'Reset Password' : 'Verify Your Email'}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  We sent a 6-digit code to <strong className="text-gray-700 dark:text-gray-200">{email}</strong>
                </p>
                {demoOtp && (
                  <div className="mt-3 inline-flex items-center gap-2 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 text-amber-700 dark:text-amber-400 rounded-lg px-3 py-1.5 text-xs font-mono font-bold">
                    Demo OTP: {demoOtp}
                  </div>
                )}
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl px-4 py-3 mb-5 text-sm">
                  <AlertCircle size={15} className="flex-shrink-0" />{error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* OTP digits */}
                <div className="flex justify-center gap-2.5" onPaste={handlePaste}>
                  {otp.map((digit, i) => (
                    <input key={i} ref={el => inputsRef.current[i] = el}
                      type="text" inputMode="numeric" maxLength={1} value={digit}
                      onChange={e => handleDigit(i, e.target.value)}
                      onKeyDown={e => handleKeyDown(i, e)}
                      className={`w-11 h-13 text-center text-xl font-bold rounded-xl border-2 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none transition-all
                        ${digit ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700 focus:border-blue-400'}`}
                      style={{ height: '52px' }}
                    />
                  ))}
                </div>

                {/* New password fields for reset mode */}
                {mode === 'reset' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">New Password</label>
                      <input type="password" value={newPwd} onChange={e => setNewPwd(e.target.value)} placeholder="Min 6 characters"
                        className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">Confirm Password</label>
                      <input type="password" value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)} placeholder="Repeat password"
                        className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
                    </div>
                  </>
                )}

                <button type="submit" disabled={loading || otpValue.length !== 6}
                  className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors text-sm">
                  {loading && <Loader2 size={15} className="animate-spin" />}
                  {loading ? 'Verifying...' : mode === 'reset' ? 'Reset Password' : 'Verify Email'}
                </button>

                <div className="text-center text-sm text-gray-400">
                  {resendCd > 0 ? (
                    <span>Resend OTP in <strong className="text-gray-600 dark:text-gray-300">{resendCd}s</strong></span>
                  ) : (
                    <button type="button" onClick={handleResend} className="text-blue-600 hover:underline font-medium">Resend OTP</button>
                  )}
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
