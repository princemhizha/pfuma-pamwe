import { TrendingUp, TrendingDown, MoreHorizontal } from 'lucide-react';

const wallets = [
  {
    name: 'EcoCash',
    balance: 1_240.5,
    change: +3.2,
    accountNo: '**** 4821',
    color: 'from-emerald-400 to-emerald-600',
    textAccent: 'text-emerald-500',
    bgAccent: 'bg-emerald-50',
    pill: 'bg-emerald-100 text-emerald-700',
  },
  {
    name: 'Innbucks',
    balance: 890.0,
    change: +1.5,
    accountNo: '**** 2204',
    color: 'from-teal-400 to-teal-600',
    textAccent: 'text-teal-500',
    bgAccent: 'bg-teal-50',
    pill: 'bg-teal-100 text-teal-700',
  },
  {
    name: 'Mukuru',
    balance: 420.75,
    change: -0.8,
    accountNo: '**** 9037',
    color: 'from-cyan-400 to-cyan-600',
    textAccent: 'text-cyan-500',
    bgAccent: 'bg-cyan-50',
    pill: 'bg-cyan-100 text-cyan-700',
  },
];

export default function WalletOverview() {
  return (
    <div className="col-span-2 rounded-3xl bg-white border border-slate-100 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <p className="text-slate-800 font-semibold text-sm">
          Connected Wallets
        </p>
        <button className="text-slate-400 hover:text-slate-600 transition-colors">
          <MoreHorizontal size={18} />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {wallets.map(
          ({
            name,
            balance,
            change,
            accountNo,
            color,
            textAccent,
            bgAccent,
            pill,
          }) => {
            const positive = change >= 0;
            return (
              <div
                key={name}
                className={`rounded-2xl ${bgAccent} p-4 flex flex-col gap-3 transition-all hover:shadow-md cursor-pointer`}
              >
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div
                    className={`w-8 h-8 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-sm`}
                  >
                    <span className="text-white text-xs font-bold">
                      {name[0]}
                    </span>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${pill}`}>
                    Active
                  </span>
                </div>

                {/* Balance */}
                <div>
                  <p className="text-slate-500 text-xs">{name}</p>
                  <p className={`text-xl font-bold ${textAccent} leading-tight`}>
                    $
                    {balance.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                    })}
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">{accountNo}</p>
                </div>

                {/* Change badge */}
                <div
                  className={`flex items-center gap-1 text-xs font-semibold ${
                    positive ? 'text-emerald-600' : 'text-red-500'
                  }`}
                >
                  {positive ? (
                    <TrendingUp size={12} strokeWidth={2.5} />
                  ) : (
                    <TrendingDown size={12} strokeWidth={2.5} />
                  )}
                  {positive ? '+' : ''}
                  {change}% today
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}
