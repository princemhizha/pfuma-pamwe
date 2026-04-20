import { TrendingUp, Eye, EyeOff, Layers } from 'lucide-react';
import { useState } from 'react';

const walletBreakdown = [
  { name: 'EcoCash',    amount: 1_240.50, color: 'bg-emerald-400' },
  { name: 'Innbucks',   amount:   890.00, color: 'bg-teal-400'   },
  { name: 'Omari',      amount:   320.00, color: 'bg-violet-400' },
  { name: 'OneMoney',   amount:   155.25, color: 'bg-orange-400' },
  { name: 'Mastercard', amount: 3_580.00, color: 'bg-slate-400'  },
];

const total = walletBreakdown.reduce((s, w) => s + w.amount, 0);

export default function HeroBalance() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="col-span-2 h-[280px] rounded-3xl bg-slate-900 p-8 flex flex-col justify-between relative overflow-hidden">
      {/* Decorative glow blobs */}
      <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-40 h-40 rounded-full bg-teal-500/10 blur-2xl pointer-events-none" />

      {/* Top row */}
      <div className="flex items-start justify-between relative">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Layers size={13} className="text-emerald-400" strokeWidth={2.5} />
            <p className="text-emerald-400 text-xs font-semibold uppercase tracking-widest">
              Unified Balance · 5 Wallets Aggregated
            </p>
          </div>
          <p className="text-slate-400 text-sm font-medium tracking-wide">
            Total Combined Balance
          </p>
          <div className="flex items-end gap-3 mt-2">
            <h2 className="text-5xl font-bold text-white tracking-tight leading-none">
              {visible ? (
                <>
                  <span className="text-emerald-400 text-3xl font-semibold mr-1 align-top mt-2 inline-block">
                    USD
                  </span>
                  {total.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </>
              ) : (
                <span className="tracking-[0.4em] text-slate-600">
                  ••••••••
                </span>
              )}
            </h2>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <div className="flex items-center gap-1 bg-emerald-500/15 text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-full">
              <TrendingUp size={11} strokeWidth={2.5} />
              +4.2% this week
            </div>
            <div className="flex items-center gap-1 bg-slate-700/60 text-slate-400 text-xs font-medium px-2.5 py-1 rounded-full">
              EcoCash · Innbucks · Omari · OneMoney · Mastercard
            </div>
          </div>
        </div>
        <button
          onClick={() => setVisible((v) => !v)}
          className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
        >
          {visible ? <Eye size={15} /> : <EyeOff size={15} />}
        </button>
      </div>

      {/* Wallet breakdown bar */}
      <div className="relative">
        <div className="flex w-full h-1.5 rounded-full overflow-hidden gap-0.5 mb-4">
          {walletBreakdown.map((w) => (
            <div
              key={w.name}
              className={`${w.color} h-full rounded-full transition-all`}
              style={{ width: `${(w.amount / total) * 100}%` }}
            />
          ))}
        </div>
        <div className="flex items-center gap-6">
          {walletBreakdown.map((w) => (
            <div key={w.name} className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${w.color}`} />
              <span className="text-slate-400 text-xs">{w.name}</span>
              <span className="text-white text-xs font-semibold">
                {visible
                  ? `$${w.amount.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                    })}`
                  : '••••'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
