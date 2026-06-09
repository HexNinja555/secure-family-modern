import React, { useState } from 'react';
import { Phone, Plus, Trash2, ShieldCheck } from 'lucide-react';
import { contacts as seed, Contact } from '@/lib/data';

const SafeContacts: React.FC = () => {
  const [list, setList] = useState<Contact[]>(seed);
  const [form, setForm] = useState({ name: '', phone: '', relation: 'Family' });
  const [err, setErr] = useState('');

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return setErr('Please add a name.');
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) return setErr('Enter a valid phone number.');
    setList((p) => [...p, { id: 'c' + Date.now(), ...form }]);
    setForm({ name: '', phone: '', relation: 'Family' });
    setErr('');
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">Safe Contacts</h1>
        <p className="text-slate-500 dark:text-slate-400">Only these numbers can call and text the device.</p>
      </div>

      <form onSubmit={add} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
        <div className="grid gap-3 sm:grid-cols-3">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+61 4xx xxx xxx" className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#4A90E2] focus:ring-2 focus:ring-[#4A90E2]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          <select value={form.relation} onChange={(e) => setForm({ ...form, relation: e.target.value })} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#4A90E2] dark:border-slate-700 dark:bg-slate-900 dark:text-white">
            <option>Parent</option><option>Family</option><option>School</option><option>Friend</option>
          </select>
        </div>
        {err && <p className="mt-2 text-sm text-[#c25e7a]">{err}</p>}
        <button type="submit" className="mt-3 flex items-center gap-2 rounded-xl bg-[#7FB069] px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-105">
          <Plus className="h-4 w-4" /> Add contact
        </button>
      </form>

      <div className="grid gap-3 sm:grid-cols-2">
        {list.map((c) => (
          <div key={c.id} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#4A90E2]/15 text-[#4A90E2]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-800 dark:text-white">{c.name}</p>
              <p className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400"><Phone className="h-3.5 w-3.5" />{c.phone}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500 dark:bg-slate-700 dark:text-slate-300">{c.relation}</span>
            <button onClick={() => setList((p) => p.filter((x) => x.id !== c.id))} className="rounded-lg p-2 text-slate-400 transition hover:bg-[#E27F9B]/15 hover:text-[#c25e7a]">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SafeContacts;
