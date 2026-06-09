import React, { useState } from 'react';
import { LayoutDashboard, Grid3x3, CalendarClock, BarChart3, Users, CreditCard, Smartphone, X, Menu, ArrowLeft, LogOut } from 'lucide-react';
import Dashboard from './Dashboard';
import AppManagement from './AppManagement';
import Schedules from './Schedules';
import Reports from './Reports';
import SafeContacts from './SafeContacts';
import Billing from './Billing';
import LauncherPreview from './LauncherPreview';

const nav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'apps', label: 'Apps', icon: Grid3x3 },
  { id: 'schedules', label: 'Schedules', icon: CalendarClock },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'contacts', label: 'Safe Contacts', icon: Users },
  { id: 'launcher', label: 'Launcher', icon: Smartphone },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

const Portal: React.FC<{ onExit: () => void; onSignOut: () => void; name: string }> = ({ onExit, onSignOut, name }) => {
  const [view, setView] = useState('dashboard');
  const [open, setOpen] = useState(false);
  const firstName = (name || '').split(' ')[0].split('@')[0] || 'there';

  const render = () => {
    switch (view) {
      case 'apps': return <AppManagement />;
      case 'schedules': return <Schedules />;
      case 'reports': return <Reports />;
      case 'contacts': return <SafeContacts />;
      case 'launcher': return <LauncherPreview />;
      case 'billing': return <Billing />;
      default: return <Dashboard name={firstName} />;
    }
  };

  const NavLinks = () => (
    <nav className="space-y-1">
      {nav.map((n) => (
        <button
          key={n.id}
          onClick={() => { setView(n.id); setOpen(false); }}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
            view === n.id ? 'bg-[#4A90E2] text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          <n.icon className="h-4 w-4" /> {n.label}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#f5f5f0] dark:bg-slate-900">
      {/* Top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex items-center gap-3">
          <button onClick={() => setOpen(true)} className="rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden">
            <Menu className="h-5 w-5 text-slate-600 dark:text-slate-300" />
          </button>
          <span className="font-semibold text-slate-800 dark:text-white">Haven Portal</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onSignOut} className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-[#E27F9B]/15 hover:text-[#c25e7a] dark:text-slate-300">
            <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Sign out</span>
          </button>
          <button onClick={onExit} className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
            <ArrowLeft className="h-4 w-4" /> <span className="hidden sm:inline">Home</span>
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl">
        {/* Desktop sidebar */}
        <aside className="hidden w-60 shrink-0 p-4 lg:block">
          <div className="sticky top-20">
            <NavLinks />
          </div>
        </aside>

        {/* Mobile drawer */}
        {open && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
            <div className="absolute left-0 top-0 h-full w-64 bg-white p-4 shadow-xl dark:bg-slate-900">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-semibold text-slate-800 dark:text-white">Menu</span>
                <button onClick={() => setOpen(false)}><X className="h-5 w-5 text-slate-500" /></button>
              </div>
              <NavLinks />
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 p-4 pb-20 lg:p-6">{render()}</main>
      </div>
    </div>
  );
};

export default Portal;
