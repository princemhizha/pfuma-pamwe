import { MapPin, Wifi, ShoppingCart, Fuel, SlidersHorizontal } from 'lucide-react';

/* Maps each route row to its key inside the routingPrefs object */
const PREF_KEY = {
  'Retail POS':     'retail',
  'Fuel Stations':  'fuel',
  'Online / USSD':  'online',
  'ATM Withdrawal': 'atm',
};

const routes = [
  {
    icon: ShoppingCart,
    label: 'Retail POS',
    wallet: 'EcoCash',
    priority: 1,
    active: true,
  },
  {
    icon: Fuel,
    label: 'Fuel Stations',
    wallet: 'Innbucks',
    priority: 2,
    active: true,
  },
  {
    icon: Wifi,
    label: 'Online / USSD',
    wallet: 'Omari',
    priority: 3,
    active: true,
  },
  {
    icon: MapPin,
    label: 'ATM Withdrawal',
    wallet: 'OneMoney',
    priority: 4,
    active: true,
  },
];

export default function SmartRouting({ prefs, onEdit }) {
  return (
    <div className="col-span-1 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 flex flex-col shadow-lg shadow-emerald-500/20">
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-emerald-900/70 text-xs font-semibold uppercase tracking-widest">
            AI Routing
          </p>
          <h3 className="text-white font-bold text-base mt-0.5">
            Smart Routing
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {/* Edit button — same translucent style as the Active badge */}
          <button
            onClick={onEdit}
            className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 active:bg-white/40 text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-all active:scale-95"
            aria-label="Edit smart routing preferences"
          >
            <SlidersHorizontal size={12} strokeWidth={2.5} />
            Edit
          </button>
          <span className="flex items-center gap-1.5 bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Active
          </span>
        </div>
      </div>

      {/* Auto-select subtitle */}
      <p className="text-emerald-900/60 text-xs font-medium mb-4 flex items-center gap-1.5">
        <span className="w-1 h-1 rounded-full bg-emerald-900/40 inline-block" />
        Automatic wallet selection enabled
      </p>

      {/* Route rows */}
      <div className="flex flex-col gap-2.5 flex-1">
        {routes.map(({ icon: Icon, label, wallet, priority, active }) => (
          <div
            key={label}
            className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${
              active
                ? 'bg-white/20 backdrop-blur-sm'
                : 'bg-white/8 opacity-60'
            }`}
          >
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Icon size={15} className="text-white" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-semibold leading-none">
                {label}
              </p>
              <p className="text-emerald-100/80 text-xs mt-0.5">
                {prefs ? prefs[PREF_KEY[label]][0] : wallet}
              </p>
            </div>
            <span
              className={`text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                active
                  ? 'bg-white text-emerald-700'
                  : 'bg-white/20 text-white/60'
              }`}
            >
              {priority}
            </span>
          </div>
        ))}
      </div>

      {/* Savings stat bar */}
      <div className="mt-4 pt-4 border-t border-white/20 flex items-center justify-between">
        <p className="text-emerald-900/60 text-xs font-medium">Avg. fee saved</p>
        <p className="text-white font-bold text-sm tracking-tight">
          <span className="text-emerald-100 font-semibold text-xs mr-1">per txn</span>
          $0.45
        </p>
      </div>
    </div>
  );
}
