import React, { useState } from 'react';
import { 
  ArrowLeft, 
  HelpCircle, 
  Shield, 
  Clock, 
  ChevronRight, 
  ArrowRight, 
  Download, 
  Trash2, 
  AlertTriangle,
  Home,
  Search,
  Receipt,
  User,
  Activity,
  X,
  ShieldCheck,
  CheckCircle,
  FileText
} from 'lucide-react';
import { ScreenType, PrivacyRequest } from '../types';

interface PrivacyDashboardScreenProps {
  score: number;
  lastUpdated: string;
  requests: PrivacyRequest[];
  setScreen: (screen: ScreenType) => void;
  clearRequests: () => void;
}

export const PrivacyDashboardScreen: React.FC<PrivacyDashboardScreenProps> = ({
  score,
  lastUpdated,
  requests,
  setScreen,
  clearRequests,
}) => {
  const [viewRequestsModal, setViewRequestsModal] = useState(false);

  // Filter requests
  const activeRequests = requests.filter(r => r.status === 'Pending');

  return (
    <div className="flex flex-col bg-surface min-h-full pb-24 relative select-none">
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-surface-container-highest/20">
        <div className="flex items-center gap-4">
          <button 
            className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90"
            onClick={() => setScreen('account')}
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="font-sans font-extrabold text-[22px] leading-7 text-primary">Privacy &amp; Data</h1>
        </div>
        <button className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90">
          <HelpCircle className="w-6 h-6 text-on-surface-variant" />
        </button>
      </header>

      <main className="px-5 pt-4 flex flex-col gap-6">
        {/* Status & Health Hero Card */}
        <section className="bg-surface-container-lowest rounded-xl p-5 shadow-[0_4px_20px_rgba(40,44,63,0.06)] border border-outline-variant/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">Privacy Protection</span>
              <h2 className="text-xl font-bold text-on-surface mt-1">Status: Active</h2>
            </div>
            <div className="relative h-16 w-16 flex items-center justify-center">
              {/* Circular SVG Progress Ring */}
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle 
                  className="text-surface-container-high" 
                  cx="32" 
                  cy="32" 
                  fill="transparent" 
                  r="28" 
                  stroke="currentColor" 
                  strokeWidth="4" 
                />
                <circle 
                  className="text-tertiary-container transition-all duration-500" 
                  cx="32" 
                  cy="32" 
                  fill="transparent" 
                  r="28" 
                  stroke="currentColor" 
                  strokeDasharray="176" 
                  strokeDashoffset={176 - (176 * score) / 100} 
                  strokeWidth="4" 
                  strokeLinecap="round"
                />
              </svg>
              <ShieldCheck className="w-6 h-6 text-tertiary" />
            </div>
          </div>
          <div className="flex items-center gap-2 bg-surface p-3 rounded-lg border border-surface-container">
            <Clock className="w-4 h-4 text-on-surface-variant" />
            <p className="text-xs font-semibold text-on-surface-variant">
              Last Updated: {lastUpdated}
            </p>
          </div>
        </section>

        {/* Data Requests Counter (Active Monitoring) */}
        <section className="flex flex-col gap-2">
          <h3 className="text-xs font-bold text-secondary uppercase tracking-widest px-1">ACTIVE MONITORING</h3>
          <div 
            onClick={() => setViewRequestsModal(true)}
            className="bg-surface-container-lowest rounded-xl p-4 shadow-[0_4px_20px_rgba(40,44,63,0.06)] flex items-center gap-4 active:scale-[0.98] cursor-pointer hover:bg-surface-bright transition-all border border-surface-container/20"
          >
            <div className="h-12 w-12 rounded-full bg-secondary-container/20 flex items-center justify-center shrink-0">
              <Activity className="w-6 h-6 text-secondary animate-pulse" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-base text-on-surface">Data Requests</p>
              <p className="text-xs text-secondary">{activeRequests.length} Active Requests</p>
            </div>
            <ChevronRight className="w-5 h-5 text-outline-variant" />
          </div>
        </section>

        {/* Action Grid (Security Actions) */}
        <section className="flex flex-col gap-4">
          <h3 className="text-xs font-bold text-secondary uppercase tracking-widest px-1">SECURITY ACTIONS</h3>
          
          {/* Manage Consent (Primary Swiggy Orange) */}
          <button 
            onClick={() => setScreen('manage-consent')}
            className="group w-full bg-primary-container text-white p-5 rounded-xl flex items-center gap-4 active:scale-95 transition-all shadow-[0_4px_20px_rgba(252,128,25,0.2)] hover:brightness-105 hover:shadow-lg"
          >
            <div className="h-12 w-12 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="text-left flex-1">
              <p className="font-bold text-base">Manage Consent</p>
              <p className="text-xs opacity-90 mt-0.5">Control who sees your data</p>
            </div>
            <ArrowRight className="w-5 h-5 text-white transition-transform group-hover:translate-x-1" />
          </button>

          {/* Download Data */}
          <button 
            onClick={() => setScreen('download-data')}
            className="w-full bg-surface-container-lowest border border-outline-variant/30 p-5 rounded-xl flex items-center gap-4 active:scale-95 transition-all shadow-[0_4px_20px_rgba(40,44,63,0.06)] hover:bg-surface-bright"
          >
            <div className="h-12 w-12 rounded-lg bg-secondary-fixed/50 flex items-center justify-center shrink-0">
              <Download className="w-6 h-6 text-on-secondary-fixed-variant" />
            </div>
            <div className="text-left flex-1">
              <p className="font-bold text-base text-on-surface">Download My Data</p>
              <p className="text-xs text-secondary mt-0.5">Get a copy of your activity</p>
            </div>
            <ChevronRight className="w-5 h-5 text-outline-variant" />
          </button>

          {/* Delete Data */}
          <button 
            onClick={() => setScreen('delete-data')}
            className="group w-full bg-surface-container-lowest border border-error/10 p-5 rounded-xl flex items-center gap-4 active:scale-95 transition-all shadow-[0_4px_20px_rgba(40,44,63,0.06)] hover:bg-error-container/10"
          >
            <div className="h-12 w-12 rounded-lg bg-error-container/50 flex items-center justify-center shrink-0">
              <Trash2 className="w-6 h-6 text-error" />
            </div>
            <div className="text-left flex-1">
              <p className="font-bold text-base text-error">Delete My Data</p>
              <p className="text-xs text-on-error-container/70 mt-0.5">Request account erasure</p>
            </div>
            <AlertTriangle className="w-5 h-5 text-error/40 transition-colors group-hover:text-error" />
          </button>
        </section>

        {/* Contextual Footer Image */}
        <div className="w-full h-40 rounded-2xl overflow-hidden mt-2 relative border border-surface-container-highest/20 shadow-inner">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ 
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBrB05Tw2dxd2CXL4Qq8WrsRzQd-EuWi9d92XPzkK7Euh42PK7_eqmHxx-wCTpKJUiBK1bhpem--PYlcKLr2CIdqSGbF4WRjtibrFvzNgivD6pr9Sk9W2vKsfhJO5JDQY1Gz5iWvvRCj_vjGrL8aW6OGSJfo3h8OMVWkfT9Pj7UrwPHj7MnKI1v2K6T7COnhmBmzzYQ0DAxyHzTZPKFuYfC8XyT7VqaCTM7_Lw-H07_EG8dfFfdwR-w')` 
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
        </div>
      </main>

      {/* Active Requests History Modal */}
      {viewRequestsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-on-surface">Compliance Tracking</h3>
                <p className="text-xs text-slate-500 font-medium">Privacy requests under India's DPDP Act</p>
              </div>
              <button onClick={() => setViewRequestsModal(false)} className="p-1 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="max-h-60 overflow-y-auto space-y-3 py-2 pr-1 hide-scrollbar">
              {requests.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm font-bold">No active requests found</p>
                  <p className="text-xs">Your privacy log is fully compliant.</p>
                </div>
              ) : (
                requests.map(req => (
                  <div key={req.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1 relative">
                    <div className="flex justify-between items-start">
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        req.type === 'delete' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {req.type}
                      </span>
                      <span className={`text-[10px] font-bold ${
                        req.status === 'Completed' ? 'text-green-600' : 'text-orange-500'
                      }`}>
                        {req.status}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-800">{req.details}</p>
                    <p className="text-[10px] text-slate-400">{req.date} • UID-{req.id}</p>
                  </div>
                ))
              )}
            </div>

            {requests.length > 0 && (
              <button 
                onClick={() => {
                  if (window.confirm("Are you sure you want to clear your privacy request history?")) {
                    clearRequests();
                    alert("Requests history cleared.");
                  }
                }}
                className="w-full mt-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
              >
                Clear History Logs
              </button>
            )}
          </div>
        </div>
      )}

      {/* Persistent Bottom Nav */}
      <nav className="absolute bottom-0 left-0 right-0 w-full z-40 flex justify-around items-center px-4 py-2 bg-surface border-t border-surface-container shadow-[0_-4px_20px_rgba(40,44,63,0.06)] rounded-t-xl">
        <button 
          onClick={() => alert("Swiggy Home is inactive in this specialized Privacy & Data simulator.")}
          className="flex flex-col items-center justify-center text-secondary py-1"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-1">Home</span>
        </button>
        <button 
          onClick={() => alert("Swiggy Search is inactive in this specialized Privacy & Data simulator.")}
          className="flex flex-col items-center justify-center text-secondary py-1"
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-1">Search</span>
        </button>
        <button 
          onClick={() => alert("Orders section is simulated within your profile privacy tools.")}
          className="flex flex-col items-center justify-center text-secondary py-1"
        >
          <Receipt className="w-5 h-5" />
          <span className="text-[10px] font-bold mt-1">Orders</span>
        </button>
        <button 
          onClick={() => setScreen('account')}
          className="flex flex-col items-center justify-center text-primary-container font-bold py-1"
        >
          <User className="w-5 h-5 fill-current" />
          <span className="text-[10px] font-bold mt-1">Account</span>
        </button>
      </nav>
    </div>
  );
};
