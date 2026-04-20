import { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Zap } from 'lucide-react';

/* ─────────────────────────────────────────────
   Orchestration constants
───────────────────────────────────────────── */
const DURATION = 5; // seconds

const tagline = 'Intelligent Financial Orchestration'.split(' ');

export default function SplashScreen({ onComplete }) {
  const controls = useAnimation();

  useEffect(() => {
    const timer = setTimeout(onComplete, DURATION * 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-slate-900 flex flex-col items-center justify-center overflow-hidden"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* ── Ambient glow blobs ── */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full bg-teal-500/10 blur-[90px] pointer-events-none top-1/3 left-1/2 -translate-x-1/2"
        animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      {/* ── Logo mark ── */}
      <motion.div
        className="relative flex items-center justify-center mb-8"
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {/* Outer glow ring */}
        <motion.div
          className="absolute w-28 h-28 rounded-full border border-emerald-500/30"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.2, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        />
        <motion.div
          className="absolute w-20 h-20 rounded-full border border-emerald-500/50"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.8, 0.3, 0.8] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />

        {/* Icon badge */}
        <motion.div
          className="relative w-16 h-16 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-2xl shadow-emerald-500/50"
          initial={{ rotate: -15, scale: 0.5 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <Zap size={30} className="text-slate-900" strokeWidth={2.5} />
        </motion.div>
      </motion.div>

      {/* ── Wordmark ── */}
      <motion.div
        className="flex flex-col items-center mb-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
      >
        <h1 className="text-4xl font-bold text-white tracking-tight leading-none">
          Pfuma{' '}
          <span className="text-emerald-400">Pamwe</span>
        </h1>
      </motion.div>

      {/* ── Staggered tagline words ── */}
      <div className="flex items-center gap-2 mt-3 mb-14 overflow-hidden">
        {tagline.map((word, i) => (
          <motion.span
            key={i}
            className="text-slate-400 text-sm font-medium tracking-wide"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.75 + i * 0.1, ease: 'easeOut' }}
          >
            {word}
          </motion.span>
        ))}
      </div>

      {/* ── Progress bar ── */}
      <div className="relative w-64">
        {/* Track */}
        <div className="h-0.5 w-full rounded-full bg-slate-700/80 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: DURATION, ease: 'linear' }}
          />
        </div>
        {/* Glowing leading dot */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/80 -mt-px"
          initial={{ left: '0%' }}
          animate={{ left: 'calc(100% - 10px)' }}
          transition={{ duration: DURATION, ease: 'linear' }}
        />
      </div>

      {/* ── Loading label ── */}
      <motion.p
        className="mt-5 text-xs text-slate-600 tracking-widest uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.6, 1] }}
        transition={{ duration: 2, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
      >
        Connecting your wallets…
      </motion.p>

      {/* ── Version badge ── */}
      <motion.div
        className="absolute bottom-8 text-slate-700 text-xs tracking-widest uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        v1.0.0 &nbsp;·&nbsp; Zimbabwe Fintech Suite
      </motion.div>
    </motion.div>
  );
}
