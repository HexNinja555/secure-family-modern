import React, { useState, useEffect } from 'react';
import { Shield, Moon, Sun } from 'lucide-react';
import Hero from './portal/Hero';
import Security from './portal/Security';
import Footer from './portal/Footer';
import Portal from './portal/Portal';
import AuthModal from './portal/AuthModal';
import { useAuth } from '@/contexts/AuthContext';

const AppLayout: React.FC = () => {
  const { user, loading, signOut, profileName } = useAuth();
  const [inPortal, setInPortal] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [dark]);

  // If session is lost, drop out of the portal.
  useEffect(() => {
    if (!user) setInPortal(false);
  }, [user]);

  const requestPortal = () => {
    if (user) setInPortal(true);
    else setAuthOpen(true);
  };

  const handleSignOut = async () => {
    await signOut();
    setInPortal(false);
  };

  const ThemeBtn = (
    <button
      onClick={() => setDark((d) => !d)}
      aria-label="Toggle theme"
      className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );

  if (inPortal && user) {
    return (
      <div className="relative">
        <div className="fixed bottom-5 right-5 z-50">{ThemeBtn}</div>
        <Portal onExit={() => setInPortal(false)} onSignOut={handleSignOut} name={profileName || user.email || 'there'} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4A90E2]"><Shield className="h-5 w-5 text-white" /></div>
            <span className="text-lg font-semibold text-slate-800 dark:text-white">Haven</span>
          </div>
          <div className="flex items-center gap-2">
            {ThemeBtn}
            {user ? (
              <>
                <button onClick={() => setInPortal(true)} className="rounded-xl bg-[#4A90E2] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-105">
                  Go to portal
                </button>
                <button onClick={handleSignOut} className="rounded-xl px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                  Sign out
                </button>
              </>
            ) : (
              <button onClick={() => setAuthOpen(true)} disabled={loading} className="rounded-xl bg-[#4A90E2] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-105 disabled:opacity-60">
                Parent login
              </button>
            )}
          </div>
        </div>
      </header>

      <Hero onEnter={requestPortal} />
      <Security />
      <Footer />

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} onSuccess={() => { setAuthOpen(false); setInPortal(true); }} />
    </div>
  );
};

export default AppLayout;
