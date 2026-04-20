import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  BarChart3,
  Settings,
  Zap,
} from 'lucide-react';

const navLinks = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Wallet, label: 'Wallets' },
  { icon: ArrowLeftRight, label: 'Transactions' },
  { icon: BarChart3, label: 'Analytics' },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="w-64 h-screen bg-slate-900 flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-slate-700/60">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <Zap size={18} className="text-slate-900" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-white font-bold text-base leading-none tracking-tight">
              Pfuma
            </p>
            <p className="text-emerald-400 text-xs font-medium leading-none mt-0.5">
              Pamwe
            </p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 py-6 flex flex-col gap-1">
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest px-3 mb-3">
          Menu
        </p>
        {navLinks.map(({ icon: Icon, label }) => {
          const active = activePage === label;
          return (
            <button
              key={label}
              onClick={() => onNavigate(label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                ${
                  active
                    ? 'bg-emerald-500 text-slate-900 shadow-md shadow-emerald-500/25'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
            >
              <Icon size={18} strokeWidth={active ? 2.5 : 2} />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Settings at bottom */}
      <div className="px-3 pb-6 border-t border-slate-700/60 pt-4">
        <button
          onClick={() => onNavigate('Settings')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
            activePage === 'Settings'
              ? 'bg-emerald-500 text-slate-900 shadow-md shadow-emerald-500/25'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Settings size={18} strokeWidth={activePage === 'Settings' ? 2.5 : 2} />
          Settings
        </button>
        <div className="mt-4 mx-2 p-3 rounded-2xl bg-slate-800 border border-slate-700/60">
          <p className="text-xs text-slate-400 leading-relaxed">
            Aggregating{' '}
            <span className="text-emerald-400 font-semibold">5 wallets</span>{' '}
            across Zimbabwe&apos;s fintech ecosystem.
          </p>
        </div>
      </div>
    </aside>
  );
}
