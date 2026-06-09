import React from 'react';
import { weeklyUsage, categoryBreakdown } from '@/lib/data';

const fmt = (m: number) => `${Math.floor(m / 60)}h ${m % 60}m`;

const Reports: React.FC = () => {
  const max = Math.max(...weeklyUsage.map((d) => d.minutes));
  const total = weeklyUsage.reduce((a, d) => a + d.minutes, 0);
  const avg = Math.round(total / weeklyUsage.length);
  const totalCat = categoryBreakdown.reduce((a, c) => a + c.minutes, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">Weekly Report</h1>
        <p className="text-slate-500 dark:text-slate-400">A calm overview of this week's activity.</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { l: 'Total this week', v: fmt(total) },
          { l: 'Daily average', v: fmt(avg) },
          { l: 'Busiest day', v: weeklyUsage.reduce((a, b) => (b.minutes > a.minutes ? b : a)).day },
        ].map((s) => (
          <div key={s.l} className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
            <p className="text-lg font-semibold text-slate-800 dark:text-white">{s.v}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
        <h3 className="mb-4 font-semibold text-slate-800 dark:text-white">Screen time (7 days)</h3>
        <div className="flex h-48 items-end justify-between gap-2">
          {weeklyUsage.map((d) => (
            <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-[#4A90E2] to-[#7FB069] transition-all duration-700 hover:opacity-80"
                  style={{ height: `${(d.minutes / max) * 100}%` }}
                  title={fmt(d.minutes)}
                />
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
        <h3 className="mb-4 font-semibold text-slate-800 dark:text-white">By category</h3>
        <div className="space-y-4">
          {categoryBreakdown.map((c) => (
            <div key={c.name}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-200">{c.name}</span>
                <span className="text-slate-500 dark:text-slate-400">{fmt(c.minutes)}</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${(c.minutes / totalCat) * 100}%`, background: c.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
