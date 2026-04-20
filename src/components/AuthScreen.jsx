import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Phone, Shield, ArrowRight, Eye, EyeOff, Zap, CheckCircle2 } from 'lucide-react';

/* ─────────────────────────────────────────────
   PIN input — 4 individual boxes
───────────────────────────────────────────── */
function PinInput({ value, onChange }) {
  const refs = [useRef(), useRef(), useRef(), useRef()];

  const handleKey = (e, idx) => {
    if (e.key === 'Backspace') {
      if (value[idx]) {
        const next = value.split('');
        next[idx] = '';
        onChange(next.join(''));
      } else if (idx > 0) {
        refs[idx - 1].current?.focus();
      }
      return;
    }
    if (!/^\d$/.test(e.key)) return;
    const next = value.split('').concat(Array(4).fill('')).slice(0, 4);
    next[idx] = e.key;
    onChange(next.join(''));
    if (idx < 3) refs[idx + 1].current?.focus();
  };

  return (
    <div className="flex gap-3">
      {[0, 1, 2, 3].map((i) => (
        <input
          key={i}
          ref={refs[i]}
          type="password"
          inputMode="numeric"
          maxLength={1}
          value={value[i] || ''}
          onKeyDown={(e) => handleKey(e, i)}
          onChange={() => {}} // controlled via onKeyDown
          className="w-14 h-14 text-center text-2xl font-bold rounded-2xl border-2 border-slate-200 bg-slate-50 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:bg-white transition-all caret-transparent"
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Feature bullets for the left panel
───────────────────────────────────────────── */
const features = [
  'Aggregate EcoCash, Innbucks, Omari & more',
  'AI-powered smart payment routing',
  'Real-time cross-wallet analytics',
  'Zero-fee internal transfers',
];

/* ─────────────────────────────────────────────
   Main AuthScreen
───────────────────────────────────────────── */
export default function AuthScreen({ onLogin }) {
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [showPhone, setShowPhone] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (phone.replace(/\D/g, '').length < 9) {
      setError('Please enter a valid Zimbabwean phone number.');
      return;
    }
    if (pin.length < 4) {
      setError('Please enter your complete 4-digit PIN.');
      return;
    }
    setLoading(true);
    // Simulate auth delay
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    onLogin();
  };

  /* slide-in variants for the right panel */
  const panelVariants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const fieldVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, delay: 0.3 + i * 0.1, ease: 'easeOut' },
    }),
  };

  return (
    <div className="fixed inset-0 flex bg-slate-900 font-sans overflow-hidden">
      {/* ── LEFT ─ Branding Panel ── */}
      <motion.div
        className="w-[52%] relative flex flex-col justify-between p-14 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Decorative blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-500/15 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-teal-500/10 blur-[80px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-emerald-500/10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-emerald-500/8 pointer-events-none" />

        {/* Logo */}
        <motion.div
          className="flex items-center gap-3 relative z-10"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/40">
            <Zap size={20} className="text-slate-900" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-none">Pfuma Pamwe</p>
            <p className="text-emerald-400 text-xs mt-0.5">Zimbabwe Fintech Suite</p>
          </div>
        </motion.div>

        {/* Headline */}
        <div className="relative z-10">
          <motion.h2
            className="text-5xl font-bold text-white leading-[1.1] tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.65, ease: 'easeOut' }}
          >
            One App.<br />
            <span className="text-emerald-400">Every Wallet.</span><br />
            Zero Friction.
          </motion.h2>

          <div className="flex flex-col gap-3">
            {features.map((f, i) => (
              <motion.div
                key={f}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + i * 0.1, duration: 0.4, ease: 'easeOut' }}
              >
                <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" strokeWidth={2.5} />
                <span className="text-slate-300 text-sm">{f}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom trust badge */}
        <motion.div
          className="flex items-center gap-2 relative z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <div className="flex -space-x-2">
            {['TM', 'FK', 'NC'].map((init) => (
              <div key={init} className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 border-2 border-slate-800 flex items-center justify-center">
                <span className="text-white text-[9px] font-bold">{init}</span>
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-xs">Trusted by <span className="text-slate-300 font-semibold">12,400+</span> Zimbabweans</p>
        </motion.div>
      </motion.div>

      {/* ── RIGHT ─ Login Form Panel ── */}
      <motion.div
        className="flex-1 bg-white flex items-center justify-center p-14"
        variants={panelVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="w-full max-w-md">
          {/* Form header */}
          <motion.div className="mb-10" custom={0} variants={fieldVariants} initial="hidden" animate="visible">
            <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back</h3>
            <p className="text-slate-500 text-sm mt-2">Sign in to your Pfuma Pamwe account.</p>
          </motion.div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Phone field */}
            <motion.div custom={1} variants={fieldVariants} initial="hidden" animate="visible">
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                  <Phone size={15} className="text-slate-400" />
                  <span className="text-slate-400 text-sm border-r border-slate-200 pr-3">+263</span>
                </div>
                <input
                  type={showPhone ? 'text' : 'tel'}
                  placeholder="77 123 4567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-24 pr-12 py-3.5 rounded-2xl border-2 border-slate-200 bg-slate-50 text-slate-900 text-sm font-medium placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPhone((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPhone ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </motion.div>

            {/* PIN field */}
            <motion.div custom={2} variants={fieldVariants} initial="hidden" animate="visible">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">
                  <Shield size={12} className="inline mr-1.5 -mt-px" />
                  4-Digit PIN
                </label>
                <button type="button" className="text-xs text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
                  Forgot PIN?
                </button>
              </div>
              <PinInput value={pin} onChange={setPin} />
            </motion.div>

            {/* Error */}
            {error && (
              <motion.p
                className="text-red-500 text-xs bg-red-50 border border-red-100 rounded-xl px-4 py-2.5"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {error}
              </motion.p>
            )}

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              custom={3}
              variants={fieldVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-slate-900 text-white font-semibold text-sm shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <motion.div
                  className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                />
              ) : (
                <>
                  Sign In
                  <ArrowRight size={16} strokeWidth={2.5} />
                </>
              )}
            </motion.button>
          </form>

          {/* Footer */}
          <motion.p
            className="text-center text-xs text-slate-400 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            Protected by 256-bit AES encryption &nbsp;·&nbsp; RBZ Compliant
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
