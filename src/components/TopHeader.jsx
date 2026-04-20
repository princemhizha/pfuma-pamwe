import { Bell, Search, ChevronDown } from 'lucide-react';

export default function TopHeader({ activePage = 'Dashboard' }) {
  return (
    <header className="h-20 bg-white border-b border-slate-100 px-8 sticky top-0 z-10 flex items-center justify-between flex-shrink-0">
      <div className="flex items-center gap-8">
        {/* Page Title */}
        <div>
          <h1 className="text-lg font-bold text-slate-900 leading-none">{activePage}</h1>
          <p className="text-xs text-slate-400 mt-0.5">Pfuma Pamwe &rsaquo; {activePage}</p>
        </div>
        {/* Search */}
        <div className="relative w-80">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search transactions, wallets, merchants…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40 focus:border-emerald-400 transition-all"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Notification Bell */}
        <button className="relative w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-all hover:shadow-md">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
        </button>

        {/* User Profile */}
        <button className="flex items-center gap-3 pl-3 pr-2 py-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all hover:shadow-md">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-sm">
            <span className="text-white text-xs font-bold">TM</span>
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-slate-800 leading-none">
              Tino Moyo
            </p>
            <p className="text-xs text-slate-400 mt-0.5">Premium Account</p>
          </div>
          <ChevronDown size={14} className="text-slate-400 ml-1" />
        </button>
      </div>
    </header>
  );
}
