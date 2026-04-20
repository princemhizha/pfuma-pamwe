import { ArrowUpRight, ArrowDownLeft, Filter, Download, Sparkles, Landmark, BadgePercent } from 'lucide-react';

/* Feature badge definitions */
const BADGES = {
  split:  { label: 'Split Pay',   bg: 'bg-violet-100 text-violet-700',  icon: Sparkles  },
  atm:    { label: 'ATM Interop', bg: 'bg-sky-100 text-sky-700',        icon: Landmark  },
  fee:    { label: 'Fee Saved',   bg: 'bg-emerald-100 text-emerald-700',icon: BadgePercent },
};

const transactions = [
  {
    id: 1,
    merchant: 'Pick n Pay POS',
    detail: 'Split payment — grocery shopping',
    date: 'Today, 11:14 AM',
    wallet: 'EcoCash + Innbucks',
    walletColor: 'bg-emerald-100 text-emerald-700',
    status: 'Completed',
    statusColor: 'bg-emerald-50 text-emerald-600',
    amount: -10.0,
    featureBadge: 'split',
    walletNote: 'EcoCash ($4) + Innbucks ($6)',
  },
  {
    id: 2,
    merchant: 'ATM Cash Withdrawal',
    detail: 'Interoperability — ZB Bank ATM',
    date: 'Today, 09:47 AM',
    wallet: 'EcoCash via ZB ATM',
    walletColor: 'bg-sky-100 text-sky-700',
    status: 'Completed',
    statusColor: 'bg-emerald-50 text-emerald-600',
    amount: -20.0,
    featureBadge: 'atm',
    walletNote: 'EcoCash via ZB ATM',
  },
  {
    id: 3,
    merchant: 'ZESA Prepaid Token',
    detail: 'Fee-optimised route — Meter #4920',
    date: 'Yesterday, 06:15 PM',
    wallet: 'Omari',
    walletColor: 'bg-violet-100 text-violet-700',
    status: 'Completed',
    statusColor: 'bg-emerald-50 text-emerald-600',
    amount: -15.0,
    featureBadge: 'fee',
    walletNote: 'Omari (Lowest Fee)',
  },
  {
    id: 4,
    merchant: 'Salary Deposit',
    detail: 'Monthly salary — Employer Corp',
    date: 'Yesterday, 08:00 AM',
    wallet: 'Innbucks',
    walletColor: 'bg-teal-100 text-teal-700',
    status: 'Completed',
    statusColor: 'bg-emerald-50 text-emerald-600',
    amount: +2_400.0,
  },
  {
    id: 5,
    merchant: 'Econet Data Bundle',
    detail: '10GB monthly bundle',
    date: '22 Jul, 09:20 AM',
    wallet: 'EcoCash',
    walletColor: 'bg-emerald-100 text-emerald-700',
    status: 'Completed',
    statusColor: 'bg-emerald-50 text-emerald-600',
    amount: -8.0,
  },
  {
    id: 6,
    merchant: 'CBZ ATM',
    detail: 'Cash withdrawal — Mastercard',
    date: '21 Jul, 03:20 PM',
    wallet: 'Mastercard',
    walletColor: 'bg-slate-100 text-slate-700',
    status: 'Completed',
    statusColor: 'bg-emerald-50 text-emerald-600',
    amount: -100.0,
  },
];

export default function RecentTransactions() {
  return (
    <div className="col-span-3 rounded-3xl bg-white border border-slate-100 shadow-sm overflow-hidden">
      {/* Table Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
        <div>
          <p className="text-slate-800 font-semibold text-sm">
            Recent Transactions
          </p>
          <p className="text-slate-400 text-xs mt-0.5">
            Last 30 days across all wallets
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 text-xs font-medium text-slate-500 border border-slate-200 rounded-xl px-3 py-2 hover:bg-slate-50 hover:text-slate-700 transition-all hover:shadow-md">
            <Filter size={13} />
            Filter
          </button>
          <button className="flex items-center gap-2 text-xs font-medium text-slate-500 border border-slate-200 rounded-xl px-3 py-2 hover:bg-slate-50 hover:text-slate-700 transition-all hover:shadow-md">
            <Download size={13} />
            Export
          </button>
        </div>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-[2fr_1fr_1.6fr_1fr_1fr] items-center px-6 py-3 bg-slate-50 border-b border-slate-100">
        {['Merchant / Detail', 'Date', 'Source / Feature', 'Status', 'Amount'].map(
          (h) => (
            <span
              key={h}
              className="text-xs font-semibold text-slate-400 uppercase tracking-wider"
            >
              {h}
            </span>
          )
        )}
      </div>

      {/* Rows */}
      <div className="divide-y divide-slate-50">
        {transactions.map((tx) => {
          const positive = tx.amount > 0;
          const badge = tx.featureBadge ? BADGES[tx.featureBadge] : null;
          return (
            <div
              key={tx.id}
              className="grid grid-cols-[2fr_1fr_1.6fr_1fr_1fr] items-center px-6 py-4 hover:bg-slate-50/70 transition-all cursor-pointer group"
            >
              {/* Merchant */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    positive
                      ? 'bg-emerald-100 text-emerald-600'
                      : badge
                        ? 'bg-violet-100 text-violet-600'
                        : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {positive ? (
                    <ArrowDownLeft size={16} strokeWidth={2.5} />
                  ) : (
                    <ArrowUpRight size={16} strokeWidth={2.5} />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2 leading-none">
                    <p className="text-sm font-semibold text-slate-800 group-hover:text-slate-900">
                      {tx.merchant}
                    </p>
                    {badge && (
                      <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${badge.bg}`}>
                        <badge.icon size={9} strokeWidth={2.5} />
                        {badge.label}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{tx.detail}</p>
                </div>
              </div>

              {/* Date */}
              <span className="text-xs text-slate-500">{tx.date}</span>

              {/* Source / Feature wallet */}
              <div className="flex flex-col gap-1">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${tx.walletColor}`}>
                  {tx.walletNote ?? tx.wallet}
                </span>
              </div>

              {/* Status */}
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${tx.statusColor}`}>
                {tx.status}
              </span>

              {/* Amount */}
              <span className={`text-sm font-bold ${ positive ? 'text-emerald-500' : 'text-slate-800' }`}>
                {positive ? '+' : ''}
                {tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
        <p className="text-xs text-slate-400">
          Showing{' '}
          <span className="font-semibold text-slate-600">
            {transactions.length}
          </span>{' '}
          of 120 transactions
        </p>
        <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
          View all transactions →
        </button>
      </div>
    </div>
  );
}
