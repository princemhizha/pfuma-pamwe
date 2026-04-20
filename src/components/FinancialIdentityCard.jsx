import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Zap, ArrowRight, Award, CheckCircle2 } from 'lucide-react';

/* ─────────────────────────────────────────────
   FinancialIdentityCard
   col-span-1 · dark slate card · credit score + loan CTA
───────────────────────────────────────────── */
const SCORE     = 785;
const MAX_SCORE = 850;
const RADIUS    = 42;
const CIRCUM    = 2 * Math.PI * RADIUS;

/* Score sub-metrics */
const METRICS = [
  { label: 'Payment History', pct: 95 },
  { label: 'Wallet Activity',  pct: 88 },
  { label: 'Balance Ratio',    pct: 72 },
];

/* Score band label */
function scoreBand(score) {
  if (score >= 800) return { label: 'Exceptional', color: 'text-emerald-400' };
  if (score >= 740) return { label: 'Excellent',   color: 'text-emerald-400' };
  if (score >= 670) return { label: 'Good',         color: 'text-teal-400'   };
  return               { label: 'Fair',             color: 'text-amber-400'  };
}

export default function FinancialIdentityCard() {
  const pct    = SCORE / MAX_SCORE;
  const offset = CIRCUM * (1 - pct);
  const band   = scoreBand(SCORE);

  return (
    <div className="col-span-1 rounded-3xl bg-slate-900 p-6 shadow-xl flex flex-col gap-5 relative overflow-hidden">

      {/* ── Ambient glow blobs ── */}
      <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-emerald-500/12 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-8 w-36 h-36 rounded-full bg-teal-500/10 blur-2xl pointer-events-none" />

      {/* ── Header ── */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
            <ShieldCheck size={16} className="text-emerald-400" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-emerald-400/70 text-xs font-semibold uppercase tracking-widest">
              Pfuma Advance
            </p>
            <h3 className="text-white font-bold text-base leading-none mt-0.5">
              Unified Financial Identity
            </h3>
          </div>
        </div>
      </div>

      {/* ── Score section ── */}
      <div className="flex items-center gap-5 relative z-10">

        {/* SVG arc ring */}
        <div className="relative w-[88px] h-[88px] flex-shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Track */}
            <circle cx="50" cy="50" r={RADIUS} fill="none" stroke="#1e293b" strokeWidth="9" />
            {/* Filled arc */}
            <motion.circle
              cx="50" cy="50" r={RADIUS}
              fill="none"
              stroke="#10b981"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={CIRCUM}
              initial={{ strokeDashoffset: CIRCUM }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          {/* Centre label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-white text-xl font-bold leading-none">{SCORE}</span>
            <span className="text-slate-500 text-[10px] font-medium mt-0.5">/ {MAX_SCORE}</span>
          </div>
        </div>

        {/* Sub-metrics */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <span className={`font-bold text-sm ${band.color}`}>{band.label}</span>
            <TrendingUp size={13} className={band.color} strokeWidth={2.5} />
          </div>
          <p className="text-slate-500 text-[10px] font-medium mb-2.5 uppercase tracking-wider">
            Wallet Trust Score
          </p>
          <div className="flex flex-col gap-2">
            {METRICS.map(({ label, pct: metricPct }) => (
              <div key={label} className="flex items-center gap-2">
                <p className="text-slate-500 text-[10px] w-[88px] flex-shrink-0 leading-none">{label}</p>
                <div className="flex-1 h-1.5 rounded-full bg-slate-700/80 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-emerald-500"
                    initial={{ width: '0%' }}
                    animate={{ width: `${metricPct}%` }}
                    transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                <span className="text-slate-500 text-[10px] w-7 text-right font-medium">
                  {metricPct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Pre-approved loan offer CTA ── */}
      <motion.div
        className="relative z-10 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 flex flex-col gap-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.65, ease: 'easeOut' }}
      >
        {/* Offer header row */}
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/20 px-2.5 py-0.5 rounded-full mb-2">
              <Award size={9} strokeWidth={3} />
              PRE-APPROVED
            </span>
            <p className="text-white font-bold text-sm leading-none">ZB Micro-Loan</p>
            <p className="text-slate-400 text-xs mt-1 flex items-center gap-1.5">
              <CheckCircle2 size={10} className="text-emerald-500" strokeWidth={2.5} />
              3.78% interest · 30-day term
            </p>
          </div>
          <div className="text-right">
            <p className="text-emerald-400 text-3xl font-bold leading-none tracking-tight">$500</p>
            <p className="text-slate-500 text-[10px] mt-1 font-medium">available now</p>
          </div>
        </div>

        {/* CTA button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500 text-slate-900 text-xs font-bold shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition-all active:brightness-95"
        >
          <Zap size={13} strokeWidth={2.5} />
          Instantly Fund Super Account
          <ArrowRight size={13} strokeWidth={2.5} />
        </motion.button>
      </motion.div>

    </div>
  );
}
