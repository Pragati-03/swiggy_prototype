import React, { useState } from 'react';
import { 
  ArrowLeft, 
  HelpCircle, 
  Receipt, 
  MapPin, 
  UserX, 
  AlertTriangle, 
  Info,
  Loader2,
  X,
  AlertCircle
} from 'lucide-react';
import { ScreenType } from '../types';

interface DeleteDataScreenProps {
  setScreen: (screen: ScreenType) => void;
  addRequest: (type: 'download' | 'delete' | 'consent-update', details: string) => void;
}

export const DeleteDataScreen: React.FC<DeleteDataScreenProps> = ({
  setScreen,
  addRequest,
}) => {
  const [deleteHistory, setDeleteHistory] = useState(false);
  const [deleteAddresses, setDeleteAddresses] = useState(false);
  const [deleteAccount, setDeleteAccount] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isBtnEnabled = deleteHistory || deleteAddresses || deleteAccount;

  const handleConfirmClick = () => {
    if (isBtnEnabled) {
      setShowModal(true);
    }
  };

  const handleFinalDelete = () => {
    setIsDeleting(true);

    const deletedItems: string[] = [];
    if (deleteHistory) deletedItems.push('Order History');
    if (deleteAddresses) deletedItems.push('Saved Addresses');
    if (deleteAccount) deletedItems.push('Complete Account Closure');

    setTimeout(() => {
      // Add Request Entry
      addRequest('delete', `Delete requested: ${deletedItems.join(', ')}`);
      setIsDeleting(false);
      setShowModal(false);

      // Redirect to success screen
      setScreen('request-received');
    }, 1500);
  };

  return (
    <div className="flex flex-col bg-surface font-body-md text-on-surface min-h-full pb-32 relative overflow-y-auto hide-scrollbar select-none">
      {/* Top App Bar */}
      <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest/20">
        <div className="flex items-center gap-4">
          <button 
            className="p-2 rounded-full hover:bg-surface-variant/50 transition-colors active:scale-90"
            onClick={() => setScreen('privacy-dashboard')}
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="font-sans font-extrabold text-[22px] leading-7 text-primary">Privacy &amp; Data</h1>
        </div>
        <button className="p-2 rounded-full hover:bg-surface-variant/50 transition-colors">
          <HelpCircle className="w-6 h-6 text-on-surface-variant" />
        </button>
      </header>

      <main className="flex-1 px-5 pb-12">
        {/* Context Illustration */}
        <div className="relative w-full h-44 mt-4 rounded-xl overflow-hidden mb-6 shadow-md border border-surface-container-highest/20">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuD5t2VLNL0Dtk0uoMyadWvz18tn7DE6jNvnBK0RMt6He0AzAFNXRqfCY0vzE3FARxsVF9pB_lSx_BJ5pHPbOANTRhX1H7Z1uEodZTPsJwVhXPil6yXobfksshlfYfPy5w0Q8RCrqD5cGG9dyGO1sx3_eOGJ7Cbw7dpUOlDZIvnREjuf56Zl-oIGcTx9ki_GImIF29lveXdynBGbYAvcw2kZZfipdv_MndLLcHSM6lfiOXx8uolRMbB3')` 
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>

        {/* Warning Section */}
        <section className="mb-6 animate-pulse">
          <div className="bg-error-container p-4 rounded-xl flex gap-4 items-start border border-error/10 shadow-sm">
            <AlertTriangle className="w-5 h-5 text-error shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-sm text-on-error-container leading-none mb-1">Permanent Action</h2>
              <p className="text-xs text-on-error-container opacity-90 leading-normal font-semibold">
                Deleting your data is irreversible. Once confirmed, you will lose access to your preferences, past orders, and saved information across all Swiggy services.
              </p>
            </div>
          </div>
        </section>

        {/* Selection List */}
        <section className="space-y-4">
          <p className="text-[10px] font-bold text-secondary uppercase tracking-widest px-1">Select Data to Remove</p>
          
          {/* Item 1: Order History */}
          <label 
            className={`flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border shadow-[0_4px_20px_rgba(40,44,63,0.05)] cursor-pointer hover:bg-surface-container-low transition-all active:scale-[0.98] ${
              deleteHistory ? 'border-primary' : 'border-outline-variant/30'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Receipt className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-sm text-on-surface">Delete Order History</h3>
                <p className="text-[10px] text-secondary leading-none mt-1 font-semibold">Past meals, tracking info, and invoices</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={deleteHistory}
              onChange={() => setDeleteHistory(!deleteHistory)}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary accent-primary shrink-0" 
            />
          </label>

          {/* Item 2: Saved Addresses */}
          <label 
            className={`flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border shadow-[0_4px_20px_rgba(40,44,63,0.05)] cursor-pointer hover:bg-surface-container-low transition-all active:scale-[0.98] ${
              deleteAddresses ? 'border-primary' : 'border-outline-variant/30'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-sm text-on-surface">Delete Saved Addresses</h3>
                <p className="text-[10px] text-secondary leading-none mt-1 font-semibold">Home, office, and other favorites</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={deleteAddresses}
              onChange={() => setDeleteAddresses(!deleteAddresses)}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary accent-primary shrink-0" 
            />
          </label>

          {/* Item 3: Delete Account (Warning Style) */}
          <label 
            className={`flex items-center justify-between p-4 bg-error-container/20 rounded-xl border shadow-[0_4px_20px_rgba(40,44,63,0.05)] cursor-pointer hover:bg-error-container/30 transition-all active:scale-[0.98] ${
              deleteAccount ? 'border-error' : 'border-error/20'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-error/10 flex items-center justify-center shrink-0">
                <UserX className="w-5 h-5 text-error" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-sm text-error">Delete Account</h3>
                <p className="text-[10px] text-on-error-container leading-none mt-1 font-semibold">Complete closure of your Swiggy ID</p>
              </div>
            </div>
            <input 
              type="checkbox" 
              checked={deleteAccount}
              onChange={() => setDeleteAccount(!deleteAccount)}
              className="w-5 h-5 rounded border-error text-error focus:ring-error accent-error shrink-0" 
            />
          </label>
        </section>

        {/* Informational Footer link */}
        <div className="mt-8 p-4 text-center">
          <p className="text-xs text-secondary font-semibold leading-relaxed">
            Need a copy of your data before you leave? <br />
            <button 
              onClick={() => setScreen('download-data')}
              className="text-primary font-extrabold hover:underline mt-1"
            >
              Download Data Archive
            </button>
          </p>
        </div>
      </main>

      {/* Fixed Action Footer */}
      <footer className="fixed bottom-0 left-0 right-0 w-full bg-surface/90 backdrop-blur-md px-5 pt-4 pb-5 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] z-40 border-t border-slate-100">
        <button 
          onClick={handleConfirmClick}
          disabled={!isBtnEnabled}
          className={`w-full py-4 text-white font-bold text-base rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none ${
            deleteAccount ? 'bg-error hover:brightness-110' : 'bg-primary hover:brightness-110'
          }`}
        >
          Confirm Selection
        </button>
      </footer>

      {/* Bottom Sheet Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-t-[24px] p-6 w-full max-w-md shadow-2xl space-y-6 animate-slide-up">
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto"></div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <AlertCircle className="w-8 h-8 text-error" />
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-extrabold text-lg text-on-surface">Are you absolutely sure?</h3>
                <p className="text-xs text-secondary font-medium px-4 leading-relaxed">
                  This action will permanently purge the selected items from our databases. This operation is fully audited under the DPDP Act and cannot be undone.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={handleFinalDelete}
                disabled={isDeleting}
                className="w-full py-4 bg-error hover:bg-error/95 text-white font-bold rounded-xl active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing erasure...</span>
                  </>
                ) : (
                  <span>Yes, Delete My Data</span>
                )}
              </button>
              <button 
                onClick={() => setShowModal(false)}
                disabled={isDeleting}
                className="w-full py-4 bg-transparent text-on-surface font-bold rounded-xl border border-slate-200 hover:bg-slate-50 active:scale-95 transition-all"
              >
                No, Keep My Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
