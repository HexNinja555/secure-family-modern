import React from 'react';
import { ShieldCheck, Lock, RefreshCw, Fingerprint, ServerCog, EyeOff } from 'lucide-react';

const items = [
  { icon: ShieldCheck, title: 'Verified secure boot', desc: 'Hardware-backed boot chain blocks tampered firmware before it loads.' },
  { icon: Lock, title: 'AES-256 at rest', desc: 'All on-device and portal data is encrypted with industry-standard keys.' },
  { icon: ServerCog, title: 'TLS 1.3 + pinning', desc: 'Every connection is mutually verified with certificate pinning.' },
  { icon: Fingerprint, title: 'No default passwords', desc: 'Unique credentials provisioned per device — nothing shared, ever.' },
  { icon: RefreshCw, title: 'Staged OTA updates', desc: 'Signed over-the-air updates roll out safely and can be paused.' },
  { icon: EyeOff, title: 'Tamper detection', desc: 'Monitors 15+ bypass vectors and alerts you the moment something changes.' },
];

const Security: React.FC = () => (
  <section className="mx-auto max-w-6xl px-5 py-16">
    <div className="text-center">
      <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Security you never have to think about</h2>
      <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-300">
        Penetration-test ready, built on Android Enterprise Device Owner with OWASP Mobile Top 10 mitigations.
      </p>
    </div>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <div key={i.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-md dark:bg-slate-800 dark:ring-slate-700">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7FB069]/15">
            <i.icon className="h-5 w-5 text-[#5d8a4a]" />
          </div>
          <h3 className="mt-4 font-semibold text-slate-800 dark:text-white">{i.title}</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{i.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Security;
