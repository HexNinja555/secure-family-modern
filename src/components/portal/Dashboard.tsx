import React from 'react';
import { Battery, Wifi, WifiOff, Shield, Clock, Smartphone, TrendingUp } from 'lucide-react';
import { devices } from '@/lib/data';

const fmt = (m: number) => `${Math.floor(m / 60)}h ${m % 60}m`;

const Ring: React.FC<{ value: number; max: number }> = ({ value, max }) => {
  const pct = Math.min(100, (value / max) * 100);
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 -rotate-90">
      <circle cx="32" cy="32" r={r} fill="none" stroke="currentColor" strokeWidth="7" className="text-slate-200 dark:text-slate-700" />
      <circle
        cx="32" cy="32" r={r} fill="none" strokeWidth="7" strokeLinecap="round"
        stroke={pct > 85 ? '#E27F9B' : '#7FB069'}
        strokeDasharray={c}
        strokeDashoffset={c - (pct / 100) * c}
        className="transition-all duration-700"
      />
    </svg>
  );
};

const Dashboard: React.FC<{ name?: string }> = ({ name = 'there' }) => {
  const totalToday = devices.reduce((a, d) => a + d.screenTimeToday, 0);
  const cap = name.charAt(0).toUpperCase() + name.slice(1);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">Good afternoon, {cap}</h1>
        <p className="text-slate-500 dark:text-slate-400">Here's how the family is doing today.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { icon: Smartphone, label: 'Devices', value: `${devices.length}`, tint: '#4A90E2' },
          { icon: Clock, label: 'Screen time today', value: fmt(totalToday), tint: '#7FB069' },
          { icon: Shield, label: 'Protection', value: 'Active', tint: '#9B7FE2' },
          { icon: TrendingUp, label: 'Weekly avg', value: '2h 48m', tint: '#E2A04A' },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: s.tint + '22' }}>
              <s.icon className="h-5 w-5" style={{ color: s.tint }} />
            </div>
            <p className="text-xl font-semibold text-slate-800 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-slate-800 dark:text-white">Devices</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {devices.map((d) => (
            <div key={d.id} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md dark:bg-slate-800 dark:ring-slate-700">
              <div className="flex items-center gap-4">
                <img src={d.avatar} alt={d.owner} className="h-14 w-14 rounded-full object-cover ring-2 ring-[#7FB069]/40" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-800 dark:text-white">{d.name}</h3>
                    {d.knox && <Shield className="h-4 w-4 text-[#7FB069]" />}
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{d.model} · {d.os}</p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      {d.online ? <Wifi className="h-3.5 w-3.5 text-[#7FB069]" /> : <WifiOff className="h-3.5 w-3.5 text-slate-400" />}
                      {d.online ? 'Online' : 'Offline'}
                    </span>
                    <span className="flex items-center gap-1"><Battery className="h-3.5 w-3.5" />{d.battery}%</span>
                  </div>
                </div>
                <div className="text-center">
                  <Ring value={d.screenTimeToday} max={d.dailyLimit} />
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{fmt(d.screenTimeToday)} / {fmt(d.dailyLimit)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
