import { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  Smartphone, 
  Activity, 
  Settings, 
  Lock, 
  FileText,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { ScreenType, ConsentSettings, PrivacyRequest, UserProfile, Order, Address, FavouriteRestaurant, PaymentMethod } from './types';
import { AccountScreen } from './components/AccountScreen';
import { PrivacyDashboardScreen } from './components/PrivacyDashboardScreen';
import { ManageConsentScreen } from './components/ManageConsentScreen';
import { DownloadDataScreen } from './components/DownloadDataScreen';
import { DeleteDataScreen } from './components/DeleteDataScreen';
import { RequestReceivedScreen } from './components/RequestReceivedScreen';

export default function App() {
  // Global Profile State (loaded from localStorage for great prototype persistence)
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('swiggy_user_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      name: 'Aryan Sharma',
      phone: '+91 98765 43210',
      email: 'aryan.sharma@email.com',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8f6HOljVpMHUrkg3SNI9GCL_JIz0BUlN9WnqLPMwUuIcbJAmoH6hLF4Zcd77JA_M6h8-TKLbwdS0Bt6Bs330f9eSmVvI4Ff5ajJVGoo6LRuVD929zNl51heXFBADD94sU9z23lGQbqvaCOF9khuRySvKzhivNjkG1MtqKpUPw6omrNOReEAB7-mNLMgUcwB-_d5SXtf1ksVtgYgz4iKtmqnR4DKfr7II0WkPWnrhZWjNcIqVSgvLz',
      swiggyMoney: 450.00,
      membershipActive: true,
    };
  });

  // Global Consent Settings
  const [consentSettings, setConsentSettings] = useState<ConsentSettings>(() => {
    const saved = localStorage.getItem('swiggy_consent_settings');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      locationAccess: true,
      personalizedRecommendations: true,
      marketingNotifications: false,
      thirdPartySharing: false,
      orderHistoryPersonalization: true,
    };
  });

  // Requests History List
  const [requests, setRequests] = useState<PrivacyRequest[]>(() => {
    const saved = localStorage.getItem('swiggy_privacy_requests');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  // Global Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('swiggy_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'SW-89271',
        restaurantName: 'Meghana Foods',
        items: ['1x Special Chicken Biryani', '1x Raita (Extra)', '1x Thums Up (250ml)'],
        totalAmount: 420.00,
        date: '02 Jul 2026',
        status: 'Delivered',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrB05Tw2dxd2CXL4Qq8WrsRzQd-EuWi9d92XPzkK7Euh42PK7_eqmHxx-wCTpKJUiBK1bhpem--PYlcKLr2CIdqSGbF4WRjtibrFvzNgivD6pr9Sk9W2vKsfhJO5JDQY1Gz5iWvvRCj_vjGrL8aW6OGSJfo3h8OMVWkfT9Pj7UrwPHj7MnKI1v2K6T7COnhmBmzzYQ0DAxyHzTZPKFuYfC8XyT7VqaCTM7_Lw-H07_EG8dfFfdwR-w'
      },
      {
        id: 'SW-81622',
        restaurantName: 'Corner House Ice Creams',
        items: ['1x Death by Chocolate', '1x Vanilla Single Scoop'],
        totalAmount: 310.00,
        date: '30 Jun 2026',
        status: 'Delivered',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkBOJOO9vJ79ijZcmAcMzYoB17dlpWNLFddP3e2bsLrUO30tSn9xfY9-nBn7pcZg4_RgOIDLfnTuD3aWkB1ordfIRIvFUB6-BouiCcGrNqIHxfC9rJCkEI36fiX0dOSV4QuF5qzJ260JWkxsuzlRPhKGvi06v7AcTuTiEy05baI2AdvPa-cAAdcAmd9_slb6bPoZmxjmzbxy-SKtOiLiWPdw06KGybBQOYsVUJJydU1yiZMy2nGDZb'
      },
      {
        id: 'SW-71283',
        restaurantName: "Leon's Burgers & Salad",
        items: ['1x Crispy Chicken Burger', '1x Peri Peri Fries'],
        totalAmount: 280.00,
        date: '28 Jun 2026',
        status: 'Cancelled',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5t2VLNL0Dtk0uoMyadWvz18tn7DE6jNvnBK0RMt6He0AzAFNXRqfCY0vzE3FARxsVF9pB_lSx_BJ5pHPbOANTRhX1H7Z1uEodZTPsJwVhXPil6yXobfksshlfYfPy5w0Q8RCrqD5cGG9dyGO1sx3_eOGJ7Cbw7dpUOlDZIvnREjuf56Zl-oIGcTx9ki_GImIF29lveXdynBGbYAvcw2kZZfipdv_MndLLcHSM6lfiOXx8uolRMbB3'
      }
    ];
  });

  // Global Addresses State
  const [addresses, setAddresses] = useState<Address[]>(() => {
    const saved = localStorage.getItem('swiggy_addresses');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: '1',
        label: 'Home',
        details: 'Flat 402, Block B, Silver Oak Apartments, Sector 62, Noida, Uttar Pradesh - 201301',
        landmark: 'Near Fortis Hospital'
      },
      {
        id: '2',
        label: 'Work',
        details: 'Innov8 Coworking, 3rd Floor, Tower A, Cyber City, Phase 2, Gurugram, Haryana - 122002',
        landmark: 'Opposite DLF Phase II Metro Station'
      }
    ];
  });

  // Global Favourites State
  const [favourites, setFavourites] = useState<FavouriteRestaurant[]>(() => {
    const saved = localStorage.getItem('swiggy_favourites');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'f1',
        name: 'Biryani By Kilo',
        cuisine: 'Biryani, Hyderabadi, Mughlai',
        rating: 4.4,
        deliveryTime: '35 mins',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrB05Tw2dxd2CXL4Qq8WrsRzQd-EuWi9d92XPzkK7Euh42PK7_eqmHxx-wCTpKJUiBK1bhpem--PYlcKLr2CIdqSGbF4WRjtibrFvzNgivD6pr9Sk9W2vKsfhJO5JDQY1Gz5iWvvRCj_vjGrL8aW6OGSJfo3h8OMVWkfT9Pj7UrwPHj7MnKI1v2K6T7COnhmBmzzYQ0DAxyHzTZPKFuYfC8XyT7VqaCTM7_Lw-H07_EG8dfFfdwR-w'
      },
      {
        id: 'f2',
        name: 'Toscano',
        cuisine: 'Italian, Pizzas, Gourmet',
        rating: 4.5,
        deliveryTime: '45 mins',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkBOJOO9vJ79ijZcmAcMzYoB17dlpWNLFddP3e2bsLrUO30tSn9xfY9-nBn7pcZg4_RgOIDLfnTuD3aWkB1ordfIRIvFUB6-BouiCcGrNqIHxfC9rJCkEI36fiX0dOSV4QuF5qzJ260JWkxsuzlRPhKGvi06v7AcTuTiEy05baI2AdvPa-cAAdcAmd9_slb6bPoZmxjmzbxy-SKtOiLiWPdw06KGybBQOYsVUJJydU1yiZMy2nGDZb'
      }
    ];
  });

  // Global Payment Methods State
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(() => {
    const saved = localStorage.getItem('swiggy_payment_methods');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'p-1',
        type: 'card',
        name: 'HDFC Bank Credit Card',
        details: '**** **** 4321',
        expiry: '12/28'
      },
      {
        id: 'p-2',
        type: 'upi',
        name: 'Google Pay UPI',
        details: 'aryan@okhdfc'
      },
      {
        id: 'p-3',
        type: 'wallet',
        name: 'Paytm Wallet',
        details: '+91 98765 43210'
      }
    ];
  });


  const [currentScreen, setCurrentScreen] = useState<ScreenType>('account');
  const [showConsole, setShowConsole] = useState(true);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('swiggy_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('swiggy_consent_settings', JSON.stringify(consentSettings));
  }, [consentSettings]);

  useEffect(() => {
    localStorage.setItem('swiggy_privacy_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('swiggy_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('swiggy_addresses', JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem('swiggy_favourites', JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem('swiggy_payment_methods', JSON.stringify(paymentMethods));
  }, [paymentMethods]);


  // Compute dynamic privacy rating score
  const calculateScore = (settings: ConsentSettings) => {
    let score = 40; // Base score
    if (settings.locationAccess) score += 5;
    if (settings.personalizedRecommendations) score += 10;
    if (!settings.marketingNotifications) score += 15;
    if (!settings.thirdPartySharing) score += 20;
    if (settings.orderHistoryPersonalization) score += 15;
    return Math.min(100, score);
  };

  const privacyScore = calculateScore(consentSettings);

  const addRequest = (type: 'download' | 'delete' | 'consent-update', details: string) => {
    const newReq: PrivacyRequest = {
      id: Math.floor(10000 + Math.random() * 90000).toString(),
      type,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }),
      status: 'Pending',
      details,
    };
    setRequests(prev => [newReq, ...prev]);
  };

  const clearRequests = () => {
    setRequests([]);
  };

  const resetAllSettings = () => {
    if (window.confirm("Do you want to restore defaults?")) {
      setConsentSettings({
        locationAccess: true,
        personalizedRecommendations: true,
        marketingNotifications: false,
        thirdPartySharing: false,
        orderHistoryPersonalization: true,
      });
      setUserProfile({
        name: 'Aryan Sharma',
        phone: '+91 98765 43210',
        email: 'aryan.sharma@email.com',
        avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8f6HOljVpMHUrkg3SNI9GCL_JIz0BUlN9WnqLPMwUuIcbJAmoH6hLF4Zcd77JA_M6h8-TKLbwdS0Bt6Bs330f9eSmVvI4Ff5ajJVGoo6LRuVD929zNl51heXFBADD94sU9z23lGQbqvaCOF9khuRySvKzhivNjkG1MtqKpUPw6omrNOReEAB7-mNLMgUcwB-_d5SXtf1ksVtgYgz4iKtmqnR4DKfr7II0WkPWnrhZWjNcIqVSgvLz',
        swiggyMoney: 450.00,
        membershipActive: true,
      });
      setRequests([]);
      setOrders([
        {
          id: 'SW-89271',
          restaurantName: 'Meghana Foods',
          items: ['1x Special Chicken Biryani', '1x Raita (Extra)', '1x Thums Up (250ml)'],
          totalAmount: 420.00,
          date: '02 Jul 2026',
          status: 'Delivered',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrB05Tw2dxd2CXL4Qq8WrsRzQd-EuWi9d92XPzkK7Euh42PK7_eqmHxx-wCTpKJUiBK1bhpem--PYlcKLr2CIdqSGbF4WRjtibrFvzNgivD6pr9Sk9W2vKsfhJO5JDQY1Gz5iWvvRCj_vjGrL8aW6OGSJfo3h8OMVWkfT9Pj7UrwPHj7MnKI1v2K6T7COnhmBmzzYQ0DAxyHzTZPKFuYfC8XyT7VqaCTM7_Lw-H07_EG8dfFfdwR-w'
        },
        {
          id: 'SW-81622',
          restaurantName: 'Corner House Ice Creams',
          items: ['1x Death by Chocolate', '1x Vanilla Single Scoop'],
          totalAmount: 310.00,
          date: '30 Jun 2026',
          status: 'Delivered',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkBOJOO9vJ79ijZcmAcMzYoB17dlpWNLFddP3e2bsLrUO30tSn9xfY9-nBn7pcZg4_RgOIDLfnTuD3aWkB1ordfIRIvFUB6-BouiCcGrNqIHxfC9rJCkEI36fiX0dOSV4QuF5qzJ260JWkxsuzlRPhKGvi06v7AcTuTiEy05baI2AdvPa-cAAdcAmd9_slb6bPoZmxjmzbxy-SKtOiLiWPdw06KGybBQOYsVUJJydU1yiZMy2nGDZb'
        },
        {
          id: 'SW-71283',
          restaurantName: "Leon's Burgers & Salad",
          items: ['1x Crispy Chicken Burger', '1x Peri Peri Fries'],
          totalAmount: 280.00,
          date: '28 Jun 2026',
          status: 'Cancelled',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5t2VLNL0Dtk0uoMyadWvz18tn7DE6jNvnBK0RMt6He0AzAFNXRqfCY0vzE3FARxsVF9pB_lSx_BJ5pHPbOANTRhX1H7Z1uEodZTPsJwVhXPil6yXobfksshlfYfPy5w0Q8RCrqD5cGG9dyGO1sx3_eOGJ7Cbw7dpUOlDZIvnREjuf56Zl-oIGcTx9ki_GImIF29lveXdynBGbYAvcw2kZZfipdv_MndLLcHSM6lfiOXx8uolRMbB3'
        }
      ]);
      setAddresses([
        {
          id: '1',
          label: 'Home',
          details: 'Flat 402, Block B, Silver Oak Apartments, Sector 62, Noida, Uttar Pradesh - 201301',
          landmark: 'Near Fortis Hospital'
        },
        {
          id: '2',
          label: 'Work',
          details: 'Innov8 Coworking, 3rd Floor, Tower A, Cyber City, Phase 2, Gurugram, Haryana - 122002',
          landmark: 'Opposite DLF Phase II Metro Station'
        }
      ]);
      setFavourites([
        {
          id: 'f1',
          name: 'Biryani By Kilo',
          cuisine: 'Biryani, Hyderabadi, Mughlai',
          rating: 4.4,
          deliveryTime: '35 mins',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrB05Tw2dxd2CXL4Qq8WrsRzQd-EuWi9d92XPzkK7Euh42PK7_eqmHxx-wCTpKJUiBK1bhpem--PYlcKLr2CIdqSGbF4WRjtibrFvzNgivD6pr9Sk9W2vKsfhJO5JDQY1Gz5iWvvRCj_vjGrL8aW6OGSJfo3h8OMVWkfT9Pj7UrwPHj7MnKI1v2K6T7COnhmBmzzYQ0DAxyHzTZPKFuYfC8XyT7VqaCTM7_Lw-H07_EG8dfFfdwR-w'
        },
        {
          id: 'f2',
          name: 'Toscano',
          cuisine: 'Italian, Pizzas, Gourmet',
          rating: 4.5,
          deliveryTime: '45 mins',
          image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkBOJOO9vJ79ijZcmAcMzYoB17dlpWNLFddP3e2bsLrUO30tSn9xfY9-nBn7pcZg4_RgOIDLfnTuD3aWkB1ordfIRIvFUB6-BouiCcGrNqIHxfC9rJCkEI36fiX0dOSV4QuF5qzJ260JWkxsuzlRPhKGvi06v7AcTuTiEy05baI2AdvPa-cAAdcAmd9_slb6bPoZmxjmzbxy-SKtOiLiWPdw06KGybBQOYsVUJJydU1yiZMy2nGDZb'
        }
      ]);
      setPaymentMethods([
        {
          id: 'p-1',
          type: 'card',
          name: 'HDFC Bank Credit Card',
          details: '**** **** 4321',
          expiry: '12/28'
        },
        {
          id: 'p-2',
          type: 'upi',
          name: 'Google Pay UPI',
          details: 'aryan@okhdfc'
        },
        {
          id: 'p-3',
          type: 'wallet',
          name: 'Paytm Wallet',
          details: '+91 98765 43210'
        }
      ]);
      setCurrentScreen('account');

      alert("Settings and requests reset to original demo state.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row antialiased">
      
      {/* LEFT PANEL: Interactive Control panel for developers/evaluators (Hidden on Mobile) */}
      <aside className="hidden lg:flex flex-col w-96 bg-slate-950 p-6 border-r border-slate-800 shrink-0 text-slate-300">
        <div className="space-y-6 flex-1 overflow-y-auto hide-scrollbar">
          
          {/* Brand/Title */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-container text-white rounded-xl shadow-lg shadow-primary-container/20">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight text-white leading-tight font-sans">SecurePulse</h2>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Privacy Controller</p>
            </div>
          </div>

          <div className="h-px bg-slate-800" />

          {/* Privacy Score Card */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400">PRIVACY SCORE</span>
              <span className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${
                privacyScore >= 75 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
              }`}>
                {privacyScore >= 75 ? 'Strong' : 'Fair'}
              </span>
            </div>
            <div className="flex items-end gap-3">
              <span className="text-4xl font-extrabold text-white tracking-tight">{privacyScore}%</span>
              <span className="text-[10px] text-slate-500 pb-1">Compliance Health</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-primary-container h-full transition-all duration-500"
                style={{ width: `${privacyScore}%` }}
              />
            </div>
          </div>

          {/* Rapid Screen Navigation (Jump directly to screens) */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Screen Shortcuts</span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { id: 'account', label: '1. Account' },
                { id: 'privacy-dashboard', label: '2. Dashboard' },
                { id: 'manage-consent', label: '3. Consents' },
                { id: 'download-data', label: '4. Download' },
                { id: 'delete-data', label: '5. Delete' },
                { id: 'request-received', label: '6. Splash Success' },
              ].map(scr => (
                <button
                  key={scr.id}
                  onClick={() => setCurrentScreen(scr.id as ScreenType)}
                  className={`py-2 px-3 text-left rounded-lg border font-bold transition-all ${
                    currentScreen === scr.id
                      ? 'bg-primary-container/20 border-primary-container text-white shadow-sm'
                      : 'border-slate-800 hover:bg-slate-900/40 text-slate-400'
                  }`}
                >
                  {scr.label}
                </button>
              ))}
            </div>
          </div>

          {/* DPDP Act info panel */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-xl p-4 text-xs space-y-2">
            <div className="flex items-center gap-2 text-primary-container">
              <Lock className="w-4 h-4 shrink-0" />
              <span className="font-bold">DPDP Compliance</span>
            </div>
            <p className="text-slate-400 leading-normal">
              India's Data Protection &amp; Privacy (DPDP) Act grants users the ultimate rights over their personal digital data, including consent withdrawal and complete deletion request.
            </p>
          </div>

          {/* State Log Terminal */}
          {showConsole && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden text-[10px] font-mono">
              <div className="bg-slate-950 px-3 py-2 border-b border-slate-800 flex justify-between items-center">
                <span className="text-slate-400 flex items-center gap-1.5 font-bold"><Terminal className="w-3.5 h-3.5" /> State Inspector</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <pre className="p-3 max-h-52 overflow-y-auto text-slate-300 hide-scrollbar leading-relaxed">
                {JSON.stringify({
                  screen: currentScreen,
                  score: privacyScore,
                  profile: {
                    name: userProfile.name,
                    phone: userProfile.phone,
                    email: userProfile.email,
                    wallet: `₹${userProfile.swiggyMoney}`
                  },
                  settings: consentSettings,
                  pendingRequests: requests.length,
                }, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Restore Defaults button */}
        <div className="pt-4 border-t border-slate-800 flex flex-col gap-2 text-xs">
          <button 
            onClick={resetAllSettings}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold border border-slate-800 rounded-lg flex items-center justify-center gap-2 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo Settings</span>
          </button>
          <p className="text-[10px] text-center text-slate-600 mt-1">S.I.R.A • Privacy Workspace</p>
        </div>
      </aside>

      {/* RIGHT CONTAINER: Responsive Mockup and view (Full size on Mobile) */}
      <section className="flex-1 flex items-center justify-center p-0 md:p-6 bg-slate-900 relative">
        
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

        {/* Smartphone Mockup Wrapping the app */}
        <div className="w-full md:w-[410px] h-screen md:h-[840px] bg-slate-950 md:rounded-[48px] md:border-[10px] md:border-slate-800 md:shadow-2xl relative flex flex-col overflow-hidden">
          
          {/* Smartphone Speaker / Camera Bar (Hidden on Mobile screen) */}
          <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-slate-800 rounded-b-2xl z-50">
            <div className="w-16 h-1 bg-slate-950 rounded-full mx-auto mt-1" />
          </div>

          {/* Actual Screen Content */}
          <div className="flex-1 overflow-y-auto bg-surface relative hide-scrollbar">
            
            {currentScreen === 'account' && (
              <AccountScreen
                userProfile={userProfile}
                updateUserProfile={setUserProfile}
                setScreen={setCurrentScreen}
                orders={orders}
                setOrders={setOrders}
                addresses={addresses}
                setAddresses={setAddresses}
                favourites={favourites}
                setFavourites={setFavourites}
                consentSettings={consentSettings}
                paymentMethods={paymentMethods}
                setPaymentMethods={setPaymentMethods}
              />
            )}

            {currentScreen === 'privacy-dashboard' && (
              <PrivacyDashboardScreen
                score={privacyScore}
                lastUpdated={requests.length > 0 ? requests[0].date : '24 Oct 2023'}
                requests={requests}
                setScreen={setCurrentScreen}
                clearRequests={clearRequests}
              />
            )}

            {currentScreen === 'manage-consent' && (
              <ManageConsentScreen
                score={privacyScore}
                settings={consentSettings}
                updateSettings={setConsentSettings}
                setScreen={setCurrentScreen}
                addRequest={addRequest}
              />
            )}

            {currentScreen === 'download-data' && (
              <DownloadDataScreen
                score={privacyScore}
                setScreen={setCurrentScreen}
                addRequest={addRequest}
                userEmail={userProfile.email}
                userName={userProfile.name}
                userPhone={userProfile.phone}
                orders={orders}
                addresses={addresses}
                favourites={favourites}
                consentSettings={consentSettings}
                paymentMethods={paymentMethods}
              />
            )}

            {currentScreen === 'delete-data' && (
              <DeleteDataScreen
                setScreen={setCurrentScreen}
                addRequest={addRequest}
              />
            )}

            {currentScreen === 'request-received' && (
              <RequestReceivedScreen
                setScreen={setCurrentScreen}
              />
            )}

          </div>

          {/* Smartphone Bottom Home Bar (Hidden on Mobile screen) */}
          <div className="hidden md:block absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-800 rounded-full z-50" />
        </div>
      </section>
    </div>
  );
}
