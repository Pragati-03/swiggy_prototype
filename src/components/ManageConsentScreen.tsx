import React, { useState } from 'react';
import { 
  ArrowLeft, 
  HelpCircle, 
  MapPin, 
  Sparkles, 
  Bell, 
  Share2, 
  Receipt, 
  Info,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { ConsentSettings, ScreenType } from '../types';

interface ManageConsentScreenProps {
  score: number;
  settings: ConsentSettings;
  updateSettings: (updated: ConsentSettings) => void;
  setScreen: (screen: ScreenType) => void;
  addRequest: (type: 'download' | 'delete' | 'consent-update', details: string) => void;
}

export const ManageConsentScreen: React.FC<ManageConsentScreenProps> = ({
  score,
  settings,
  updateSettings,
  setScreen,
  addRequest,
}) => {
  // Local temporary settings state
  const [localSettings, setLocalSettings] = useState<ConsentSettings>({ ...settings });
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  const handleToggle = (key: keyof ConsentSettings) => {
    setLocalSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setSaveStatus('saving');

    setTimeout(() => {
      // Actually apply state changes globally
      updateSettings(localSettings);
      
      // Add record to the audit/request log
      const enabledCount = Object.values(localSettings).filter(Boolean).length;
      addRequest('consent-update', `Consent updated (${enabledCount}/5 permissions enabled)`);

      setSaveStatus('saved');
      
      setTimeout(() => {
        // Navigate to the Request Received splash screen!
        setScreen('request-received');
      }, 800);
    }, 1200);
  };

  // Compute local temporary score live as they toggle! 
  // This creates a highly responsive, magical feedback loop!
  const computeLiveScore = () => {
    let liveScore = 40; // baseline
    if (localSettings.locationAccess) liveScore += 5;
    if (localSettings.personalizedRecommendations) liveScore += 10;
    if (!localSettings.marketingNotifications) liveScore += 15;
    if (!localSettings.thirdPartySharing) liveScore += 20;
    if (localSettings.orderHistoryPersonalization) liveScore += 15;
    return Math.min(100, liveScore);
  };

  const liveScore = computeLiveScore();

  return (
    <div className="flex flex-col bg-surface min-h-full pb-32 relative select-none">
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest/20">
        <div className="flex items-center gap-4">
          <button 
            className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90"
            onClick={() => setScreen('privacy-dashboard')}
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
          <h1 className="font-sans font-extrabold text-[22px] leading-7 text-primary">Privacy &amp; Data</h1>
        </div>
        <button className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90">
          <HelpCircle className="w-6 h-6 text-on-surface-variant" />
        </button>
      </header>

      <main className="flex-1 px-5 pt-4">
        {/* Summary Card / Hero */}
        <section className="mb-6">
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] flex items-center gap-4 border border-outline-variant/15">
            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-surface-container-highest" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="4"></circle>
                <circle className="text-tertiary transition-all duration-500" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeDasharray="176" strokeDashoffset={176 - (176 * liveScore) / 100} strokeWidth="4" strokeLinecap="round"></circle>
              </svg>
              <span className="absolute font-sans font-bold text-lg text-tertiary">{liveScore}%</span>
            </div>
            <div>
              <h2 className="font-sans font-bold text-lg text-on-surface">Manage Consent</h2>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Your data privacy health is {liveScore >= 75 ? 'strong' : 'fair'}. Refine your preferences below.
              </p>
            </div>
          </div>
        </section>

        {/* Consent List */}
        <section className="space-y-4">
          {/* Location Access */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] border border-transparent transition-all hover:border-outline-variant/30">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-on-surface">Location Access</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    We use this to show you the best nearby restaurants and estimate delivery times accurately for your doorstep.
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                <input 
                  type="checkbox" 
                  checked={localSettings.locationAccess} 
                  onChange={() => handleToggle('locationAccess')}
                  className="sr-only peer" 
                />
                <div className="w-12 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container"></div>
              </label>
            </div>
          </div>

          {/* Personalized Recommendations */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] border border-transparent transition-all hover:border-outline-variant/30">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-secondary" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-on-surface">Personalized Recommendations</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Our concierge AI curates menus based on your flavor profile and previous cravings to save you time.
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                <input 
                  type="checkbox" 
                  checked={localSettings.personalizedRecommendations} 
                  onChange={() => handleToggle('personalizedRecommendations')}
                  className="sr-only peer" 
                />
                <div className="w-12 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container"></div>
              </label>
            </div>
          </div>

          {/* Marketing Notifications */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] border border-transparent transition-all hover:border-outline-variant/30">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center shrink-0">
                  <Bell className="w-5 h-5 text-tertiary" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-on-surface">Marketing Notifications</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Stay updated with exclusive weekend deals, festive discounts, and loyalty rewards curated just for you.
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                <input 
                  type="checkbox" 
                  checked={localSettings.marketingNotifications} 
                  onChange={() => handleToggle('marketingNotifications')}
                  className="sr-only peer" 
                />
                <div className="w-12 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container"></div>
              </label>
            </div>
          </div>

          {/* Third-party Data Sharing */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] border border-transparent transition-all hover:border-outline-variant/30">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center shrink-0">
                  <Share2 className="w-5 h-5 text-on-surface-variant" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-on-surface">Third-party Data Sharing</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Allows us to share anonymized trends with brand partners to improve product availability in your region.
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                <input 
                  type="checkbox" 
                  checked={localSettings.thirdPartySharing} 
                  onChange={() => handleToggle('thirdPartySharing')}
                  className="sr-only peer" 
                />
                <div className="w-12 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container"></div>
              </label>
            </div>
          </div>

          {/* Order History Personalization */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] border border-transparent transition-all hover:border-outline-variant/30">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <Receipt className="w-5 h-5 text-primary" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-on-surface">Order History Personalization</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    We remember your "usuals" and favorite custom modifiers to make re-ordering a single-tap experience.
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                <input 
                  type="checkbox" 
                  checked={localSettings.orderHistoryPersonalization} 
                  onChange={() => handleToggle('orderHistoryPersonalization')}
                  className="sr-only peer" 
                />
                <div className="w-12 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-container"></div>
              </label>
            </div>
          </div>

          {/* Transparency Disclaimer */}
          <div className="p-4 flex gap-3 items-start opacity-75 bg-slate-50 rounded-xl border border-slate-100">
            <Info className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
            <p className="text-[11px] font-semibold text-on-surface-variant leading-normal">
              Changes take effect immediately. Under DPDP regulations, you can withdraw consent at any time. Some features may be limited if specific permissions are disabled.
            </p>
          </div>
        </section>
      </main>

      {/* Sticky Primary CTA */}
      <footer className="fixed bottom-0 left-0 right-0 w-full bg-surface/85 backdrop-blur-md p-5 border-t border-outline-variant/10 flex flex-col items-center z-40">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className={`w-full py-4 rounded-xl font-bold text-base shadow-lg transition-all active:scale-95 duration-200 flex items-center justify-center gap-2 ${
            saveStatus === 'saved'
              ? 'bg-tertiary-container text-white'
              : 'bg-primary-container text-white hover:brightness-105'
          }`}
        >
          {saveStatus === 'idle' && (
            <span>Save Changes</span>
          )}
          {saveStatus === 'saving' && (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Saving Preferences...</span>
            </>
          )}
          {saveStatus === 'saved' && (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>Saved Successfully</span>
            </>
          )}
        </button>
      </footer>
    </div>
  );
};
