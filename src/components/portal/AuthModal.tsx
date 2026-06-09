import React, { useState } from 'react';
import { X, Shield, Loader2, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const AuthModal: React.FC<Props> = ({ open, onClose, onSuccess }) => {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(''); setNotice('');
    if (mode === 'signup' && !name.trim()) return setErr('Please enter your name.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setErr('Enter a valid email.');
    if (password.length < 6) return setErr('Password must be at least 6 characters.');
    setLoading(true);
    const res = mode === 'signup' ? await signUp(email, password, name) : await signIn(email, password);
    setLoading(false);
    if (res.error) {
      if (mode === 'signup' && /confirm/i.test(res.error)) {
        setNotice('Account created. Please check your email to confirm, then log in.');
        setMode('login');
        return;
      }
      return setErr(res.error);
    }
    if (mode === 'signup') {
      setNotice('Account created! You can now log in.');
      setMode('login');
      setPassword('');
      return;
    }
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl dark:bg-slate-800">
        <button onClick={onClose} className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
          <X className="h-5 w-5" />
        </button>
        <div className="mb-5 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4A90E2]"><Shield className="h-6 w-6 text-white" /></div>
          <h2 className="text-xl font-semibold text-slate-800 dark:text-white">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{mode === 'login' ? 'Sign in to your Haven parent portal.' : 'Set up your family in minutes.'}</p>
        </div>

        {notice && <div className="mb-3 rounded-xl bg-[#7FB069]/15 px-4 py-2.5 text-sm text-[#5d8a4a]">{notice}</div>}

        <form onSubmit={submit} className="space-y-3">
          {mode === 'signup' && (
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
            </div>
          )}
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </div>
          {err && <p className="text-sm text-[#c25e7a]">{err}</p>}
          <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A90E2] py-2.5 text-sm font-semibold text-white transition hover:brightness-105 disabled:opacity-60">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-500 dark:text-slate-400">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setErr(''); setNotice(''); }} className="font-semibold text-[#4A90E2] hover:underline">
            {mode === 'login' ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
