import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { apps } from '@/lib/data';

const LauncherPreview: React.FC = () => {
  const [q, setQ] = useState('');
  const grid = apps.filter((a) => a.status !== 'blocked' && a.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">Launcher Preview</h1>
        <p className="text-slate-500 dark:text-slate-400">A live look at the calm home screen on the device.</p>
      </div>

      <div className="flex justify-center">
        <div className="w-full max-w-[300px] rounded-[2.5rem] border-8 border-slate-900 bg-gradient-to-b from-[#dfeaf6] to-[#e8f0e4] p-5 shadow-2xl dark:from-slate-800 dark:to-slate-900">
          <div className="mb-4 text-center">
            <p className="text-3xl font-light text-slate-700 dark:text-white">2:48</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Tuesday, 9 June</p>
          </div>
          <div className="mb-4 flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 backdrop-blur dark:bg-slate-700/70">
            <Search className="h-4 w-4 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search apps" className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 dark:text-white" />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {grid.slice(0, 12).map((a) => (
              <button key={a.id} className="flex flex-col items-center gap-1 transition active:scale-90">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-xs font-bold text-white shadow-md" style={{ background: a.color }}>
                  {a.initials}
                </span>
                <span className="max-w-full truncate text-[9px] text-slate-600 dark:text-slate-300">{a.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-slate-400">Blocked apps are hidden automatically · No notification badges · Dark mode synced.</p>
    </div>
  );
};

export default LauncherPreview;
