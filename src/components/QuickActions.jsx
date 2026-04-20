import { Send, Banknote, Cpu, ArrowRightLeft } from 'lucide-react';

const actions = [
  {
    icon: Send,
    label: 'Send',
    bg: 'bg-emerald-500',
    text: 'text-slate-900',
    shadow: 'shadow-emerald-500/30',
  },
  {
    icon: Banknote,
    label: 'Withdraw',
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    shadow: '',
  },
  {
    icon: Cpu,
    label: 'Smart Pay',
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    shadow: '',
  },
  {
    icon: ArrowRightLeft,
    label: 'Transfer',
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    shadow: '',
  },
];

export default function QuickActions() {
  return (
    <div className="col-span-1 h-[280px] rounded-3xl bg-white border border-slate-100 p-6 flex flex-col shadow-sm">
      <p className="text-slate-800 font-semibold text-sm mb-5">
        Quick Actions
      </p>
      <div className="grid grid-cols-2 gap-3 flex-1">
        {actions.map(({ icon: Icon, label, bg, text, shadow }) => (
          <button
            key={label}
            className={`flex flex-col items-center justify-center gap-2.5 rounded-2xl ${bg} ${text} ${shadow} shadow-md py-4 font-medium text-sm transition-all hover:scale-[1.03] hover:shadow-lg active:scale-95`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                bg === 'bg-emerald-500' ? 'bg-slate-900/15' : 'bg-white'
              }`}
            >
              <Icon size={17} strokeWidth={2} />
            </div>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
