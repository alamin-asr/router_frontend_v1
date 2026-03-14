import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { store } from '../store/appStore';

const AuthContext = createContext(null);

// Simulated OTP store (in-memory, cleared on refresh)
const otpStore = {};

function generateOTP() { return String(Math.floor(100000 + Math.random() * 900000)); }

function toPublicUser(u) {
  const { password, ...pub } = u;
  return pub;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { const s = localStorage.getItem('router_current_user'); return s ? JSON.parse(s) : null; }
    catch { return null; }
  });

  useEffect(() => {
    if (user) localStorage.setItem('router_current_user', JSON.stringify(user));
    else localStorage.removeItem('router_current_user');
  }, [user]);

  // ── Auth actions ────────────────────────────────────────────────────────────

  const login = async (email, password, role) => {
    const users = store.getUsers();
    const found = users.find(
      u => u.email.toLowerCase() === email.toLowerCase()
        && u.password === password
        && u.role === role
    );
    if (!found) return { success: false, error: 'Invalid credentials or wrong role selected.' };
    if (!found.isActive) return { success: false, error: 'Account is deactivated. Contact admin.' };
    if (!found.emailVerified) return { success: false, needsVerification: true, email: found.email };
    setUser(toPublicUser(found));
    return { success: true, role: found.role };
  };

  const register = async (data) => {
    const users = store.getUsers();
    if (users.find(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { success: false, error: 'Email already registered.' };
    }
    // Generate OTP
    const otp = generateOTP();
    otpStore[data.email] = { otp, expires: Date.now() + 10 * 60 * 1000, data };
    console.log(`[OTP] Email: ${data.email} → OTP: ${otp}`); // simulates email send
    return { success: true, needsOTP: true, email: data.email, otp }; // otp returned for demo
  };

  const verifyOTP = async (email, inputOTP) => {
    const entry = otpStore[email];
    if (!entry) return { success: false, error: 'OTP expired or not found. Register again.' };
    if (Date.now() > entry.expires) { delete otpStore[email]; return { success: false, error: 'OTP expired. Register again.' }; }
    if (entry.otp !== inputOTP) return { success: false, error: 'Incorrect OTP. Try again.' };

    // Create user
    const users = store.getUsers();
    const newUser = {
      id: store.nextId(users),
      ...entry.data,
      emailVerified: true,
      isActive: true,
      joinDate: new Date().toISOString().slice(0, 10),
      avatarUrl: null,
    };
    store.saveUsers([...users, newUser]);
    delete otpStore[email];
    setUser(toPublicUser(newUser));
    return { success: true };
  };

  const resendOTP = async (email) => {
    const entry = otpStore[email];
    if (!entry) return { success: false, error: 'Session expired. Register again.' };
    const otp = generateOTP();
    otpStore[email] = { ...entry, otp, expires: Date.now() + 10 * 60 * 1000 };
    console.log(`[OTP RESEND] Email: ${email} → OTP: ${otp}`);
    return { success: true, otp }; // otp returned for demo
  };

  const forgotPassword = async (email) => {
    const users = store.getUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) return { success: false, error: 'No account found with this email.' };
    const otp = generateOTP();
    otpStore[`reset_${email}`] = { otp, expires: Date.now() + 10 * 60 * 1000 };
    console.log(`[RESET OTP] Email: ${email} → OTP: ${otp}`);
    return { success: true, otp }; // otp returned for demo
  };

  const resetPassword = async (email, otp, newPassword) => {
    const entry = otpStore[`reset_${email}`];
    if (!entry || Date.now() > entry.expires) return { success: false, error: 'OTP expired.' };
    if (entry.otp !== otp) return { success: false, error: 'Incorrect OTP.' };
    if (newPassword.length < 6) return { success: false, error: 'Password must be at least 6 characters.' };

    const users = store.getUsers();
    store.saveUsers(users.map(u => u.email.toLowerCase() === email.toLowerCase() ? { ...u, password: newPassword } : u));
    delete otpStore[`reset_${email}`];
    return { success: true };
  };

  const logout = () => setUser(null);

  const updateProfile = useCallback((updates) => {
    const users = store.getUsers();
    store.saveUsers(users.map(u => u.id === user.id ? { ...u, ...updates } : u));
    setUser(prev => ({ ...prev, ...updates }));
  }, [user]);

  const changePassword = (currentPwd, newPwd) => {
    const users = store.getUsers();
    const found = users.find(u => u.id === user.id);
    if (!found || found.password !== currentPwd) return { success: false, error: 'Current password is incorrect.' };
    if (newPwd.length < 6) return { success: false, error: 'New password must be at least 6 characters.' };
    store.saveUsers(users.map(u => u.id === user.id ? { ...u, password: newPwd } : u));
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{
      user, login, logout, register, verifyOTP, resendOTP,
      forgotPassword, resetPassword, updateProfile, changePassword,
      isAdmin: user?.role === 'ADMIN',
      isMember: user?.role === 'MEMBER',
      isStudent: user?.role === 'STUDENT',
      isAuthenticated: !!user,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
