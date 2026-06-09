import React, { useMemo, useState } from 'react';
import { Search, Check, Ban, Clock3 } from 'lucide-react';
import { apps as seed, AppItem } from '@/lib/data';

const cats = ['All', 'Education', 'Social', 'Games', 'Entertainment', 'Music', 'Utilities'];

const statusStyles: Record<AppItem['status'], string> = {
  allowed: 'bg-[#7FB069]/15 text-[#5d8a4a]',
  blocked: 'bg-[#E27F9B]/15 text-[#c25e7a]',
  pending: 'bg-[#E2A04A]/15 text-[#b67c2f]',
};

const AppManagement: React.FC = () => {
  const [list, setList] = useState<AppItem[]>(seed);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');

  const filtered = useMemo(
    () => list.filter((a) => (cat === 'All' || a.category === cat) && a.name.toLowerCase().includes(q.toLowerCase())),
    [list, q, cat]
  );

  const cycle = (id: string) =>
    setList((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === 'allowed' ? 'blocked' : 'allowed' } : a
      )
    );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">App Management</h1>
        <p className="text-slate-500 dark:text-slate-400">Allow, block or review apps on your family devices.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search apps..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition ${
              cat === c ? 'bg-[#4A90E2] text-white shadow-sm' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => (
          <div key={a.id} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md dark:bg-slate-800 dark:ring-slate-700">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold text-white" style={{ background: a.color }}>
              {a.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-800 dark:text-white">{a.name}</p>
              <span className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${statusStyles[a.status]}`}>
                {a.status === 'allowed' && <Check className="h-3 w-3" />}
                {a.status === 'blocked' && <Ban className="h-3 w-3" />}
                {a.status === 'pending' && <Clock3 className="h-3 w-3" />}
                {a.status}
              </span>
            </div>
            <button
              onClick={() => cycle(a.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                a.status === 'blocked'
                  ? 'bg-[#7FB069] text-white hover:brightness-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-[#E27F9B]/15 hover:text-[#c25e7a] dark:bg-slate-700 dark:text-slate-200'
              }`}
            >
              {a.status === 'blocked' ? 'Allow' : 'Block'}
            </button>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p className="py-10 text-center text-slate-400">No apps match your search.</p>}
    </div>
  );
};

export default AppManagement;
