import React from 'react';
import { 
  Check, 
  ShieldCheck, 
  Lock,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ScreenType } from '../types';

interface RequestReceivedScreenProps {
  setScreen: (screen: ScreenType) => void;
}

export const RequestReceivedScreen: React.FC<RequestReceivedScreenProps> = ({
  setScreen,
}) => {
  return (
    <div className="flex flex-col bg-background text-on-background antialiased min-h-full overflow-hidden select-none">
      {/* Main Content Canvas */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center relative py-12">
        {/* Abstract Background Element */}
        <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-fixed rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-tertiary-fixed rounded-full blur-3xl"></div>
        </div>

        <div className="z-10 w-full max-w-md space-y-8 animate-scale-in">
          {/* Large Checkmark Illustration */}
          <div className="relative inline-block">
            {/* Outer Ring with Glow */}
            <div className="w-32 h-32 rounded-full border-4 border-tertiary-container/30 flex items-center justify-center shadow-lg relative bg-white/50 backdrop-blur-sm">
              {/* Inner Circle */}
              <div className="w-24 h-24 rounded-full bg-tertiary flex items-center justify-center shadow-md transform hover:scale-105 transition-transform duration-300">
                <Check className="w-12 h-12 text-white stroke-[4]" />
              </div>
            </div>
            {/* Floating Decorative Badge */}
            <div className="absolute -top-2 -right-4 bg-primary-container text-white text-[10px] px-3 py-1 rounded-full font-extrabold shadow-md flex items-center gap-1 animate-bounce">
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>SECURE</span>
            </div>
          </div>

          {/* Headline */}
          <div className="space-y-2">
            <h1 className="font-sans font-extrabold text-[24px] tracking-tight text-on-surface">
              Request Received
            </h1>
            {/* Message with India's DPDP Act */}
            <p className="text-sm font-medium text-secondary px-2 leading-relaxed">
              Your request has been received and will be processed according to <span className="text-on-surface font-extrabold underline decoration-primary decoration-2">India’s DPDP Act</span>.
            </p>
          </div>

          {/* Compliance Status Card */}
          <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/35 shadow-sm text-left flex items-start gap-4 mx-auto max-w-sm">
            <div className="p-2 bg-tertiary-container/10 rounded-lg shrink-0">
              <ShieldCheck className="w-6 h-6 text-tertiary" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-none">Compliance Status</h3>
              <p className="text-xs font-semibold text-on-surface mt-1 leading-normal">
                Data protection protocols active for UID-99281.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="space-y-3 pt-4">
            <button 
              className="w-full bg-primary-container hover:bg-primary text-white active:scale-95 transition-all duration-200 font-bold py-4 rounded-xl shadow-lg shadow-primary-container/20 flex items-center justify-center gap-2"
              onClick={() => setScreen('privacy-dashboard')}
            >
              <span>Back to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              className="w-full bg-transparent border-2 border-slate-200 hover:bg-slate-50 text-on-surface font-bold py-4 rounded-xl transition-all duration-200"
              onClick={() => setScreen('account')}
            >
              Back to Profile
            </button>
          </div>
        </div>

        {/* Footnote/Legal Anchor */}
        <div className="absolute bottom-6 left-0 right-0 px-6 flex flex-col items-center gap-2 opacity-75">
          <div className="flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-secondary" />
            <span className="text-[10px] font-bold text-secondary tracking-wide">End-to-End Encrypted Processing</span>
          </div>
          <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-on-surface-variant/80">
            Transparency • Privacy • Control
          </p>
        </div>
      </main>
    </div>
  );
};
