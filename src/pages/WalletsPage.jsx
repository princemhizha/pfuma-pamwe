import { motion } from 'framer-motion';
import {
  Plus, RefreshCw, Send, ArrowDownLeft,
  Wifi, WifiOff, MoreHorizontal, TrendingUp, TrendingDown,
} from 'lucide-react';

/* ─────────────────────────────────────────────
   Wallet data — EcoCash · Innbucks · Omari ·
   OneMoney · Mastercard
───────────────────────────────────────────── */
const wallets = [
  {
    id: 'ecocash',
    name: 'EcoCash',
    provider: 'Econet Wireless',
    accountNo: '**** 4821',
    balance: 1_240.5,
    change: +3.2,
    connected: true,
    gradient: 'from-emerald-500 to-emerald-700',
    glow: 'shadow-emerald-500/30',
    accent: 'text-emerald-400',
    chip: 'bg-emerald-400/20 text-emerald-300',
    initial: 'E',
    type: 'Mobile Money',
  },
  {
    id: 'innbucks',
    name: 'Innbucks',
    provider: 'Innscor Africa',
    accountNo: '**** 2204',
    balance: 890.0,
    change: +1.5,
    connected: true,
    gradient: 'from-teal-500 to-teal-700',
    glow: 'shadow-teal-500/30',
    accent: 'text-teal-300',
    chip: 'bg-teal-400/20 text-teal-300',
    initial: 'I',
    type: 'Digital Wallet',
  },
  {
    id: 'omari',
    name: 'Omari',
    provider: 'Steward Bank',
    accountNo: '**** 7710',
    balance: 320.0,
    change: +0.8,
    connected: true,
    gradient: 'from-violet-500 to-purple-700',
    glow: 'shadow-violet-500/30',
    accent: 'text-violet-300',
    chip: 'bg-violet-400/20 text-violet-300',
    initial: 'O',
    type: 'Digital Wallet',
  },
  {
    id: 'onemoney',
    name: 'OneMoney',
    provider: 'NetOne',
    accountNo: '**** 3366',
    balance: 155.25,
    change: -0.4,
    connected: false,
    gradient: 'from-orange-500 to-red-600',
    glow: 'shadow-orange-500/30',
    accent: 'text-orange-300',
    chip: 'bg-orange-400/20 text-orange-300',
    initial: 'N',
    type: 'Mobile Money',
  },
  {
    id: 'mastercard',
    name: 'Mastercard',
    provider: 'CBZ Bank',
    accountNo: '**** 9901',
    balance: 3_580.0,
    change: +5.1,
    connected: true,
    gradient: 'from-slate-600 to-slate-900',
    glow: 'shadow-slate-700/30',
    accent: 'text-slate-300',
    chip: 'bg-white/10 text-slate-300',
    initial: 'M',
    type: 'Debit Card',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ── Individual Credit-Card Style UI ── */
function WalletCard({ wallet, index }) {
  const positive = wallet.change >= 0;

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-0 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300"
    >
      {/* Card face */}
      <div className={`bg-gradient-to-br ${wallet.gradient} p-6 relative overflow-hidden min-h-[200px] flex flex-col justify-between`}>
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute -bottom-10 -left-6 w-32 h-32 rounded-full bg-black/10 pointer-events-none" />

        {/* Top row */}
        <div className="flex items-start justify-between relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <span className="text-white font-bold text-base">{wallet.initial}</span>
            </div>
            <div>
              <p className="text-white font-bold text-base leading-none">{wallet.name}</p>
              <p className={`text-xs mt-0.5 ${wallet.accent}`}>{wallet.provider}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${wallet.chip}`}>
              {wallet.connected
                ? <><Wifi size={10} />Connected</>
                : <><WifiOff size={10} />Disconnected</>}
            </span>
            <button className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-white/20 transition-colors">
              <MoreHorizontal size={14} />
            </button>
          </div>
        </div>

        {/* Balance */}
        <div className="relative z-10">
          <p className="text-white/50 text-xs mb-1">{wallet.type} &nbsp;·&nbsp; {wallet.accountNo}</p>
          <p className="text-white text-3xl font-bold tracking-tight">
            ${wallet.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <div className={`flex items-center gap-1 mt-1.5 text-xs font-semibold ${positive ? 'text-emerald-300' : 'text-red-300'}`}>
            {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {positive ? '+' : ''}{wallet.change}% today
          </div>
        </div>
      </div>

      {/* Action strip */}
      <div className="bg-white border border-slate-100 border-t-0 px-4 py-3 flex items-center gap-2">
        <button className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-all hover:shadow-md`}>
          <Send size={12} /> Send
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all hover:shadow-md">
          <ArrowDownLeft size={12} /> Top Up
        </button>
        <button className="flex items-center justify-center w-8 h-8 rounded-xl text-slate-500 bg-slate-100 hover:bg-slate-200 transition-all hover:shadow-md">
          <RefreshCw size={12} />
        </button>
      </div>
    </motion.div>
  );
}

/* ── Page ── */
export default function WalletsPage() {
  const total = wallets.reduce((s, w) => s + w.balance, 0);

  return (
    <motion.div
      className="max-w-7xl mx-auto p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">My Wallets</h2>
          <p className="text-slate-500 text-sm mt-1">
            Total across all wallets:{' '}
            <span className="text-emerald-600 font-bold text-base">
              ${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 text-slate-900 font-semibold text-sm shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition-all"
        >
          <Plus size={16} strokeWidth={2.5} />
          Add Wallet
        </motion.button>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-5 gap-3 mb-8">
        {wallets.map((w, i) => (
          <motion.div
            key={w.id}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="rounded-2xl bg-white border border-slate-100 p-4 flex flex-col gap-1 shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1">
              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${w.gradient} flex items-center justify-center`}>
                <span className="text-white text-xs font-bold">{w.initial}</span>
              </div>
              <span className={`w-2 h-2 rounded-full ${w.connected ? 'bg-emerald-400' : 'bg-slate-300'}`} />
            </div>
            <p className="text-xs font-semibold text-slate-700">{w.name}</p>
            <p className="text-sm font-bold text-slate-900">
              ${w.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Wallet cards grid */}
      <div className="grid grid-cols-3 gap-6">
        {wallets.map((wallet, i) => (
          <WalletCard key={wallet.id} wallet={wallet} index={i} />
        ))}
        {/* Add wallet CTA card */}
        <motion.div
          custom={wallets.length}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-3 min-h-[247px] text-slate-400 hover:border-emerald-400 hover:text-emerald-500 hover:bg-emerald-50/50 transition-all cursor-pointer group"
        >
          <div className="w-12 h-12 rounded-2xl border-2 border-dashed border-slate-200 group-hover:border-emerald-400 flex items-center justify-center transition-all">
            <Plus size={20} />
          </div>
          <p className="text-sm font-semibold">Connect a wallet</p>
          <p className="text-xs text-center px-6 text-slate-400">
            Mukuru, Telecash, ZimSwitch & more
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
