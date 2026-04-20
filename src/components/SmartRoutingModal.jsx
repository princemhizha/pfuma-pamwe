import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Fuel, Wifi, MapPin, ArrowRight, SlidersHorizontal, Check } from 'lucide-react';

/* ─────────────────────────────────────────────
   Constants
───────────────────────────────────────────── */
const WALLETS = ['EcoCash', 'Innbucks', 'Omari', 'OneMoney', 'Mastercard'];

const CATEGORIES = [
  { key: 'retail', label: 'Retail (POS)',    icon: ShoppingCart, color: 'bg-emerald-100 text-emerald-700' },
  { key: 'fuel',   label: 'Fuel Stations',   icon: Fuel,         color: 'bg-orange-100 text-orange-700'  },
  { key: 'online', label: 'Online & USSD',   icon: Wifi,         color: 'bg-sky-100 text-sky-700'        },
  { key: 'atm',    label: 'ATM Withdrawals', icon: MapPin,       color: 'bg-violet-100 text-violet-700'  },
];

const SLOT_LABELS = ['1st Choice', '2nd Choice', '3rd Choice', '4th Choice'];
const SLOT_SUB    = ['Primary',    'Fallback 1', 'Fallback 2', 'Fallback 3'];

/* ─────────────────────────────────────────────
   Styled select
───────────────────────────────────────────── */
function WalletSelect({ value, onChange, slotIndex, categoryKey }) {
  const id = `${categoryKey}-slot-${slotIndex}`;
  return (
    <div className="flex flex-col gap-1 flex-1 min-w-0">
      {/* Slot label – only on first row, handled by column header */}
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            w-full appearance-none pl-3 pr-7 py-2.5
            rounded-xl border-2 border-slate-200 bg-slate-50
            text-sm font-medium text-slate-800
            focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:bg-white
            hover:border-slate-300 hover:bg-white
            transition-all cursor-pointer
          "
        >
          {WALLETS.map((w) => (
            <option key={w} value={w}>{w}</option>
          ))}
        </select>
        {/* Custom chevron */}
        <svg
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
          width="12" height="12" viewBox="0 0 12 12" fill="none"
        >
          <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Modal
───────────────────────────────────────────── */
export default function SmartRoutingModal({ isOpen, prefs, onSave, onClose }) {
  /* Local draft state — only committed on "Save" */
  const [draft, setDraft] = useState(() => structuredClone(prefs));
  const [saved, setSaved]  = useState(false);

  /* Re-sync draft whenever modal opens with fresh prefs */
  useEffect(() => {
    if (isOpen) {
      setDraft(structuredClone(prefs));
      setSaved(false);
    }
  }, [isOpen, prefs]);

  /* Escape key closes modal */
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const handleSlotChange = useCallback((categoryKey, slotIndex, walletName) => {
    setDraft((prev) => {
      const next = { ...prev, [categoryKey]: [...prev[categoryKey]] };
      next[categoryKey][slotIndex] = walletName;
      return next;
    });
  }, []);

  const handleSave = () => {
    onSave(draft);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        /* ── Backdrop ── */
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleOverlayClick}
        >
          {/* ── Modal container ── */}
          <motion.div
            className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1,    y: 0  }}
            exit={{    opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* ── Header ── */}
            <div className="flex items-start justify-between px-8 pt-8 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                  <SlidersHorizontal size={18} className="text-white" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 leading-none">Smart Routing Preferences</h2>
                  <p className="text-slate-400 text-xs mt-1">
                    Set up to 4 fallback wallets per payment category. Pfuma Pamwe routes automatically.
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-all active:scale-95"
              >
                <X size={16} strokeWidth={2} />
              </button>
            </div>

            {/* ── Column headers ── */}
            <div className="px-8 pt-5 pb-2">
              <div className="flex items-center gap-3">
                {/* Category label space */}
                <div className="w-40 flex-shrink-0" />
                {SLOT_LABELS.map((label, i) => (
                  <div key={label} className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="flex-1 text-center">
                      <p className="text-xs font-bold text-slate-700">{label}</p>
                      <p className={`text-[10px] font-semibold mt-0.5 ${i === 0 ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {SLOT_SUB[i]}
                      </p>
                    </div>
                    {/* Arrow between columns — not after last */}
                    {i < SLOT_LABELS.length - 1 && (
                      <ArrowRight size={13} className="text-slate-300 flex-shrink-0" strokeWidth={2} />
                    )}
                  </div>
                ))}
              </div>
              {/* Fallback chain label */}
              <div className="flex items-center gap-3 mt-2 mb-1">
                <div className="w-40 flex-shrink-0" />
                <p className="text-[10px] text-slate-400 font-medium italic">
                  If primary wallet has insufficient balance, fallback chain activates left→right automatically
                </p>
              </div>
            </div>

            {/* ── Category rows ── */}
            <div className="px-8 pb-6 flex flex-col gap-3">
              {CATEGORIES.map(({ key, label, icon: Icon, color }, rowIndex) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: rowIndex * 0.06, ease: 'easeOut' }}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50/80 border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all"
                >
                  {/* Category label */}
                  <div className="w-40 flex-shrink-0 flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                      <Icon size={15} strokeWidth={2.5} />
                    </div>
                    <p className="text-sm font-semibold text-slate-800 leading-tight">{label}</p>
                  </div>

                  {/* 4 selects with arrows */}
                  {draft[key].map((wallet, slotIndex) => (
                    <div key={slotIndex} className="flex items-center gap-3 flex-1 min-w-0">
                      <WalletSelect
                        value={wallet}
                        categoryKey={key}
                        slotIndex={slotIndex}
                        onChange={(val) => handleSlotChange(key, slotIndex, val)}
                      />
                      {slotIndex < 3 && (
                        <div className="flex flex-col items-center gap-0.5 flex-shrink-0">
                          <ArrowRight size={14} className="text-slate-300" strokeWidth={2} />
                          <span className="text-[9px] text-slate-300 font-medium leading-none">or</span>
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>

            {/* ── Info strip ── */}
            <div className="px-8 pb-6">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-100">
                <div className="w-1 h-8 rounded-full bg-emerald-500 flex-shrink-0" />
                <p className="text-xs text-emerald-700 font-medium leading-relaxed">
                  <span className="font-bold">Smart Routing saves an avg. $0.45 per transaction</span> by selecting the wallet with the lowest network fee for each merchant category.
                </p>
              </div>
            </div>

            {/* ── Footer actions ── */}
            <div className="flex items-center justify-between px-8 py-6 border-t border-slate-100 bg-slate-50/60">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:text-slate-700 hover:bg-slate-200 transition-all active:scale-95"
              >
                Cancel
              </button>
              <motion.button
                onClick={handleSave}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg ${
                  saved
                    ? 'bg-emerald-400 text-white shadow-emerald-400/30'
                    : 'bg-emerald-500 text-white shadow-emerald-500/25 hover:bg-emerald-400 hover:shadow-emerald-400/30'
                }`}
              >
                {saved ? (
                  <>
                    <Check size={15} strokeWidth={2.5} />
                    Saved!
                  </>
                ) : (
                  <>
                    <SlidersHorizontal size={15} strokeWidth={2.5} />
                    Save Preferences
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
