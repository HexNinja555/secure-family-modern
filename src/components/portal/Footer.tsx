import React, { useState } from 'react';
import { Shield, Loader2, Check } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sms, setSms] = useState(true);
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setStatus('error');
    setStatus('loading');
    try {
      await fetch('https://famous.ai/api/crm/6a28274dbc8a6ecceab7f712/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          phone: phone || undefined,
          sms_opt_in: sms,
          source: 'footer-signup',
          tags: ['newsletter', 'waitlist'],
        }),
      });
      setStatus('done');
      setEmail(''); setPhone('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4A90E2]"><Shield className="h-5 w-5 text-white" /></div>
              <span className="text-lg font-semibold text-slate-800 dark:text-white">Haven</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              A calm, secure Android device for families. Built in Australia with privacy and trust at the core.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 dark:text-white">Join the waitlist</h4>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Be first to know when Haven launches.</p>
            {status === 'done' ? (
              <p className="mt-3 flex items-center gap-2 text-sm font-medium text-[#7FB069]"><Check className="h-4 w-4" /> You're on the list — talk soon.</p>
            ) : (
              <form onSubmit={submit} className="mt-3 space-y-2">
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="Phone number (optional)" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white" />
                <label className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <input type="checkbox" checked={sms} onChange={(e) => setSms(e.target.checked)} className="mt-0.5 accent-[#7FB069]" />
                  Text me updates. Msg &amp; data rates may apply. Reply STOP to unsubscribe.
                </label>
                <button disabled={status === 'loading'} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4A90E2] py-2.5 text-sm font-semibold text-white transition hover:brightness-105 disabled:opacity-60">
                  {status === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />} Notify me
                </button>
                {status === 'error' && <p className="text-xs text-[#c25e7a]">Please enter a valid email.</p>}
              </form>
            )}
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-400 dark:border-slate-800 sm:flex-row">
          <p>© 2026 Haven Family Devices · Sydney, Australia</p>
          <p className="flex gap-4">
            <span className="cursor-pointer hover:text-slate-600">Privacy</span>
            <span className="cursor-pointer hover:text-slate-600">Terms</span>
            <span className="cursor-pointer hover:text-slate-600">Security</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
