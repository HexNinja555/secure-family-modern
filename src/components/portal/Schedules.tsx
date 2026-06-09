import React, { useState } from 'react';
import { Moon, Plus, CalendarClock } from 'lucide-react';
import { schedules as seed, Schedule } from '@/lib/data';
import Toggle from './Toggle';

const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const Schedules: React.FC = () => {
  const [list, setList] = useState<Schedule[]>(seed);

  const toggle = (id: string, v: boolean) =>
    setList((p) => p.map((s) => (s.id === id ? { ...s, enabled: v } : s)));

  const toggleDay = (id: string, day: string) =>
    setList((p) =>
      p.map((s) =>
        s.id === id
          ? { ...s, days: s.days.includes(day) ? s.days.filter((d) => d !== day) : [...s.days, day] }
          : s
      )
    );

  const addSchedule = () =>
    setList((p) => [
      ...p,
      { id: 's' + Date.now(), label: 'New Rule', start: '18:00', end: '20:00', days: ['Mon'], enabled: true },
    ]);

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">Schedules & Downtime</h1>
          <p className="text-slate-500 dark:text-slate-400">Plan focus time and quiet hours that work for your family.</p>
        </div>
        <button onClick={addSchedule} className="hidden items-center gap-2 rounded-xl bg-[#4A90E2] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105 sm:flex">
          <Plus className="h-4 w-4" /> New rule
        </button>
      </div>

      <div className="space-y-4">
        {list.map((s) => (
          <div key={s.id} className={`rounded-2xl bg-white p-5 shadow-sm ring-1 transition dark:bg-slate-800 ${s.enabled ? 'ring-[#7FB069]/40' : 'ring-slate-100 dark:ring-slate-700'}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#9B7FE2]/15">
                  {s.label.toLowerCase().includes('bed') ? <Moon className="h-5 w-5 text-[#9B7FE2]" /> : <CalendarClock className="h-5 w-5 text-[#9B7FE2]" />}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-white">{s.label}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{s.start} – {s.end}</p>
                </div>
              </div>
              <Toggle checked={s.enabled} onChange={(v) => toggle(s.id, v)} label={s.label} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {allDays.map((d) => {
                const on = s.days.includes(d);
                return (
                  <button
                    key={d}
                    onClick={() => toggleDay(s.id, d)}
                    className={`h-9 w-9 rounded-full text-xs font-semibold transition ${
                      on ? 'bg-[#4A90E2] text-white shadow-sm' : 'bg-slate-100 text-slate-400 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-400'
                    }`}
                  >
                    {d[0]}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <button onClick={addSchedule} className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 py-3 text-sm font-semibold text-slate-500 transition hover:border-[#4A90E2] hover:text-[#4A90E2] dark:border-slate-700 sm:hidden">
        <Plus className="h-4 w-4" /> New rule
      </button>
    </div>
  );
};

export default Schedules;
