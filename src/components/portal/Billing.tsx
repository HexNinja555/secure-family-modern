import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { plans } from '@/lib/data';

const Billing: React.FC = () => {
  const [annual, setAnnual] = useState(false);
  const [current, setCurrent] = useState('plus');

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-slate-800 dark:text-white">Subscription</h1>
        <p className="text-slate-500 dark:text-slate-400">Simple plans that grow with your family. Cancel anytime.</p>
      </div>

      <div className="flex items-center justify-center gap-3">
        <span className={`text-sm ${!annual ? 'font-semibold text-slate-800 dark:text-white' : 'text-slate-400'}`}>Monthly</span>
        <button onClick={() => setAnnual(!annual)} className={`relative h-7 w-12 rounded-full transition ${annual ? 'bg-[#7FB069]' : 'bg-slate-300'}`}>
          <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${annual ? 'left-6' : 'left-1'}`} />
        </button>
        <span className={`text-sm ${annual ? 'font-semibold text-slate-800 dark:text-white' : 'text-slate-400'}`}>Annual <span className="text-[#7FB069]">−20%</span></span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {plans.map((p) => {
          const price = annual ? Math.round(p.price * 12 * 0.8) : p.price;
          const isCurrent = current === p.id;
          return (
            <div key={p.id} className={`relative flex flex-col rounded-2xl bg-white p-6 shadow-sm transition dark:bg-slate-800 ${p.highlight ? 'ring-2 ring-[#4A90E2]' : 'ring-1 ring-slate-100 dark:ring-slate-700'}`}>
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#4A90E2] px-3 py-1 text-xs font-semibold text-white">
                  <Sparkles className="h-3 w-3" /> Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{p.blurb}</p>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-3xl font-bold text-slate-800 dark:text-white">${price}</span>
                <span className="mb-1 text-sm text-slate-400">/{annual ? 'yr' : 'mo'}</span>
              </div>
              <ul className="mt-5 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <Check className="h-4 w-4 shrink-0 text-[#7FB069]" /> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setCurrent(p.id)}
                disabled={isCurrent}
                className={`mt-6 rounded-xl py-2.5 text-sm font-semibold transition ${
                  isCurrent
                    ? 'cursor-default bg-slate-100 text-slate-400 dark:bg-slate-700'
                    : p.highlight
                    ? 'bg-[#4A90E2] text-white hover:brightness-105'
                    : 'bg-slate-800 text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900'
                }`}
              >
                {isCurrent ? 'Current plan' : 'Choose plan'}
              </button>
            </div>
          );
        })}
      </div>
      <p className="text-center text-xs text-slate-400">Secured by Stripe · TLS 1.3 · No card details stored on our servers.</p>
    </div>
  );
};

export default Billing;
