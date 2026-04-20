import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight, ArrowDownLeft, Filter, Download,
  ChevronDown, Search, X, CheckCircle2, Clock, XCircle,
} from 'lucide-react';

/* ─────────────────────────────────────────────
   Full mock transactions dataset
───────────────────────────────────────────── */
const ALL_TXS = [
  { id: 1,  merchant: 'OK Supermarket',       detail: 'Grocery shopping – Harare CBD',   date: '2025-07-24', time: '10:32 AM', wallet: 'EcoCash',    status: 'Completed', amount: -84.50 },
  { id: 2,  merchant: 'Salary Deposit',        detail: 'Monthly salary – Employer Corp',  date: '2025-07-23', time: '08:00 AM', wallet: 'Innbucks',   status: 'Completed', amount: +2400.00 },
  { id: 3,  merchant: 'ZESA Electricity',      detail: 'Prepaid token – Meter #4920',     date: '2025-07-23', time: '06:15 PM', wallet: 'EcoCash',    status: 'Completed', amount: -50.00 },
  { id: 4,  merchant: 'Omari Transfer',        detail: 'P2P to Farai K.',                 date: '2025-07-22', time: '02:10 PM', wallet: 'Omari',      status: 'Pending',   amount: -200.00 },
  { id: 5,  merchant: 'Chicken Inn',           detail: 'Quick service restaurant',        date: '2025-07-21', time: '01:00 PM', wallet: 'Innbucks',   status: 'Completed', amount: -12.80 },
  { id: 6,  merchant: 'NetOne Airtime',        detail: 'Airtime top-up – self',           date: '2025-07-20', time: '09:47 AM', wallet: 'OneMoney',   status: 'Failed',    amount: -5.00 },
  { id: 7,  merchant: 'CBZ ATM',              detail: 'Cash withdrawal – Borrowdale',    date: '2025-07-19', time: '03:20 PM', wallet: 'Mastercard', status: 'Completed', amount: -100.00 },
  { id: 8,  merchant: 'Amazon (USD)',          detail: 'Cloud subscription',              date: '2025-07-18', time: '11:10 AM', wallet: 'Mastercard', status: 'Completed', amount: -14.99 },
  { id: 9,  merchant: 'OneMoney Deposit',      detail: 'Bank transfer in',                date: '2025-07-17', time: '09:00 AM', wallet: 'OneMoney',   status: 'Completed', amount: +500.00 },
  { id: 10, merchant: 'TM Pick n Pay',         detail: 'Monthly grocery run',             date: '2025-07-16', time: '04:45 PM', wallet: 'Omari',      status: 'Completed', amount: -210.30 },
  { id: 11, merchant: 'DStv Subscription',     detail: 'Monthly DStv bill – Premium',    date: '2025-07-15', time: '10:00 AM', wallet: 'EcoCash',    status: 'Completed', amount: -28.50 },
  { id: 12, merchant: 'Freelance Payment',     detail: 'Design project – USD',           date: '2025-07-14', time: '02:30 PM', wallet: 'Mastercard', status: 'Completed', amount: +650.00 },
  { id: 13, merchant: 'Econet Data Bundle',    detail: '10GB Monthly bundle',             date: '2025-07-13', time: '07:15 AM', wallet: 'EcoCash',    status: 'Pending',   amount: -8.00 },
  { id: 14, merchant: 'Steward Bank',         detail: 'Internal wallet rebalance',       date: '2025-07-12', time: '12:00 PM', wallet: 'Omari',      status: 'Completed', amount: +320.00 },
];

const WALLETS = ['All', 'EcoCash', 'Innbucks', 'Omari', 'OneMoney', 'Mastercard'];
const STATUSES = ['All', 'Completed', 'Pending', 'Failed'];

/* ─────────────────────────────────────────────
   Status chip helper
───────────────────────────────────────────── */
function StatusChip({ status }) {
  const map = {
    Completed: { bg: 'bg-emerald-50 text-emerald-600', icon: CheckCircle2 },
    Pending:   { bg: 'bg-amber-50 text-amber-600',     icon: Clock },
    Failed:    { bg: 'bg-red-50 text-red-500',          icon: XCircle },
  };
  const { bg, icon: Icon } = map[status] || map.Completed;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${bg}`}>
      <Icon size={11} strokeWidth={2.5} />
      {status}
    </span>
  );
}

/* ─────────────────────────────────────────────
   Wallet colour pill
───────────────────────────────────────────── */
const walletStyles = {
  EcoCash:    'bg-emerald-100 text-emerald-700',
  Innbucks:   'bg-teal-100 text-teal-700',
  Omari:      'bg-violet-100 text-violet-700',
  OneMoney:   'bg-orange-100 text-orange-700',
  Mastercard: 'bg-slate-100 text-slate-700',
};

/* ─────────────────────────────────────────────
   Filter dropdown (reusable)
───────────────────────────────────────────── */
function FilterSelect({ label, options, value, onChange }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400/40 focus:border-emerald-400 transition-all cursor-pointer hover:border-slate-300"
      >
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function TransactionsPage() {
  const [search, setSearch]     = useState('');
  const [wallet, setWallet]     = useState('All');
  const [status, setStatus]     = useState('All');
  const [dateSort, setDateSort] = useState('Newest');

  const filtered = ALL_TXS
    .filter((tx) => {
      if (wallet !== 'All' && tx.wallet !== wallet) return false;
      if (status !== 'All' && tx.status !== status) return false;
      if (search && ![tx.merchant, tx.detail, tx.wallet].join(' ').toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => dateSort === 'Newest'
      ? new Date(b.date) - new Date(a.date)
      : new Date(a.date) - new Date(b.date)
    );

  const hasFilters = wallet !== 'All' || status !== 'All' || search;

  const rowVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { duration: 0.3, delay: i * 0.04, ease: 'easeOut' },
    }),
  };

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
          <h2 className="text-2xl font-bold text-slate-900">Transactions</h2>
          <p className="text-slate-500 text-sm mt-1">
            {filtered.length} transaction{filtered.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all hover:shadow-md">
          <Download size={14} />
          Export CSV
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-52 max-w-sm">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search merchant, detail, wallet…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40 focus:border-emerald-400 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
          <Filter size={14} className="text-slate-400" />
          <FilterSelect label="Wallet" options={WALLETS} value={wallet} onChange={setWallet} />
          <FilterSelect label="Status" options={STATUSES} value={status} onChange={setStatus} />
          <FilterSelect label="Sort" options={['Newest', 'Oldest']} value={dateSort} onChange={setDateSort} />
        </div>
        {hasFilters && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => { setWallet('All'); setStatus('All'); setSearch(''); }}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-500 border border-slate-200 rounded-xl px-3 py-2.5 transition-all hover:border-red-200 hover:bg-red-50"
          >
            <X size={12} /> Clear filters
          </motion.button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden">
        {/* Column headers */}
        <div className="grid grid-cols-[2.5fr_1fr_1fr_1fr_1fr] px-6 py-3 bg-slate-50 border-b border-slate-100">
          {['Merchant / Detail', 'Date & Time', 'Source Wallet', 'Status', 'Amount'].map((h) => (
            <span key={h} className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{h}</span>
          ))}
        </div>

        {/* Rows */}
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <div className="py-20 flex flex-col items-center gap-3 text-slate-400">
              <Filter size={32} strokeWidth={1.5} />
              <p className="text-sm font-medium">No transactions match your filters</p>
              <button onClick={() => { setWallet('All'); setStatus('All'); setSearch(''); }} className="text-xs text-emerald-600 font-semibold hover:text-emerald-700">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {filtered.map((tx, i) => {
                const positive = tx.amount > 0;
                return (
                  <motion.div
                    key={tx.id}
                    custom={i}
                    variants={rowVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, x: -10 }}
                    layout
                    className="grid grid-cols-[2.5fr_1fr_1fr_1fr_1fr] items-center px-6 py-4 hover:bg-slate-50/70 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${positive ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
                        {positive ? <ArrowDownLeft size={16} strokeWidth={2.5} /> : <ArrowUpRight size={16} strokeWidth={2.5} />}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800 group-hover:text-slate-900 leading-none">{tx.merchant}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{tx.detail}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-slate-700 font-medium">{new Date(tx.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{tx.time}</p>
                    </div>

                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${walletStyles[tx.wallet]}`}>
                      {tx.wallet}
                    </span>

                    <StatusChip status={tx.status} />

                    <span className={`text-sm font-bold ${positive ? 'text-emerald-500' : 'text-slate-800'}`}>
                      {positive ? '+' : ''}
                      {tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            Showing <span className="font-semibold text-slate-600">{filtered.length}</span> of {ALL_TXS.length} transactions
          </p>
          <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
            Load more →
          </button>
        </div>
      </div>
    </motion.div>
  );
}
