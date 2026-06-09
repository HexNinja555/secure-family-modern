import React from 'react';
import { Shield, Lock, Wifi, ArrowRight } from 'lucide-react';

const Hero: React.FC<{ onEnter: () => void }> = ({ onEnter }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#eef4fb] to-[#eef5ec] dark:from-slate-900 dark:to-slate-900">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-[#4A90E2] ring-1 ring-[#4A90E2]/20 backdrop-blur dark:bg-slate-800">
            <Shield className="h-3.5 w-3.5" /> Built for families · Made in Australia
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-800 dark:text-white sm:text-5xl">
            A calmer phone your teen loves, <span className="text-[#4A90E2]">peace of mind</span> you keep.
          </h1>
          <p className="mt-4 max-w-md text-lg text-slate-600 dark:text-slate-300">
            Haven pairs a beautiful Android launcher with enterprise-grade controls, so screen time, apps, and contacts stay healthy — without the nagging.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={onEnter} className="flex items-center gap-2 rounded-xl bg-[#4A90E2] px-6 py-3 font-semibold text-white shadow-lg shadow-[#4A90E2]/30 transition hover:brightness-105">
              Open parent portal <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={onEnter} className="rounded-xl bg-white px-6 py-3 font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50 dark:bg-slate-800 dark:text-white dark:ring-slate-700">
              See the launcher
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5"><Lock className="h-4 w-4 text-[#7FB069]" /> AES-256 encryption</span>
            <span className="flex items-center gap-1.5"><Wifi className="h-4 w-4 text-[#7FB069]" /> TLS 1.3 + pinning</span>
            <span className="flex items-center gap-1.5"><Shield className="h-4 w-4 text-[#7FB069]" /> Samsung Knox</span>
          </div>
        </div>
        <div className="relative flex justify-center">
          <img src="https://d64gsuwffb70l.cloudfront.net/6a28274dbc8a6ecceab7f712_1781016620553_0b90a32b.png" alt="Haven launcher" className="w-64 rotate-3 rounded-3xl shadow-2xl transition hover:rotate-0 sm:w-72" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
