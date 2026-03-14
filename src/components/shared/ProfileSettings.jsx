import { useState, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Camera, Save, Lock, CheckCircle, AlertCircle } from 'lucide-react';

export default function ProfileSettings() {
  const { user, updateProfile, changePassword } = useAuth();
  const [form, setForm] = useState({ name: user?.name||'', phone: user?.phone||'', department: user?.department||'', batch: user?.batch||'', university: user?.university||'', bio: user?.bio||'' });
  const [pwdForm, setPwdForm] = useState({ current: '', new: '', confirm: '' });
  const [profileMsg, setProfileMsg] = useState(null);
  const [pwdMsg, setPwdMsg] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    updateProfile(form);
    await new Promise(r => setTimeout(r, 400));
    setSaving(false);
    setProfileMsg({ ok: true, text: 'Profile updated!' });
    setTimeout(() => setProfileMsg(null), 3000);
  };

  const savePwd = async (e) => {
    e.preventDefault();
    if (pwdForm.new !== pwdForm.confirm) { setPwdMsg({ ok: false, text: 'Passwords do not match.' }); return; }
    const result = changePassword(pwdForm.current, pwdForm.new);
    if (result.success) { setPwdMsg({ ok: true, text: 'Password changed!' }); setPwdForm({ current:'', new:'', confirm:'' }); }
    else setPwdMsg({ ok: false, text: result.error });
    setTimeout(() => setPwdMsg(null), 3000);
  };

  const handleAvatar = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => updateProfile({ avatarUrl: reader.result });
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Avatar */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
        <h2 className="font-heading text-lg font-bold text-gray-900 dark:text-white mb-4">Profile Picture</h2>
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center">
              {user?.avatarUrl
                ? <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                : <span className="font-heading text-3xl font-bold text-white">{user?.name?.charAt(0)}</span>}
            </div>
            <button onClick={() => fileRef.current.click()}
              className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-700 text-white rounded-full flex items-center justify-center shadow-md hover:bg-blue-600 transition-colors">
              <Camera size={12} />
            </button>
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">{user?.name}</p>
            <p className="text-sm text-gray-400">{user?.email}</p>
            <button onClick={() => fileRef.current.click()} className="mt-2 text-xs text-blue-600 hover:underline font-medium">Upload new photo</button>
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
        </div>
      </div>

      {/* Profile info */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
        <h2 className="font-heading text-lg font-bold text-gray-900 dark:text-white mb-4">Personal Information</h2>
        {profileMsg && (
          <div className={`flex items-center gap-2 rounded-lg px-3 py-2 mb-4 text-sm ${profileMsg.ok ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' : 'bg-red-50 text-red-700'}`}>
            {profileMsg.ok ? <CheckCircle size={14} /> : <AlertCircle size={14} />}{profileMsg.text}
          </div>
        )}
        <form onSubmit={saveProfile} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { k:'name', l:'Full Name' }, { k:'phone', l:'Phone Number' },
              ...(user?.role === 'STUDENT' ? [{ k:'university', l:'University' }] : [{ k:'batch', l:'Year / Batch' }]),
              { k:'department', l:'Department' },
            ].map(f => (
              <div key={f.k}>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">{f.l}</label>
                <input value={form[f.k] || ''} onChange={e => setForm(p => ({ ...p, [f.k]: e.target.value }))}
                  className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
              </div>
            ))}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">Bio</label>
              <textarea value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} rows={3}
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition resize-none" />
            </div>
          </div>
          <button type="submit" disabled={saving}
            className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors">
            <Save size={14} />{saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Change password */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
        <h2 className="font-heading text-lg font-bold text-gray-900 dark:text-white mb-4">Change Password</h2>
        {pwdMsg && (
          <div className={`flex items-center gap-2 rounded-lg px-3 py-2 mb-4 text-sm ${pwdMsg.ok ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
            {pwdMsg.ok ? <CheckCircle size={14} /> : <AlertCircle size={14} />}{pwdMsg.text}
          </div>
        )}
        <form onSubmit={savePwd} className="space-y-4">
          {[
            { k:'current', l:'Current Password' }, { k:'new', l:'New Password' }, { k:'confirm', l:'Confirm New Password' }
          ].map(f => (
            <div key={f.k}>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5">{f.l}</label>
              <input type="password" value={pwdForm[f.k]} onChange={e => setPwdForm(p => ({ ...p, [f.k]: e.target.value }))}
                placeholder="••••••••"
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 transition" />
            </div>
          ))}
          <button type="submit" className="flex items-center gap-2 bg-gray-800 dark:bg-gray-700 hover:bg-gray-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors">
            <Lock size={14} />Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
