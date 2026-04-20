import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Zap, ArrowRight } from 'lucide-react';

/* ─────────────────────────────────────────────
   Shared entrance variants
───────────────────────────────────────────── */
const cardIn = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ─────────────────────────────────────────────
   Spending by wallet ─ Horizontal bar chart
───────────────────────────────────────────── */
const spendingData = [
  { wallet: 'EcoCash',    amount: 840,  pct: 38, color: 'bg-emerald-500', glow: 'shadow-emerald-500/30' },
  { wallet: 'Innbucks',   amount: 520,  pct: 24, color: 'bg-teal-500',    glow: 'shadow-teal-500/30' },
  { wallet: 'Mastercard', amount: 460,  pct: 21, color: 'bg-slate-600',   glow: 'shadow-slate-600/30' },
  { wallet: 'Omari',      amount: 210,  pct: 10, color: 'bg-violet-500',  glow: 'shadow-violet-500/30' },
  { wallet: 'OneMoney',   amount: 130,  pct: 6,  color: 'bg-orange-500',  glow: 'shadow-orange-500/30' },
];

function SpendingByWallet() {
  return (
    <motion.div
      custom={0} variants={cardIn} initial="hidden" animate="visible"
      className="rounded-3xl bg-white border border-slate-100 shadow-sm p-6 col-span-2"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-slate-900">Spending by Wallet</h3>
          <p className="text-slate-400 text-xs mt-0.5">July 2025 · Total: $2,160</p>
        </div>
        <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">This Month</span>
      </div>

      <div className="flex flex-col gap-4">
        {spendingData.map((d, i) => (
          <div key={d.wallet} className="flex items-center gap-4">
            <p className="text-sm font-semibold text-slate-700 w-24 flex-shrink-0">{d.wallet}</p>
            <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${d.color} shadow-md ${d.glow}`}
                initial={{ width: '0%' }}
                animate={{ width: `${d.pct}%` }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="flex items-center justify-between w-24 flex-shrink-0">
              <span className="text-sm font-bold text-slate-800">${d.amount}</span>
              <span className="text-xs text-slate-400">{d.pct}%</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Fees saved via Smart Routing ─ Ring + stat
───────────────────────────────────────────── */
const CIRCUMFERENCE = 2 * Math.PI * 52; // r=52

function RingChart({ pct, color, children }) {
  const offset = CIRCUMFERENCE * (1 - pct / 100);
  return (
    <div className="relative w-32 h-32 flex-shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="52" fill="none" stroke="#f1f5f9" strokeWidth="10" />
        <motion.circle
          cx="60" cy="60" r="52" fill="none"
          stroke={color} strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          initial={{ strokeDashoffset: CIRCUMFERENCE }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        {children}
      </div>
    </div>
  );
}

function FeesSaved() {
  return (
    <motion.div
      custom={1} variants={cardIn} initial="hidden" animate="visible"
      className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 flex flex-col justify-between shadow-xl shadow-slate-900/20"
    >
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Zap size={14} className="text-emerald-400" strokeWidth={2.5} />
          <p className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">Smart Routing</p>
        </div>
        <h3 className="text-white font-bold text-base">Fees Saved</h3>
        <p className="text-slate-500 text-xs mt-0.5">via AI payment routing</p>
      </div>

      <div className="flex items-center justify-center py-4">
        <RingChart pct={74} color="#10b981">
          <span className="text-2xl font-bold text-white">74%</span>
          <span className="text-emerald-400 text-[10px] font-semibold">savings</span>
        </RingChart>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-800/60 rounded-2xl p-3">
          <p className="text-slate-500 text-xs">Fees Saved</p>
          <p className="text-white text-lg font-bold mt-0.5">$18.40</p>
        </div>
        <div className="bg-slate-800/60 rounded-2xl p-3">
          <p className="text-slate-500 text-xs">Routed Txns</p>
          <p className="text-white text-lg font-bold mt-0.5">42</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Cash Flow ─ Simplified bar chart (7 days)
───────────────────────────────────────────── */
const cashFlow = [
  { day: 'Mon', inflow: 0,    outflow: 84  },
  { day: 'Tue', inflow: 2400, outflow: 50  },
  { day: 'Wed', inflow: 0,    outflow: 200 },
  { day: 'Thu', inflow: 0,    outflow: 12  },
  { day: 'Fri', inflow: 500,  outflow: 100 },
  { day: 'Sat', inflow: 0,    outflow: 210 },
  { day: 'Sun', inflow: 650,  outflow: 29  },
];
const MAX_FLOW = 2400;

function CashFlow() {
  const netInflow  = cashFlow.reduce((s, d) => s + d.inflow, 0);
  const netOutflow = cashFlow.reduce((s, d) => s + d.outflow, 0);

  return (
    <motion.div
      custom={2} variants={cardIn} initial="hidden" animate="visible"
      className="rounded-3xl bg-white border border-slate-100 shadow-sm p-6 col-span-2"
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-base font-bold text-slate-900">Cash Flow</h3>
          <p className="text-slate-400 text-xs mt-0.5">Last 7 days · all wallets</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 font-semibold text-emerald-600">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 inline-block" />
            Inflow
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-slate-500">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-300 inline-block" />
            Outflow
          </span>
        </div>
      </div>

      {/* Bars */}
      <div className="flex items-end justify-between gap-3 h-40 mb-4">
        {cashFlow.map((d, i) => (
          <div key={d.day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
            <div className="w-full flex items-end justify-center gap-1 flex-1">
              {/* Inflow bar */}
              <motion.div
                className="flex-1 rounded-t-lg bg-emerald-500"
                initial={{ height: 0 }}
                animate={{ height: `${(d.inflow / MAX_FLOW) * 100}%` }}
                transition={{ duration: 0.7, delay: 0.4 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                style={{ minHeight: d.inflow > 0 ? '4px' : '0' }}
              />
              {/* Outflow bar */}
              <motion.div
                className="flex-1 rounded-t-lg bg-slate-200"
                initial={{ height: 0 }}
                animate={{ height: `${(d.outflow / MAX_FLOW) * 100}%` }}
                transition={{ duration: 0.7, delay: 0.45 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                style={{ minHeight: '4px' }}
              />
            </div>
            <span className="text-[10px] text-slate-400 font-medium">{d.day}</span>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
        <div>
          <p className="text-xs text-slate-400">Total Inflow</p>
          <p className="text-base font-bold text-emerald-600 mt-0.5 flex items-center gap-1">
            <TrendingUp size={14} />${netInflow.toLocaleString('en-US')}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Total Outflow</p>
          <p className="text-base font-bold text-slate-700 mt-0.5 flex items-center gap-1">
            <TrendingDown size={14} />${netOutflow.toLocaleString('en-US')}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-400">Net Balance</p>
          <p className={`text-base font-bold mt-0.5 ${netInflow - netOutflow >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
            {netInflow - netOutflow >= 0 ? '+' : ''}${(netInflow - netOutflow).toLocaleString('en-US')}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   KPI stat cards (top row)
───────────────────────────────────────────── */
const kpis = [
  { label: 'Total Spent (July)',  value: '$2,160', sub: '+12% vs June',  positive: false, color: 'text-slate-900' },
  { label: 'Total Received',      value: '$3,550', sub: '+28% vs June',  positive: true,  color: 'text-emerald-600' },
  { label: 'Smart Routes Active', value: '4 / 4',  sub: 'All rules live', positive: true, color: 'text-teal-600' },
  { label: 'Avg Txn per Day',     value: '3.1',    sub: 'Last 30 days',  positive: null,  color: 'text-violet-600' },
];

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function AnalyticsPage() {
  return (
    <motion.div
      className="max-w-7xl mx-auto p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Analytics</h2>
          <p className="text-slate-500 text-sm mt-1">Financial insights across all connected wallets</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all hover:shadow-md">
          Full Report <ArrowRight size={14} />
        </button>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            custom={i} variants={cardIn} initial="hidden" animate="visible"
            className="rounded-2xl bg-white border border-slate-100 shadow-sm p-5 hover:shadow-md transition-all"
          >
            <p className="text-xs text-slate-400 font-medium">{k.label}</p>
            <p className={`text-2xl font-bold mt-2 ${k.color}`}>{k.value}</p>
            <p className={`text-xs mt-1 font-medium ${k.positive === true ? 'text-emerald-500' : k.positive === false ? 'text-red-400' : 'text-slate-400'}`}>
              {k.sub}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Main charts grid */}
      <div className="grid grid-cols-3 gap-6">
        <SpendingByWallet />
        <FeesSaved />
        <CashFlow />
      </div>
    </motion.div>
  );
}
