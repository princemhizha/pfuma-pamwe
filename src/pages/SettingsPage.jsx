import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Shield, Zap, Webhook,
  Camera, ChevronRight, Check, ToggleLeft, ToggleRight,
  Key, Fingerprint, Bell, Globe, Trash2,
} from 'lucide-react';

/* ─────────────────────────────────────────────
   Tab definitions
───────────────────────────────────────────── */
const TABS = [
  { id: 'profile',  label: 'Profile',            icon: User },
  { id: 'security', label: 'Security',            icon: Shield },
  { id: 'routing',  label: 'Smart Routing',       icon: Zap },
  { id: 'webhooks', label: 'API & Webhooks',      icon: Webhook },
];

/* ─────────────────────────────────────────────
   Shared sub-components
───────────────────────────────────────────── */
function SectionCard({ title, description, children }) {
  return (
    <div className="rounded-3xl bg-white border border-slate-100 shadow-sm p-6 mb-5">
      <div className="mb-5 pb-4 border-b border-slate-100">
        <h4 className="text-sm font-bold text-slate-900">{title}</h4>
        {description && <p className="text-xs text-slate-400 mt-1">{description}</p>}
      </div>
      {children}
    </div>
  );
}

function FieldRow({ label, value, hint, action }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
      <div>
        <p className="text-sm font-semibold text-slate-700">{label}</p>
        {hint && <p className="text-xs text-slate-400 mt-0.5">{hint}</p>}
      </div>
      <div className="flex items-center gap-3">
        {value && <span className="text-sm text-slate-500">{value}</span>}
        {action}
      </div>
    </div>
  );
}

function EditBtn({ label = 'Edit' }) {
  return (
    <button className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-xl hover:bg-emerald-50 transition-all">
      {label}
    </button>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button onClick={() => onChange(!on)} className="focus:outline-none transition-all">
      {on
        ? <ToggleRight size={28} className="text-emerald-500" strokeWidth={1.8} />
        : <ToggleLeft  size={28} className="text-slate-300"   strokeWidth={1.8} />
      }
    </button>
  );
}

/* ─────────────────────────────────────────────
   Profile Tab
───────────────────────────────────────────── */
function ProfileTab() {
  const [name, setName]   = useState('Tino Moyo');
  const [phone]           = useState('+263 77 123 4567');
  const [email, setEmail] = useState('tino.moyo@gmail.com');
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div>
      <SectionCard title="Personal Information" description="Your public profile details shown on receipts and transfers.">
        {/* Avatar */}
        <div className="flex items-center gap-5 mb-6 pb-5 border-b border-slate-50">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <span className="text-white text-xl font-bold">TM</span>
            </div>
            <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-emerald-600 transition-colors shadow-sm">
              <Camera size={11} />
            </button>
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Tino Moyo</p>
            <p className="text-xs text-slate-400 mt-0.5">Premium Account · Member since Jan 2024</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {[
            { label: 'Full Name', value: name, setter: setName },
            { label: 'Email Address', value: email, setter: setEmail },
          ].map(({ label, value, setter }) => (
            <div key={label}>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">{label}</label>
              <input
                type="text"
                value={value}
                onChange={(e) => setter(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 bg-slate-50 text-slate-900 text-sm font-medium focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 focus:bg-white transition-all"
              />
            </div>
          ))}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Phone Number</label>
            <input
              type="text"
              value={phone}
              disabled
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-100 bg-slate-100 text-slate-400 text-sm font-medium cursor-not-allowed"
            />
            <p className="text-xs text-slate-400 mt-1.5 ml-1">Phone cannot be changed. Contact support.</p>
          </div>
        </div>

        <motion.button
          onClick={save}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`mt-6 flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold transition-all ${saved ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
        >
          {saved ? <><Check size={15} /> Saved!</> : 'Save Changes'}
        </motion.button>
      </SectionCard>

      <SectionCard title="Notification Preferences">
        <FieldRow label="Transaction Alerts" hint="Get notified on every debit/credit" action={<Toggle on={true} onChange={() => {}} />} />
        <FieldRow label="Weekly Summary" hint="Spending summary every Monday" action={<Toggle on={true} onChange={() => {}} />} />
        <FieldRow label="Marketing Emails" hint="Offers and product updates" action={<Toggle on={false} onChange={() => {}} />} />
      </SectionCard>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Security Tab
───────────────────────────────────────────── */
function SecurityTab() {
  const [biometrics, setBiometrics] = useState(true);
  const [twoFactor, setTwoFactor]   = useState(false);

  return (
    <div>
      <SectionCard title="Authentication" description="Control how you log in to Pfuma Pamwe.">
        <FieldRow
          label="Change PIN"
          hint="Last changed 30 days ago"
          action={
            <button className="flex items-center gap-2 text-xs font-semibold text-slate-600 border border-slate-200 px-3 py-1.5 rounded-xl hover:bg-slate-50 transition-all">
              <Key size={12} /> Change PIN
            </button>
          }
        />
        <FieldRow
          label="Biometric Login"
          hint="Use Face ID or fingerprint to sign in"
          action={
            <div className="flex items-center gap-2">
              <Fingerprint size={16} className={biometrics ? 'text-emerald-500' : 'text-slate-400'} />
              <Toggle on={biometrics} onChange={setBiometrics} />
            </div>
          }
        />
        <FieldRow
          label="Two-Factor Auth (2FA)"
          hint="Require OTP on new device login"
          action={<Toggle on={twoFactor} onChange={setTwoFactor} />}
        />
      </SectionCard>

      <SectionCard title="Active Sessions" description="Devices currently signed into your account.">
        {[
          { device: 'Chrome · Windows 11', location: 'Harare, ZW', current: true },
          { device: 'Safari · iPhone 15', location: 'Bulawayo, ZW', current: false },
        ].map(({ device, location, current }) => (
          <div key={device} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
            <div className="flex items-center gap-3">
              <Globe size={16} className="text-slate-400" />
              <div>
                <p className="text-sm font-semibold text-slate-700">{device}</p>
                <p className="text-xs text-slate-400">{location} {current && <span className="text-emerald-500 font-semibold">· This device</span>}</p>
              </div>
            </div>
            {!current && (
              <button className="text-xs font-semibold text-red-500 hover:text-red-600 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-50 transition-all">
                Revoke
              </button>
            )}
          </div>
        ))}
      </SectionCard>

      <SectionCard title="Danger Zone">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-red-500">Delete Account</p>
            <p className="text-xs text-slate-400 mt-0.5">Permanently remove all your data. Irreversible.</p>
          </div>
          <button className="flex items-center gap-2 text-xs font-semibold text-red-500 border border-red-200 px-3 py-1.5 rounded-xl hover:bg-red-50 transition-all">
            <Trash2 size={12} /> Delete
          </button>
        </div>
      </SectionCard>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Smart Routing Tab
───────────────────────────────────────────── */
const routingRules = [
  { label: 'Retail POS Payments',   wallet: 'EcoCash',    active: true  },
  { label: 'Fuel Station Payments', wallet: 'Innbucks',   active: true  },
  { label: 'Online / USSD',         wallet: 'OneMoney',   active: false },
  { label: 'International (USD)',   wallet: 'Mastercard', active: true  },
  { label: 'Peer-to-Peer Sends',    wallet: 'Omari',      active: true  },
];

function SmartRoutingTab() {
  const [rules, setRules] = useState(routingRules);

  const toggle = (i) => setRules((prev) =>
    prev.map((r, idx) => idx === i ? { ...r, active: !r.active } : r)
  );

  return (
    <div>
      <SectionCard title="Payment Routing Rules" description="Configure which wallet Pfuma Pamwe routes each transaction type through automatically.">
        {rules.map((r, i) => (
          <div key={r.label} className="flex items-center justify-between py-3.5 border-b border-slate-50 last:border-0">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${r.active ? 'bg-emerald-400' : 'bg-slate-300'}`} />
              <div>
                <p className="text-sm font-semibold text-slate-700">{r.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">Routes via · <span className="font-medium text-slate-600">{r.wallet}</span></p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <ChevronRight size={14} />
              </button>
              <Toggle on={r.active} onChange={() => toggle(i)} />
            </div>
          </div>
        ))}
      </SectionCard>

      <SectionCard title="Routing Intelligence">
        <FieldRow label="Auto-switch on low balance" hint="Fallback to next wallet if primary is low" action={<Toggle on={true} onChange={() => {}} />} />
        <FieldRow label="Fee optimisation" hint="Always pick lowest-fee wallet for the transaction type" action={<Toggle on={true} onChange={() => {}} />} />
        <FieldRow label="Spending limit guards" hint="Block routing if daily limit exceeded" action={<Toggle on={false} onChange={() => {}} />} />
      </SectionCard>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Webhooks Tab
───────────────────────────────────────────── */
const endpoints = [
  { url: 'https://myapp.co.zw/hooks/txn',     events: 'transaction.completed', active: true  },
  { url: 'https://myapp.co.zw/hooks/balance', events: 'balance.updated',       active: false },
];

function WebhooksTab() {
  return (
    <div>
      <SectionCard title="API Access" description="Integrate Pfuma Pamwe into your own applications.">
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Live API Key</label>
          <div className="flex items-center gap-2">
            <input
              readOnly
              value="pp_live_••••••••••••••••••••••••••4f9a"
              className="flex-1 px-4 py-3 rounded-2xl border-2 border-slate-200 bg-slate-50 text-slate-500 text-sm font-mono focus:outline-none"
            />
            <EditBtn label="Regenerate" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Test API Key</label>
          <div className="flex items-center gap-2">
            <input
              readOnly
              value="pp_test_••••••••••••••••••••••••••b2c7"
              className="flex-1 px-4 py-3 rounded-2xl border-2 border-slate-200 bg-slate-50 text-slate-500 text-sm font-mono focus:outline-none"
            />
            <EditBtn label="Regenerate" />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Webhook Endpoints" description="Receive real-time POST events when something happens in your account.">
        <div className="flex flex-col gap-3 mb-5">
          {endpoints.map((ep) => (
            <div key={ep.url} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${ep.active ? 'bg-emerald-400' : 'bg-slate-300'}`} />
                <div>
                  <p className="text-sm font-mono text-slate-800 font-medium">{ep.url}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{ep.events}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <EditBtn />
                <button className="text-xs font-semibold text-red-400 hover:text-red-500 border border-red-100 px-3 py-1.5 rounded-xl hover:bg-red-50 transition-all">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <button className="flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-dashed border-slate-200 text-sm font-semibold text-slate-500 hover:border-emerald-400 hover:text-emerald-600 hover:bg-emerald-50/50 transition-all w-full justify-center">
          <Bell size={14} /> Add Endpoint
        </button>
      </SectionCard>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
const tabContent = {
  profile:  <ProfileTab />,
  security: <SecurityTab />,
  routing:  <SmartRoutingTab />,
  webhooks: <WebhooksTab />,
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <motion.div
      className="max-w-5xl mx-auto p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-500 text-sm mt-1">Manage your account, security, and integrations</p>
      </div>

      <div className="flex gap-8">
        {/* Tab sidebar */}
        <aside className="w-52 flex-shrink-0">
          <nav className="flex flex-col gap-1">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all text-left ${
                  activeTab === id
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                <Icon size={16} strokeWidth={activeTab === id ? 2.5 : 2} />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Tab content */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {tabContent[activeTab]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
