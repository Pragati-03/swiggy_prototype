import React, { useState } from 'react';
import { 
  ArrowLeft, 
  HelpCircle, 
  Receipt, 
  MapPin, 
  User, 
  ShieldCheck, 
  Info, 
  Download, 
  Loader2,
  CheckCircle2,
  Lock,
  Sparkles,
  CreditCard
} from 'lucide-react';
import { ScreenType, Order, Address, FavouriteRestaurant, ConsentSettings, PaymentMethod } from '../types';

interface DownloadDataScreenProps {
  score: number;
  setScreen: (screen: ScreenType) => void;
  addRequest: (type: 'download' | 'delete' | 'consent-update', details: string) => void;
  userEmail: string;
  userName: string;
  userPhone: string;
  orders: Order[];
  addresses: Address[];
  favourites: FavouriteRestaurant[];
  consentSettings: ConsentSettings;
  paymentMethods: PaymentMethod[];
}

export const DownloadDataScreen: React.FC<DownloadDataScreenProps> = ({
  score,
  setScreen,
  addRequest,
  userEmail,
  userName,
  userPhone,
  orders,
  addresses,
  favourites,
  consentSettings,
  paymentMethods
}) => {
  const [orderHistory, setOrderHistory] = useState(true);
  const [savedAddresses, setSavedAddresses] = useState(true);
  const [accountInfo, setAccountInfo] = useState(true);
  const [consentHistory, setConsentHistory] = useState(true);
  const [savedPayments, setSavedPayments] = useState(true);
  const [isPreparing, setIsPreparing] = useState(false);
  const [prepareStatus, setPrepareStatus] = useState<'idle' | 'preparing' | 'completed'>('idle');

  const handleGenerate = () => {
    // Collect checked items
    const items: string[] = [];
    if (orderHistory) items.push('Order History');
    if (savedAddresses) items.push('Saved Addresses');
    if (accountInfo) items.push('Account Info');
    if (consentHistory) items.push('Consent History');
    if (savedPayments) items.push('Saved Payment Methods');

    if (items.length === 0) {
      alert("Please select at least one data category to download.");
      return;
    }

    setIsPreparing(true);
    setPrepareStatus('preparing');

    setTimeout(() => {
      // Create data object
      const dataToDownload: Record<string, any> = {
        meta: {
          download_timestamp: new Date().toISOString(),
          compliance_framework: "Digital Personal Data Protection Act, 2023 (India)",
          organization: "Swiggy Limited",
          compliance_id: `DPDP-SW-${Math.floor(100000 + Math.random() * 900000)}`,
          status: "Verified & Audited"
        }
      };

      if (accountInfo) {
        dataToDownload.account_information = {
          name: userName,
          phone: userPhone,
          email: userEmail,
          membership_status: "Swiggy One Active",
          swiggy_money_balance: "₹450.00"
        };
      }

      if (orderHistory) {
        dataToDownload.order_history = orders.map(o => ({
          order_id: o.id,
          restaurant_name: o.restaurantName,
          items_ordered: o.items,
          total_price: `₹${o.totalAmount.toFixed(2)}`,
          order_date: o.date,
          delivery_status: o.status
        }));
      }

      if (savedAddresses) {
        dataToDownload.saved_addresses = addresses.map(a => ({
          label: a.label,
          complete_address: a.details,
          landmark: a.landmark || "None Specified"
        }));
      }

      if (savedPayments) {
        dataToDownload.saved_payments = paymentMethods.map(p => ({
          payment_id: p.id,
          instrument_type: p.type,
          provider_name: p.name,
          masked_details: p.details,
          expiration: p.expiry || "N/A"
        }));
      }

      if (consentHistory) {
        dataToDownload.privacy_and_consent_states = {
          real_time_precise_coordinates: consentSettings.locationAccess ? "Granted" : "Withdrawn",
          personalized_recommendations_engine: consentSettings.personalizedRecommendations ? "Active (Server-sync enabled)" : "Inactive (Offline storage only)",
          marketing_and_third_party_telemetry: consentSettings.marketingNotifications ? "Granted" : "Withdrawn",
          third_party_sharing_authorization: consentSettings.thirdPartySharing ? "Granted" : "Withdrawn",
          order_history_personalization: consentSettings.orderHistoryPersonalization ? "Active" : "🔒 Anonymized/Isolated"
        };
      }

      try {
        // Formulate JSON string and trigger native web download
        const jsonStr = JSON.stringify(dataToDownload, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const downloadAnchor = document.createElement('a');
        downloadAnchor.href = url;
        downloadAnchor.download = `swiggy_dpdp_export_${userName.toLowerCase().replace(/\s+/g, '_')}.json`;
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        
        // Clean up
        document.body.removeChild(downloadAnchor);
        URL.revokeObjectURL(url);
      } catch (err) {
        console.error("Failed to generate offline download package", err);
      }

      // Add Request Entry
      addRequest('download', `Downloaded Data Package: ${items.join(', ')}`);
      setPrepareStatus('completed');

      setTimeout(() => {
        // Redirect to success screen
        setScreen('request-received');
      }, 1000);
    }, 2000);
  };

  return (
    <div className="flex flex-col bg-background text-on-surface font-body-md min-h-full pb-44 relative overflow-y-auto hide-scrollbar select-none">
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest/20">
        <div className="flex items-center gap-4">
          <button 
            className="p-2 rounded-full hover:bg-surface-variant/50 transition-all active:scale-90"
            onClick={() => setScreen('privacy-dashboard')}
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="font-sans font-extrabold text-[22px] leading-7 text-primary">Privacy &amp; Data</h1>
        </div>
        <button className="p-2 rounded-full hover:bg-surface-variant/50 transition-all active:scale-90">
          <HelpCircle className="w-6 h-6 text-primary" />
        </button>
      </header>

      <main className="px-5 pt-4">
        {/* Title Section */}
        <section className="mb-6">
          <h2 className="text-xl font-bold text-on-surface mb-2">Download My Data</h2>
          <p className="text-xs text-on-surface-variant leading-relaxed font-semibold">
            Select the information you'd like to receive. Your data will be compiled in compliance with India's **DPDP Act 2023**, and instantly downloaded to your local device.
          </p>
        </section>

        {/* Status Summary Card */}
        <div className="mb-6 p-5 rounded-xl bg-surface-container-lowest shadow-[0_4px_20px_rgba(40,44,63,0.06)] border border-surface-variant/30 flex items-center gap-4">
          <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-surface-variant" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4"></circle>
              <circle className="text-tertiary transition-all duration-500" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" stroke-dasharray="175.9" stroke-dashoffset={175.9 - (175.9 * score) / 100} strokeWidth="4" strokeLinecap="round"></circle>
            </svg>
            <span className="absolute font-sans font-bold text-lg text-tertiary">{score}%</span>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant leading-none">Security Rating</p>
            <p className="font-bold text-sm text-on-surface mt-1 leading-none">Instant Secure Extraction Active</p>
          </div>
        </div>

        {/* Checklist Grid */}
        <div className="space-y-4">
          {/* Order History */}
          <label 
            className={`flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest border transition-all cursor-pointer shadow-[0_4px_20px_rgba(40,44,63,0.05)] active:bg-surface-container active:scale-[0.98] ${
              orderHistory ? 'border-primary-container' : 'border-transparent'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary-fixed/30 flex items-center justify-center shrink-0">
                <Receipt className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-on-surface">Order History</p>
                <p className="text-[10px] text-on-surface-variant leading-none mt-1 font-semibold">{orders.length} past meals, prices, and status</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={orderHistory}
              onChange={() => setOrderHistory(!orderHistory)}
              className="w-5 h-5 rounded border-slate-300 text-primary-container focus:ring-primary-container accent-primary-container shrink-0 cursor-pointer" 
            />
          </label>

          {/* Saved Addresses */}
          <label 
            className={`flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest border transition-all cursor-pointer shadow-[0_4px_20px_rgba(40,44,63,0.05)] active:bg-surface-container active:scale-[0.98] ${
              savedAddresses ? 'border-primary-container' : 'border-transparent'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary-fixed/30 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-secondary" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-on-surface">Saved Addresses</p>
                <p className="text-[10px] text-on-surface-variant leading-none mt-1 font-semibold">{addresses.length} physical coordinate profiles</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={savedAddresses}
              onChange={() => setSavedAddresses(!savedAddresses)}
              className="w-5 h-5 rounded border-slate-300 text-primary-container focus:ring-primary-container accent-primary-container shrink-0 cursor-pointer" 
            />
          </label>

          {/* Account Information */}
          <label 
            className={`flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest border transition-all cursor-pointer shadow-[0_4px_20px_rgba(40,44,63,0.05)] active:bg-surface-container active:scale-[0.98] ${
              accountInfo ? 'border-primary-container' : 'border-transparent'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-tertiary-fixed/30 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-tertiary" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-on-surface">Account Information</p>
                <p className="text-[10px] text-on-surface-variant leading-none mt-1 font-semibold">User Profile: {userName}, {userEmail}</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={accountInfo}
              onChange={() => setAccountInfo(!accountInfo)}
              className="w-5 h-5 rounded border-slate-300 text-primary-container focus:ring-primary-container accent-primary-container shrink-0 cursor-pointer" 
            />
          </label>

          {/* Saved Payment Methods */}
          <label 
            className={`flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest border transition-all cursor-pointer shadow-[0_4px_20px_rgba(40,44,63,0.05)] active:bg-surface-container active:scale-[0.98] ${
              savedPayments ? 'border-primary-container' : 'border-transparent'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-on-surface">Saved Payment Methods</p>
                <p className="text-[10px] text-on-surface-variant leading-none mt-1 font-semibold">{paymentMethods.length} tokenized financial accounts</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={savedPayments}
              onChange={() => setSavedPayments(!savedPayments)}
              className="w-5 h-5 rounded border-slate-300 text-primary-container focus:ring-primary-container accent-primary-container shrink-0 cursor-pointer" 
            />
          </label>

          {/* Consent History */}
          <label 
            className={`flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest border transition-all cursor-pointer shadow-[0_4px_20px_rgba(40,44,63,0.05)] active:bg-surface-container active:scale-[0.98] ${
              consentHistory ? 'border-primary-container' : 'border-transparent'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-on-secondary-fixed-variant/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-on-secondary-fixed-variant" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm text-on-surface">Consent &amp; Permissions</p>
                <p className="text-[10px] text-on-surface-variant leading-none mt-1 font-semibold">Location access, targeting &amp; telemetry maps</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={consentHistory}
              onChange={() => setConsentHistory(!consentHistory)}
              className="w-5 h-5 rounded border-slate-300 text-primary-container focus:ring-primary-container accent-primary-container shrink-0 cursor-pointer" 
            />
          </label>
        </div>

        {/* Live Simulator interactive preview container */}
        <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/10 space-y-2 text-left">
          <div className="flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Simulator Feature</span>
          </div>
          <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed">
            The data will be processed on-the-fly and outputted as a formatted, compliant <code className="bg-slate-200 px-1 py-0.5 rounded text-[10px] font-mono">.json</code> file that downloads instantly in your web browser. Try toggling items above to see the output file adapt!
          </p>
        </div>
      </main>

      {/* Bottom Action Area */}
      <div className="fixed bottom-0 left-0 right-0 w-full z-40 bg-surface/90 backdrop-blur-md px-5 pb-5 pt-4 border-t border-slate-100">
        <div className="flex flex-col gap-4 mb-4">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-surface-container">
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <p className="text-[11px] font-semibold text-on-surface-variant leading-normal">
              Click below to package your profile details and export them instantly into a personal structured backup JSON.
            </p>
          </div>
        </div>
        <button 
          onClick={handleGenerate}
          disabled={isPreparing}
          className={`w-full h-14 text-white font-bold text-base rounded-xl shadow-lg active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 ${
            prepareStatus === 'completed'
              ? 'bg-emerald-600'
              : 'bg-primary-container hover:bg-primary'
          }`}
        >
          {prepareStatus === 'idle' && (
            <>
              <span>Compile &amp; Download Data</span>
              <Download className="w-5 h-5" />
            </>
          )}
          {prepareStatus === 'preparing' && (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Compiling Data Package...</span>
            </>
          )}
          {prepareStatus === 'completed' && (
            <>
              <CheckCircle2 className="w-5 h-5 animate-bounce" />
              <span>DPDP Package Downloaded!</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
