import { useState } from 'react';
import HeroBalance           from '../components/HeroBalance';
import SmartRouting          from '../components/SmartRouting';
import SmartRoutingModal     from '../components/SmartRoutingModal';
import SmartCardStatus       from '../components/SmartCardStatus';
import WalletOverview        from '../components/WalletOverview';
import AIInsightsCard        from '../components/AIInsightsCard';
import SavingsAndMukandoCard from '../components/SavingsAndMukandoCard';
import FinancialIdentityCard from '../components/FinancialIdentityCard';
import RecentTransactions    from '../components/RecentTransactions';

/* ─────────────────────────────────────────────
   Default routing preferences
   Each key holds an ordered array of 4 wallets:
   [primary, fallback-1, fallback-2, fallback-3]
───────────────────────────────────────────── */
const DEFAULT_PREFS = {
  retail: ['EcoCash',  'Innbucks',   'Omari',      'OneMoney' ],
  fuel:   ['Innbucks', 'EcoCash',    'OneMoney',   'Omari'    ],
  online: ['Omari',    'EcoCash',    'Innbucks',   'OneMoney' ],
  atm:    ['OneMoney', 'EcoCash',    'Innbucks',   'Mastercard'],
};

export default function Dashboard() {
  /* ── Routing modal state ── */
  const [isRoutingModalOpen, setIsRoutingModalOpen] = useState(false);
  const [routingPrefs, setRoutingPrefs]             = useState(DEFAULT_PREFS);

  const handleSavePrefs = (updatedPrefs) => {
    setRoutingPrefs(updatedPrefs);
  };

  return (
    <>
      {/* ── Smart Routing modal — rendered outside the grid so it overlays everything ── */}
      <SmartRoutingModal
        isOpen={isRoutingModalOpen}
        prefs={routingPrefs}
        onSave={handleSavePrefs}
        onClose={() => setIsRoutingModalOpen(false)}
      />

      <div className="max-w-7xl mx-auto grid grid-cols-3 gap-6 p-8">

        {/* ── TOP ROW: The Stars ─────────────────────────────────
            HeroBalance (col-span-2)  |  SmartRouting (col-span-1)
            "Unified aggregation"     |  "Our most innovative feature"
        ─────────────────────────────────────────────────────── */}
        <HeroBalance />
        <SmartRouting
          prefs={routingPrefs}
          onEdit={() => setIsRoutingModalOpen(true)}
        />

        {/* ── MIDDLE ROW: The Enablers ───────────────────────────
            SmartCardStatus (col-span-1)  |  WalletOverview (col-span-2)
            "ATM / Card interoperability" |  "The 5-wallet ecosystem"
        ─────────────────────────────────────────────────────── */}
        <SmartCardStatus />
        <WalletOverview />

        {/* ── GROWTH ROW: Growth & Intelligence ─────────────────
            AIInsightsCard (col-span-1)  |  SavingsAndMukandoCard (col-span-1)  |  FinancialIdentityCard (col-span-1)
            "AI alerts"                 |  "Vaults & Mukando"                  |  "Credit score & micro-loan"
        ─────────────────────────────────────────────────────── */}
        <AIInsightsCard />
        <SavingsAndMukandoCard />
        <FinancialIdentityCard />

        {/* ── BOTTOM ROW: The Proof
            RecentTransactions (col-span-3)
            Split pay · ATM interop · Fee optimisation demos
        ─────────────────────────────────────────────────────── */}
        <RecentTransactions />

      </div>
    </>
  );
}

