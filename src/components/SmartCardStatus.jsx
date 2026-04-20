import { motion } from 'framer-motion';
import { Zap, Nfc, Wifi, ShieldCheck } from 'lucide-react';

/* ─────────────────────────────────────────────
   SmartCardStatus
   col-span-1  |  middle row  |  pitch centrepiece
   Demonstrates ATM / card interoperability
───────────────────────────────────────────── */
export default function SmartCardStatus() {
  return (
    <div className="col-span-1 rounded-3xl bg-white border border-slate-100 shadow-sm p-6 flex flex-col justify-between overflow-hidden relative">

      {/* ── Section label ── */}
      <div className="flex items-center justify-between mb-5 relative z-10">
        <div>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest">
            Card Interoperability
          </p>
          <h3 className="text-slate-900 font-bold text-base mt-0.5">
            Smart Card Status
          </h3>
        </div>
        <span className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-600 text-xs font-semibold px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Ready
        </span>
      </div>

      {/* ── Physical card representation ── */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl overflow-hidden mb-5"
        style={{ aspectRatio: '1.586 / 1' }} /* ISO 7810 ID-1 ratio */
      >
        {/* Card body */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950" />

        {/* Glow blobs */}
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-teal-500/15 blur-2xl pointer-events-none" />

        {/* Decorative circuit rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 rounded-full border border-white/5 pointer-events-none" />

        {/* Card content */}
        <div className="absolute inset-0 p-5 flex flex-col justify-between">
          {/* Top row */}
          <div className="flex items-start justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
                <Zap size={13} className="text-slate-900" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-white text-xs font-bold leading-none">Pfuma</p>
                <p className="text-emerald-400 text-[9px] font-medium mt-0.5">Pamwe</p>
              </div>
            </div>
            {/* NFC icon */}
            <Nfc size={18} className="text-white/40" strokeWidth={1.5} />
          </div>

          {/* EMV chip */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-7 rounded-md bg-gradient-to-br from-amber-300 to-yellow-500 shadow-sm flex items-center justify-center overflow-hidden">
              <div className="grid grid-cols-3 gap-px w-full h-full p-0.5 opacity-60">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-amber-800/40 rounded-[1px]" />
                ))}
              </div>
            </div>
            <Wifi size={14} className="text-white/30 rotate-90" strokeWidth={1.5} />
          </div>

          {/* Card number */}
          <div>
            <p className="text-white/30 font-mono text-xs tracking-[0.2em] mb-2">
              5261  ••••  ••••  4892
            </p>
            {/* Bottom row */}
            <div className="flex items-end justify-between">
              <div>
                <p className="text-white/30 text-[8px] uppercase tracking-widest mb-0.5">Card Holder</p>
                <p className="text-white/80 text-xs font-semibold tracking-wide">TINO MOYO</p>
              </div>
              <div className="text-right">
                <p className="text-white/30 text-[8px] uppercase tracking-widest mb-0.5">Expires</p>
                <p className="text-white/80 text-xs font-semibold">12 / 28</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Status callouts ── */}
      <div className="flex flex-col gap-2.5 relative z-10">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50 border border-emerald-100">
          <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center flex-shrink-0 shadow-md shadow-emerald-500/25">
            <ShieldCheck size={15} className="text-white" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <p className="text-emerald-800 text-xs font-bold leading-none">
              Pfuma Pamwe Smart Card Ready
            </p>
            <p className="text-emerald-600 text-xs mt-0.5 truncate">
              Linked to Super Account &amp; 5 Wallets
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 text-center">
            <p className="text-slate-400 text-[10px] uppercase tracking-wider">ATM Networks</p>
            <p className="text-slate-800 text-sm font-bold mt-0.5">NMB</p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 text-center">
            <p className="text-slate-400 text-[10px] uppercase tracking-wider">POS Supported</p>
            <p className="text-slate-800 text-sm font-bold mt-0.5">All ZimSwitch</p>
          </div>
        </div>
      </div>
    </div>
  );
}
