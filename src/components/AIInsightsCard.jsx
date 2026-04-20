import { Sparkles, ChevronRight, BrainCircuit } from 'lucide-react';

/* ─────────────────────────────────────────────
   AIInsightsCard
   col-span-1 · white card · AI alerts mini-feed
───────────────────────────────────────────── */
const alerts = [
  {
    id: 1,
    type: 'Optimization',
    typeBg: 'bg-emerald-100 text-emerald-700',
    dotBg: 'bg-emerald-500',
    emoji: '💡',
    message: 'Using Innbucks for your next ZESA token will save you $1.20.',
    time: 'Just now',
    rowBg: 'bg-emerald-50/60 hover:bg-emerald-50 border-emerald-100',
  },
  {
    id: 2,
    type: 'Insight',
    typeBg: 'bg-sky-100 text-sky-700',
    dotBg: 'bg-sky-500',
    emoji: '📈',
    message: 'Your grocery spending across all wallets is up 15% this week.',
    time: '2h ago',
    rowBg: 'bg-sky-50/60 hover:bg-sky-50 border-sky-100',
  },
  {
    id: 3,
    type: 'Security',
    typeBg: 'bg-violet-100 text-violet-700',
    dotBg: 'bg-violet-500',
    emoji: '🛡️',
    message: 'Active tokenization. No anomalies detected across 5 wallets.',
    time: '5h ago',
    rowBg: 'bg-violet-50/60 hover:bg-violet-50 border-violet-100',
  },
];

export default function AIInsightsCard() {
  return (
    <div className="col-span-1 rounded-3xl bg-white border border-slate-100 p-6 shadow-sm flex flex-col">

      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Sparkles size={16} className="text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest">
              Gemini AI
            </p>
            <h3 className="text-slate-900 font-bold text-base leading-none mt-0.5">
              AI Financial Assistant
            </h3>
          </div>
        </div>
        <span className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-600 text-xs font-semibold px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </span>
      </div>

      {/* ── Alert feed ── */}
      <div className="flex flex-col gap-2.5 flex-1">
        {alerts.map(({ id, type, typeBg, dotBg, emoji, message, time, rowBg }) => (
          <button
            key={id}
            className={`w-full text-left flex items-start gap-3 p-3.5 rounded-2xl border transition-all cursor-pointer group ${rowBg}`}
          >
            {/* Left accent dot */}
            <div className={`w-1 self-stretch rounded-full flex-shrink-0 ${dotBg}`} />

            {/* Emoji */}
            <span className="text-base leading-none flex-shrink-0 mt-0.5">{emoji}</span>

            {/* Body */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${typeBg}`}>
                  {type}
                </span>
                <span className="text-slate-400 text-[10px] font-medium">{time}</span>
              </div>
              <p className="text-slate-700 text-xs font-medium leading-relaxed">
                {message}
              </p>
            </div>

            <ChevronRight
              size={13}
              className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition-all flex-shrink-0 mt-1"
              strokeWidth={2}
            />
          </button>
        ))}
      </div>

      {/* ── Footer CTA ── */}
      <button className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl text-xs font-semibold text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 border border-transparent hover:border-emerald-100 transition-all active:scale-95">
        <BrainCircuit size={13} strokeWidth={2.5} />
        View all AI insights
        <ChevronRight size={12} strokeWidth={2.5} />
      </button>

    </div>
  );
}
