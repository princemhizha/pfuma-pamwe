import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import SplashScreen      from './components/SplashScreen';
import AuthScreen        from './components/AuthScreen';
import Sidebar           from './components/Sidebar';
import TopHeader         from './components/TopHeader';

import Dashboard         from './pages/Dashboard';
import WalletsPage       from './pages/WalletsPage';
import TransactionsPage  from './pages/TransactionsPage';
import AnalyticsPage     from './pages/AnalyticsPage';
import SettingsPage      from './pages/SettingsPage';

import './App.css';

/* ?????????????????????????????????????????????
   App flow:  splash  ?  auth  ?  mainApp
   Page flow: Dashboard | Wallets | Transactions
              | Analytics | Settings
????????????????????????????????????????????? */

const PAGE_COMPONENTS = {
  Dashboard:    Dashboard,
  Wallets:      WalletsPage,
  Transactions: TransactionsPage,
  Analytics:    AnalyticsPage,
  Settings:     SettingsPage,
};

/* Page-transition variants */
const pageVariants = {
  initial: { opacity: 0, y: 18 },
  enter:   { opacity: 1, y: 0,  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.2,  ease: 'easeIn' } },
};

/* ?? Main shell (Sidebar + Header + page area) ?? */
function MainApp({ activePage, onNavigate }) {
  const PageComponent = PAGE_COMPONENTS[activePage] ?? Dashboard;

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />

      <main className="flex-1 flex flex-col h-screen overflow-y-auto">
        <TopHeader activePage={activePage} />

        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
          >
            <PageComponent />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

/* ?? Root ?? */
export default function App() {
  // 'splash' | 'auth' | 'app'
  const [screen, setScreen]         = useState('splash');
  const [activePage, setActivePage] = useState('Dashboard');

  const handleSplashComplete = useCallback(() => setScreen('auth'), []);
  const handleLogin          = useCallback(() => setScreen('app'),  []);
  const handleNavigate       = useCallback((page) => setActivePage(page), []);

  return (
    <AnimatePresence mode="wait">
      {screen === 'splash' && (
        <SplashScreen key="splash" onComplete={handleSplashComplete} />
      )}

      {screen === 'auth' && (
        <motion.div
          key="auth"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <AuthScreen onLogin={handleLogin} />
        </motion.div>
      )}

      {screen === 'app' && (
        <motion.div
          key="app"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-screen"
        >
          <MainApp activePage={activePage} onNavigate={handleNavigate} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
