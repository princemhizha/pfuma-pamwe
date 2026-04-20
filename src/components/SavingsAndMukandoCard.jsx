import { motion } from 'framer-motion';
import { Target, Users, Zap, Calendar, ChevronRight, TrendingUp, Plus } from 'lucide-react';

/* ─────────────────────────────────────────────
   SavingsAndMukandoCard
   col-span-1 · white card · vaults + group savings
───────────────────────────────────────────── */

/* Mukando group member initials + colours */
const MEMBERS = [
  { initial: 'T', bg: 'bg-emerald-500' },
  { initial: 'F', bg: 'bg-teal-500'    },
  { initial: 'N', bg: 'bg-violet-500'  },
  { initial: 'R', bg: 'bg-orange-500'  },
  { initial: 'C', bg: 'bg-sky-500'     },
  { initial: 'M', bg: 'bg-slate-500'   },
];

/* Smart savings vaults data */
const VAULTS = [
  {
    label:    'School Fees',
    current:  800,
    target:   1_000,
    pct:      80,
    autoTag:  'Auto-funding via EcoCash',
    barFrom:  'from-emerald-500',
    barTo:    'to-teal-500',
    ringBg:   'bg-emerald-50',
    ring:     'border-emerald-100',
    tagBg:    'bg-emerald-100 text-emerald-700',
    numColor: 'text-emerald-700',
  },
];

export default function SavingsAndMukandoCard() {
  return (
    <div className="col-span-1 rounded-3xl bg-white border border-slate-100 p-6 shadow-sm flex flex-col gap-4">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/30">
            <Target size={16} className="text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest">
              Vaults &amp; Circles
            </p>
            <h3 className="text-slate-900 font-bold text-base leading-none mt-0.5">
              Automated Wealth
            </h3>
          </div>
        </div>
        <button className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-all active:scale-95">
          <Plus size={14} strokeWidth={2.5} />
        </button>
      </div>

      {/* ── Smart Savings Vault ── */}
      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
        {/* Section eyebrow */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <div className="w-1 h-3 rounded-full bg-emerald-500" />
          <p className="text-emerald-700 text-[10px] font-bold uppercase tracking-widest">
            Smart Savings Vault
          </p>
        </div>

        {VAULTS.map(({ label, current, target, pct, autoTag, barFrom, barTo, tagBg, numColor }) => (
          <div key={label}>
            {/* Name + amounts */}
            <div className="flex items-end justify-between mb-2">
              <p className="text-slate-800 font-bold text-sm">{label}</p>
              <div className="text-right">
                <span className={`text-base font-bold leading-none ${numColor}`}>
                  ${current.toLocaleString('en-US')}
                </span>
                <span className="text-slate-400 text-xs font-medium ml-1">
                  / ${target.toLocaleString('en-US')}
                </span>
              </div>
            </div>

            {/* Progress track */}
            <div className="w-full h-3 rounded-full bg-emerald-200/60 overflow-hidden mb-2.5">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${barFrom} ${barTo} shadow-sm`}
                initial={{ width: '0%' }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            {/* Footer row */}
            <div className="flex items-center justify-between">
              <span className={`flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full ${tagBg}`}>
                <Zap size={9} strokeWidth={3} />
                {autoTag}
              </span>
              <span className={`text-xs font-bold ${numColor}`}>{pct}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Digital Mukando ── */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex-1 flex flex-col gap-3">
        {/* Sub-header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-1 h-3 rounded-full bg-teal-500" />
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                Digital Mukando
              </p>
            </div>
            <p className="text-slate-800 font-bold text-sm leading-none">
              Family Investment Circle
            </p>
          </div>
          <span className="flex items-center gap-1 text-[10px] font-bold text-teal-600 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-full">
            <Users size={10} strokeWidth={2.5} />
            6 Members
          </span>
        </div>

        {/* Member avatar stack + pooled amount */}
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {MEMBERS.map(({ initial, bg }, i) => (
              <div
                key={i}
                className={`w-7 h-7 rounded-full border-2 border-white ${bg} flex items-center justify-center text-[10px] font-bold text-white shadow-sm`}
              >
                {initial}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <TrendingUp size={13} className="text-emerald-500" strokeWidth={2.5} />
            <span className="text-xs font-bold text-emerald-600">$200 / mo pooled</span>
          </div>
        </div>

        {/* Progress bar: payout cycle */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-slate-400 font-medium">Payout cycle progress</span>
            <span className="text-[10px] font-bold text-slate-600">5 / 6 rounds</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-emerald-500"
              initial={{ width: '0%' }}
              animate={{ width: '83%' }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        {/* "Your turn to receive" banner */}
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-900 mt-auto">
          <Calendar size={14} className="text-emerald-400 flex-shrink-0" strokeWidth={2} />
          <div className="min-w-0 flex-1">
            <p className="text-emerald-400 text-[10px] font-bold uppercase tracking-wider leading-none">
              Your Turn to Receive
            </p>
            <p className="text-white text-xs font-bold mt-0.5">May 1, 2026 · $1,200</p>
          </div>
          <button className="text-slate-500 hover:text-white transition-colors active:scale-95">
            <ChevronRight size={14} strokeWidth={2} />
          </button>
        </div>
      </div>

    </div>
  );
}
