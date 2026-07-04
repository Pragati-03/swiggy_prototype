import React, { useState } from 'react';
import { 
  ArrowLeft, 
  HelpCircle, 
  ChevronRight, 
  Receipt, 
  MapPin, 
  Heart, 
  CreditCard, 
  Settings, 
  User, 
  Search, 
  Home, 
  ShieldAlert, 
  Award,
  Wallet,
  X,
  Check,
  Plus,
  Trash2,
  AlertCircle,
  Sparkles,
  ShoppingBag,
  Map,
  BadgeAlert,
  Lock,
  Bell,
  Globe,
  RefreshCw,
  Smartphone
} from 'lucide-react';
import { UserProfile, ScreenType, Order, Address, FavouriteRestaurant, ConsentSettings, PaymentMethod } from '../types';

interface AccountScreenProps {
  userProfile: UserProfile;
  updateUserProfile: (updated: UserProfile) => void;
  setScreen: (screen: ScreenType) => void;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  addresses: Address[];
  setAddresses: React.Dispatch<React.SetStateAction<Address[]>>;
  favourites: FavouriteRestaurant[];
  setFavourites: React.Dispatch<React.SetStateAction<FavouriteRestaurant[]>>;
  consentSettings: ConsentSettings;
  paymentMethods: PaymentMethod[];
  setPaymentMethods: React.Dispatch<React.SetStateAction<PaymentMethod[]>>;
}


export const AccountScreen: React.FC<AccountScreenProps> = ({
  userProfile,
  updateUserProfile,
  setScreen,
  orders,
  setOrders,
  addresses,
  setAddresses,
  favourites,
  setFavourites,
  consentSettings,
  paymentMethods,
  setPaymentMethods
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(userProfile.name);
  const [editPhone, setEditPhone] = useState(userProfile.phone);
  const [editEmail, setEditEmail] = useState(userProfile.email);
  const [isAddingMoney, setIsAddingMoney] = useState(false);
  const [addAmount, setAddAmount] = useState('500');

  // Sub-screen states
  const [activeSubScreen, setActiveSubScreen] = useState<'none' | 'orders' | 'addresses' | 'favourites' | 'payments' | 'settings'>('none');

  // Interactive state inside Settings
  const [notifSMS, setNotifSMS] = useState(true);
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifWhatsApp, setNotifWhatsApp] = useState(false);
  const [notifPush, setNotifPush] = useState(true);
  const [selectedLang, setSelectedLang] = useState('English');
  const [selectedThemeMode, setSelectedThemeMode] = useState('Always Off');
  const [cacheCleared, setCacheCleared] = useState(false);
  const [cacheSize, setCacheSize] = useState('4.8 MB');
  const [activeSessions, setActiveSessions] = useState([
    { id: 's1', device: 'iPhone 15 Pro • Active Now', location: 'Noida (IP: 103.45.201.33)' },
    { id: 's2', device: 'Google Chrome • Active 2h ago', location: 'Delhi (IP: 182.11.90.12)' },
    { id: 's3', device: 'iPad Pro • Active 1d ago', location: 'Bengaluru (IP: 49.36.21.199)' }
  ]);

  // Interactive state inside Payments & Refunds
  const [isAddingPayment, setIsAddingPayment] = useState(false);
  const [newPaymentType, setNewPaymentType] = useState<'card' | 'upi' | 'wallet'>('card');
  const [newPaymentName, setNewPaymentName] = useState('Visa Credit Card');
  const [newPaymentDetails, setNewPaymentDetails] = useState('');
  const [newPaymentExpiry, setNewPaymentExpiry] = useState('');


  // Interactive state inside Orders
  const [orderQuery, setOrderQuery] = useState('');
  const [repeatSuccessMsg, setRepeatSuccessMsg] = useState('');

  // Interactive state inside Addresses
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddrLabel, setNewAddrLabel] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [newAddrDetails, setNewAddrDetails] = useState('');
  const [newAddrLandmark, setNewAddrLandmark] = useState('');

  // Save profile changes
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      ...userProfile,
      name: editName,
      phone: editPhone,
      email: editEmail,
    });
    setIsEditing(false);
  };

  // Add Money
  const handleAddMoney = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(addAmount);
    if (!isNaN(amt) && amt > 0) {
      updateUserProfile({
        ...userProfile,
        swiggyMoney: userProfile.swiggyMoney + amt,
      });
      setIsAddingMoney(false);
    }
  };

  // Repeat an Order
  const handleRepeatOrder = (order: Order) => {
    if (userProfile.swiggyMoney < order.totalAmount) {
      alert(`Insufficient Swiggy Money! Order costs ₹${order.totalAmount.toFixed(2)}, but you only have ₹${userProfile.swiggyMoney.toFixed(2)}. Please add money first.`);
      return;
    }

    // Deduct money
    const remainingMoney = userProfile.swiggyMoney - order.totalAmount;
    updateUserProfile({
      ...userProfile,
      swiggyMoney: remainingMoney
    });

    // Create a new order
    const newOrder: Order = {
      id: `SW-${Math.floor(10000 + Math.random() * 90000)}`,
      restaurantName: order.restaurantName,
      items: [...order.items],
      totalAmount: order.totalAmount,
      date: 'Today, Just Now',
      status: 'Delivered',
      image: order.image
    };

    setOrders(prev => [newOrder, ...prev]);
    setRepeatSuccessMsg(`Successfully ordered from ${order.restaurantName}! ₹${order.totalAmount.toFixed(2)} deducted from Swiggy Money.`);
    
    // Auto-clear message after 4 seconds
    setTimeout(() => {
      setRepeatSuccessMsg('');
    }, 4000);
  };

  // Delete saved address
  const handleDeleteAddress = (id: string) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
  };

  // Delete payment method
  const handleDeletePayment = (id: string) => {
    setPaymentMethods(prev => prev.filter(p => p.id !== id));
  };

  // Add payment method
  const handleSavePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPaymentName.trim() || !newPaymentDetails.trim()) {
      alert("Please fill out name and details");
      return;
    }

    const newPay: PaymentMethod = {
      id: `p-${Math.random()}`,
      type: newPaymentType,
      name: newPaymentName,
      details: newPaymentDetails,
      expiry: newPaymentType === 'card' ? (newPaymentExpiry || undefined) : undefined
    };

    setPaymentMethods(prev => [...prev, newPay]);
    setIsAddingPayment(false);
    setNewPaymentName('');
    setNewPaymentDetails('');
    setNewPaymentExpiry('');
  };


  // Add saved address
  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddrDetails.trim()) {
      alert("Please enter address details");
      return;
    }

    const newAddr: Address = {
      id: Math.random().toString(),
      label: newAddrLabel,
      details: newAddrDetails,
      landmark: newAddrLandmark || undefined
    };

    setAddresses(prev => [...prev, newAddr]);
    setIsAddingAddress(false);
    setNewAddrDetails('');
    setNewAddrLandmark('');
  };

  // Toggle Favourites
  const handleToggleFavourite = (id: string) => {
    setFavourites(prev => prev.filter(fav => fav.id !== id));
  };

  // Add Popular restaurant to Favourites
  const handleAddPopularFav = (restName: string, cuisine: string, deliveryTime: string) => {
    // Check if already in favourites
    if (favourites.some(fav => fav.name.toLowerCase() === restName.toLowerCase())) {
      alert(`${restName} is already in your Favourites!`);
      return;
    }

    const newFav: FavouriteRestaurant = {
      id: `f-${Math.random()}`,
      name: restName,
      cuisine,
      rating: parseFloat((4.0 + Math.random() * 0.9).toFixed(1)),
      deliveryTime,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrB05Tw2dxd2CXL4Qq8WrsRzQd-EuWi9d92XPzkK7Euh42PK7_eqmHxx-wCTpKJUiBK1bhpem--PYlcKLr2CIdqSGbF4WRjtibrFvzNgivD6pr9Sk9W2vKsfhJO5JDQY1Gz5iWvvRCj_vjGrL8aW6OGSJfo3h8OMVWkfT9Pj7UrwPHj7MnKI1v2K6T7COnhmBmzzYQ0DAxyHzTZPKFuYfC8XyT7VqaCTM7_Lw-H07_EG8dfFfdwR-w'
    };

    setFavourites(prev => [...prev, newFav]);
  };

  return (
    <div className="flex flex-col bg-surface min-h-full pb-24 relative select-none">
      
      {/* ================= MAIN ACCOUNT SCREEN ================= */}
      {activeSubScreen === 'none' && (
        <>
          {/* Top App Bar */}
          <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-surface-container-highest/20">
            <div className="flex items-center gap-4">
              <button 
                className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90"
                onClick={() => alert("Currently at Account screen. Open 'Privacy & Data' below to explore India's DPDP features!")}
              >
                <ArrowLeft className="w-6 h-6 text-on-surface" />
              </button>
              <h1 className="font-sans font-extrabold text-[22px] leading-7 text-on-surface">Account</h1>
            </div>
            <button className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90">
              <HelpCircle className="w-6 h-6 text-on-surface" />
            </button>
          </header>

          <main className="px-5 pt-4">
            {/* Profile Header Section */}
            <section className="mb-6 animate-fade-in">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h2 className="text-2xl font-extrabold tracking-tight text-on-surface leading-tight font-sans">
                    {userProfile.name}
                  </h2>
                  <p className="text-sm font-medium text-secondary leading-tight">
                    {userProfile.phone} • {userProfile.email}
                  </p>
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="text-primary font-bold text-xs tracking-wider uppercase mt-2 flex items-center gap-1 active:scale-95 transition-transform"
                  >
                    EDIT PROFILE
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-2 border-primary-container overflow-hidden shadow-md">
                    <img 
                      className="w-full h-full object-cover" 
                      alt="Professional studio portrait of Aryan Sharma" 
                      referrerPolicy="no-referrer"
                      src={userProfile.avatarUrl} 
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Bento Grid Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div 
                onClick={() => setIsAddingMoney(true)}
                className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] flex flex-col gap-1 active:scale-95 cursor-pointer hover:bg-surface-bright transition-all border border-surface-container/40"
              >
                <Wallet className="w-5 h-5 text-primary-container" />
                <span className="text-xs font-semibold text-secondary uppercase tracking-widest leading-none mt-1">Swiggy Money</span>
                <span className="text-xl font-bold text-on-surface mt-1">₹{userProfile.swiggyMoney.toFixed(2)}</span>
                <span className="text-[10px] text-primary mt-1 font-semibold hover:underline">+ Add Money</span>
              </div>
              <div 
                onClick={() => alert("Swiggy One is premium! Free delivery is active for all orders.")}
                className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] flex flex-col gap-1 active:scale-95 cursor-pointer hover:bg-surface-bright transition-all border border-surface-container/40"
              >
                <Award className="w-5 h-5 text-tertiary" />
                <span className="text-xs font-semibold text-secondary uppercase tracking-widest leading-none mt-1">One Membership</span>
                <span className="text-xl font-bold text-on-surface mt-1">
                  {userProfile.membershipActive ? 'Active' : 'Inactive'}
                </span>
                <span className="text-[10px] text-tertiary mt-1 font-semibold">Premium Active</span>
              </div>
            </div>

            {/* Vertical Menu List */}
            <section className="space-y-4">
              {/* Privacy & Data - Prominent Item */}
              <div 
                className="bg-surface-container-lowest p-4 rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.08)] flex items-center justify-between active:scale-[0.98] cursor-pointer border-l-4 border-primary hover:bg-surface-bright transition-all"
                onClick={() => setScreen('privacy-dashboard')}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-on-surface">Privacy &amp; Data</span>
                      <span className="bg-primary-container text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-tight">New</span>
                    </div>
                    <p className="text-xs text-secondary leading-normal">Manage permissions and data health</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-outline-variant" />
              </div>

              {/* Standard List Items with full sub-screen loading */}
              <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] overflow-hidden border border-surface-container/40">
                {[
                  { label: 'My Orders', icon: Receipt, value: 'orders', detailText: `${orders.length} orders tracked` },
                  { label: 'Manage Addresses', icon: MapPin, value: 'addresses', detailText: `${addresses.length} locations saved` },
                  { label: 'Favourites', icon: Heart, value: 'favourites', detailText: `${favourites.length} active selections` },
                ].map((item, index) => {
                  const IconComp = item.icon;
                  return (
                    <div 
                      key={index}
                      onClick={() => setActiveSubScreen(item.value as any)}
                      className="p-4 flex items-center justify-between border-b border-surface-container last:border-b-0 active:bg-surface-container-low cursor-pointer hover:bg-surface-bright transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <IconComp className="w-5 h-5 text-secondary" />
                        <div className="text-left">
                          <span className="font-bold text-sm text-on-surface block leading-tight">{item.label}</span>
                          <span className="text-[10px] font-semibold text-secondary">{item.detailText}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-outline-variant" />
                    </div>
                  );
                })}
              </div>

              <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(40,44,63,0.06)] overflow-hidden border border-surface-container/40">
                <div 
                  onClick={() => setActiveSubScreen('payments')}
                  className="p-4 flex items-center justify-between border-b border-surface-container active:bg-surface-container-low cursor-pointer hover:bg-surface-bright transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <CreditCard className="w-5 h-5 text-secondary" />
                    <div className="text-left">
                      <span className="font-bold text-sm text-on-surface block leading-tight">Payments &amp; Refunds</span>
                      <span className="text-[10px] font-semibold text-secondary">{paymentMethods.length} saved payment modes</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-outline-variant" />
                </div>
                <div 
                  onClick={() => setActiveSubScreen('settings')}
                  className="p-4 flex items-center justify-between active:bg-surface-container-low cursor-pointer hover:bg-surface-bright transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Settings className="w-5 h-5 text-secondary" />
                    <div className="text-left">
                      <span className="font-bold text-sm text-on-surface block leading-tight">Settings</span>
                      <span className="text-[10px] font-semibold text-secondary">{selectedLang} • {activeSessions.length} active sessions</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-outline-variant" />
                </div>
              </div>

              {/* Logout Link */}
              <div className="pt-4 flex justify-center">
                <button 
                  onClick={() => {
                    if (window.confirm("Do you want to log out of Aryan Sharma's profile?")) {
                      alert("Demo logged out successfully!");
                    }
                  }}
                  className="font-bold text-base text-error px-8 py-3 rounded-full hover:bg-error/5 active:scale-95 transition-all"
                >
                  Logout
                </button>
              </div>
              <div className="text-center text-outline-variant text-[10px] font-semibold tracking-widest uppercase pb-6">
                Version 5.24.1 (892)
              </div>
            </section>
          </main>
        </>
      )}

      {/* ================= SUB SCREEN: MY ORDERS ================= */}
      {activeSubScreen === 'orders' && (
        <div className="absolute inset-0 z-40 bg-surface flex flex-col animate-slide-up pb-16">
          <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest/20 shrink-0">
            <div className="flex items-center gap-4">
              <button 
                className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90"
                onClick={() => { setActiveSubScreen('none'); setOrderQuery(''); }}
              >
                <ArrowLeft className="w-6 h-6 text-on-surface" />
              </button>
              <h1 className="font-sans font-extrabold text-[22px] leading-7 text-on-surface">My Orders</h1>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto hide-scrollbar px-5 py-4 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-secondary" />
              <input 
                type="text" 
                placeholder="Search restaurant, food..." 
                value={orderQuery}
                onChange={e => setOrderQuery(e.target.value)}
                className="w-full bg-surface-container px-10 py-3 rounded-xl border-none focus:ring-2 focus:ring-primary-container text-sm font-semibold placeholder:text-secondary text-on-surface outline-none"
              />
              {orderQuery && (
                <button onClick={() => setOrderQuery('')} className="absolute right-3.5 top-3.5">
                  <X className="w-4 h-4 text-secondary" />
                </button>
              )}
            </div>

            {/* Success feedback notification */}
            {repeatSuccessMsg && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl flex gap-3 items-start animate-pulse">
                <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-xs text-emerald-400 font-bold leading-normal">{repeatSuccessMsg}</p>
              </div>
            )}

            {/* Privacy Rules Banner */}
            <div className={`p-4 rounded-xl border flex gap-3 items-start ${
              consentSettings.orderHistoryPersonalization 
                ? 'bg-primary-container/10 border-primary-container/20 text-on-surface' 
                : 'bg-amber-500/10 border-amber-500/20 text-on-surface'
            }`}>
              <ShieldAlert className={`w-5 h-5 shrink-0 mt-0.5 ${consentSettings.orderHistoryPersonalization ? 'text-primary' : 'text-amber-500'}`} />
              <div>
                <h4 className="font-bold text-xs">Order History Personalization</h4>
                <p className="text-[11px] font-semibold text-secondary leading-normal mt-0.5">
                  {consentSettings.orderHistoryPersonalization 
                    ? "Active: Swiggy’s AI curates recommendation metrics based on your favorite dishes." 
                    : "🔒 Anonymized: Personalized meal suggestions are locked out on server-side databases."}
                </p>
              </div>
            </div>

            {/* List of orders */}
            <div className="space-y-4 pt-2">
              {orders
                .filter(o => o.restaurantName.toLowerCase().includes(orderQuery.toLowerCase()) || o.items.some(it => it.toLowerCase().includes(orderQuery.toLowerCase())))
                .map((order, idx) => (
                  <div key={order.id} className="p-4 rounded-xl bg-surface-container-lowest border border-surface-container shadow-[0_4px_20px_rgba(40,44,63,0.04)] flex flex-col gap-3">
                    <div className="flex gap-4 items-start">
                      <img src={order.image} className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-100" alt={order.restaurantName} />
                      <div className="flex-1 text-left min-w-0">
                        <div className="flex justify-between items-start gap-1">
                          <h3 className="font-bold text-sm text-on-surface truncate">{order.restaurantName}</h3>
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                            order.status === 'Delivered' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'
                          }`}>{order.status}</span>
                        </div>
                        <p className="text-[10px] text-secondary font-semibold leading-none mt-1">{order.date} • Order {order.id}</p>
                        <p className="text-xs text-on-surface font-semibold mt-2 line-clamp-2">{order.items.join(', ')}</p>
                      </div>
                    </div>
                    <div className="h-px bg-surface-container/60" />
                    <div className="flex justify-between items-center">
                      <span className="font-extrabold text-sm text-on-surface">₹{order.totalAmount.toFixed(2)}</span>
                      <button 
                        onClick={() => handleRepeatOrder(order)}
                        className="px-4 py-2 bg-primary-container hover:bg-primary text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 active:scale-95"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Repeat Order</span>
                      </button>
                    </div>
                  </div>
                ))}

              {orders.filter(o => o.restaurantName.toLowerCase().includes(orderQuery.toLowerCase())).length === 0 && (
                <div className="text-center py-12 text-secondary font-semibold text-sm">
                  No past orders found.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= SUB SCREEN: MANAGE ADDRESSES ================= */}
      {activeSubScreen === 'addresses' && (
        <div className="absolute inset-0 z-40 bg-surface flex flex-col animate-slide-up pb-16">
          <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest/20 shrink-0">
            <div className="flex items-center gap-4">
              <button 
                className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90"
                onClick={() => { setActiveSubScreen('none'); setIsAddingAddress(false); }}
              >
                <ArrowLeft className="w-6 h-6 text-on-surface" />
              </button>
              <h1 className="font-sans font-extrabold text-[22px] leading-7 text-on-surface">Saved Addresses</h1>
            </div>
            {!isAddingAddress && (
              <button 
                onClick={() => setIsAddingAddress(true)}
                className="p-2 rounded-full bg-primary-container/15 hover:bg-primary-container/30 transition-colors active:scale-90"
              >
                <Plus className="w-5 h-5 text-primary" />
              </button>
            )}
          </header>

          <div className="flex-1 overflow-y-auto hide-scrollbar px-5 py-4 space-y-4">
            
            {/* Real-time Location consent hint */}
            <div className="bg-primary/5 border border-primary/25 p-4 rounded-xl flex gap-3 items-start">
              <Map className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-on-surface">Coordinates &amp; DPDP Act</h4>
                <p className="text-[10px] text-secondary font-medium leading-relaxed mt-0.5">
                  Saved delivery hubs are fully audited. Under India's Data Protection Act, you can request permanent coordinate erasure from our active physical logs.
                </p>
              </div>
            </div>

            {/* Add Address Form Toggle */}
            {isAddingAddress ? (
              <form onSubmit={handleSaveAddress} className="p-4 rounded-xl bg-surface-container-lowest border-2 border-primary-container/30 space-y-4 animate-scale-in">
                <div className="flex justify-between items-center">
                  <h3 className="font-sans font-extrabold text-sm text-on-surface">Add New Location</h3>
                  <button type="button" onClick={() => setIsAddingAddress(false)} className="text-secondary hover:text-on-surface">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Label Selector */}
                <div>
                  <span className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-1.5">Address Type</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Home', 'Work', 'Other'] as const).map(lbl => (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => setNewAddrLabel(lbl)}
                        className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                          newAddrLabel === lbl
                            ? 'bg-primary-container/10 border-primary-container text-primary'
                            : 'bg-transparent border-surface-container text-secondary hover:bg-slate-50'
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Details Input */}
                <div>
                  <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-1">Full Address Details</label>
                  <textarea
                    rows={3}
                    placeholder="Flat/House No, Building, Street, Area..."
                    value={newAddrDetails}
                    onChange={e => setNewAddrDetails(e.target.value)}
                    className="w-full px-3 py-2 border border-surface-container rounded-lg text-xs font-semibold placeholder:text-secondary text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container outline-none resize-none"
                    required
                  />
                </div>

                {/* Landmark Input */}
                <div>
                  <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-1">Landmark (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Near Fortis Hospital"
                    value={newAddrLandmark}
                    onChange={e => setNewAddrLandmark(e.target.value)}
                    className="w-full px-3 py-2 border border-surface-container rounded-lg text-xs font-semibold placeholder:text-secondary text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-primary-container hover:bg-primary text-white font-bold rounded-xl text-xs active:scale-95 transition-all"
                >
                  Save Address
                </button>
              </form>
            ) : (
              <button 
                onClick={() => setIsAddingAddress(true)}
                className="w-full py-3 border-2 border-dashed border-primary-container/40 hover:border-primary-container hover:bg-primary-container/5 rounded-xl flex items-center justify-center gap-2 text-primary font-bold text-sm transition-all"
              >
                <Plus className="w-5 h-5" />
                <span>Add New Address</span>
              </button>
            )}

            {/* List of saved addresses */}
            <div className="space-y-4 pt-2">
              {addresses.map(addr => (
                <div key={addr.id} className="p-4 rounded-xl bg-surface-container-lowest border border-surface-container shadow-[0_4px_20px_rgba(40,44,63,0.04)] flex justify-between items-start gap-4">
                  <div className="flex gap-3.5 items-start">
                    <div className="w-9 h-9 rounded-lg bg-primary-container/10 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-left space-y-1">
                      <span className="font-extrabold text-sm text-on-surface uppercase tracking-wide">{addr.label}</span>
                      <p className="text-xs text-on-surface font-semibold leading-relaxed">{addr.details}</p>
                      {addr.landmark && (
                        <span className="inline-block text-[10px] font-bold text-secondary">Landmark: {addr.landmark}</span>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="p-1.5 rounded-lg hover:bg-rose-500/10 text-secondary hover:text-rose-500 transition-colors shrink-0"
                    title="Delete Address"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {addresses.length === 0 && (
                <div className="text-center py-12 text-secondary font-semibold text-sm">
                  No saved addresses found.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= SUB SCREEN: FAVOURITES ================= */}
      {activeSubScreen === 'favourites' && (
        <div className="absolute inset-0 z-40 bg-surface flex flex-col animate-slide-up pb-16">
          <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest/20 shrink-0">
            <div className="flex items-center gap-4">
              <button 
                className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90"
                onClick={() => setActiveSubScreen('none')}
              >
                <ArrowLeft className="w-6 h-6 text-on-surface" />
              </button>
              <h1 className="font-sans font-extrabold text-[22px] leading-7 text-on-surface">Favourites</h1>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto hide-scrollbar px-5 py-4 space-y-4">
            
            {/* Personalization state notice */}
            <div className={`p-4 rounded-xl border flex gap-3 items-start ${
              consentSettings.personalizedRecommendations 
                ? 'bg-tertiary-container/15 border-tertiary-container/30 text-on-surface' 
                : 'bg-slate-100 border-slate-200 text-on-surface'
            }`}>
              <Sparkles className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs">Favourites Sync Strategy</h4>
                <p className="text-[10px] text-secondary font-medium leading-relaxed mt-0.5">
                  {consentSettings.personalizedRecommendations 
                    ? "Your preferences are actively mapped to curate similar gourmet profiles." 
                    : "🔒 Saved offline on this device. Under India’s DPDP standards, this list is kept local and isolated from Swiggy cloud targeting engines."}
                </p>
              </div>
            </div>

            {/* Quick Add Suggestions */}
            <div className="space-y-2 text-left">
              <span className="block text-[10px] font-bold text-secondary uppercase tracking-widest">Popular Near Noida/Gurugram</span>
              <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
                {[
                  { name: 'Sangeetha Veg', cuisine: 'South Indian', delivery: '20m' },
                  { name: 'Toscano Pizza', cuisine: 'Gourmet Italian', delivery: '45m' },
                  { name: 'Leon\'s Burgers', cuisine: 'American Burgers', delivery: '25m' }
                ].map(suggest => (
                  <button
                    key={suggest.name}
                    onClick={() => handleAddPopularFav(suggest.name, suggest.cuisine, suggest.delivery)}
                    className="shrink-0 bg-surface-container-lowest hover:bg-slate-50 border border-surface-container px-3 py-1.5 rounded-lg text-xs font-bold text-primary flex items-center gap-1 active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{suggest.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Favourites list */}
            <div className="space-y-4 pt-2">
              {favourites.map(fav => (
                <div key={fav.id} className="p-3.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-[0_4px_20px_rgba(40,44,63,0.04)] flex justify-between items-center gap-4">
                  <div className="flex gap-4 items-center min-w-0">
                    <img src={fav.image} className="w-12 h-12 rounded-lg object-cover shrink-0 border border-slate-100" alt={fav.name} />
                    <div className="text-left min-w-0">
                      <h3 className="font-bold text-sm text-on-surface truncate leading-tight">{fav.name}</h3>
                      <p className="text-[10px] text-secondary font-semibold truncate mt-0.5">{fav.cuisine}</p>
                      <div className="flex items-center gap-2 mt-1 leading-none">
                        <span className="text-[10px] font-extrabold text-amber-500 flex items-center gap-0.5">⭐ {fav.rating}</span>
                        <span className="text-[10px] text-secondary font-bold">• {fav.deliveryTime}</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleToggleFavourite(fav.id)}
                    className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-500 rounded-full transition-colors shrink-0 active:scale-90"
                    title="Remove from favourites"
                  >
                    <Heart className="w-4 h-4 fill-current text-rose-500" />
                  </button>
                </div>
              ))}

              {favourites.length === 0 && (
                <div className="text-center py-12 text-secondary font-semibold text-sm">
                  No favorites added yet. Click suggestions above to add some popular local outlets!
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= SUB SCREEN: PAYMENTS & REFUNDS ================= */}
      {activeSubScreen === 'payments' && (
        <div className="absolute inset-0 z-40 bg-surface flex flex-col animate-slide-up pb-16">
          <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest/20 shrink-0">
            <div className="flex items-center gap-4">
              <button 
                className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90"
                onClick={() => { setActiveSubScreen('none'); setIsAddingPayment(false); }}
              >
                <ArrowLeft className="w-6 h-6 text-on-surface" />
              </button>
              <h1 className="font-sans font-extrabold text-[22px] leading-7 text-on-surface">Payments &amp; Refunds</h1>
            </div>
            {!isAddingPayment && (
              <button 
                onClick={() => setIsAddingPayment(true)}
                className="p-2 rounded-full bg-primary-container/15 hover:bg-primary-container/30 transition-colors active:scale-90"
              >
                <Plus className="w-5 h-5 text-primary" />
              </button>
            )}
          </header>

          <div className="flex-1 overflow-y-auto hide-scrollbar px-5 py-4 space-y-4">
            
            {/* Zero-persistance tokenization banner */}
            <div className="bg-primary/5 border border-primary/25 p-4 rounded-xl flex gap-3 items-start text-left">
              <Lock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-on-surface">DPDP Compliance &amp; Saved Cards</h4>
                <p className="text-[10px] text-secondary font-medium leading-relaxed mt-0.5">
                  Saved credit instruments are tokenized instantly. Under India’s DPDP Act, your CVV and raw card numbers are never stored in active caches or shared with merchants.
                </p>
              </div>
            </div>

            {/* Save New Payment Form */}
            {isAddingPayment ? (
              <form onSubmit={handleSavePayment} className="p-4 rounded-xl bg-surface-container-lowest border-2 border-primary-container/30 space-y-4 animate-scale-in text-left">
                <div className="flex justify-between items-center">
                  <h3 className="font-sans font-extrabold text-sm text-on-surface">Add Payment Mode</h3>
                  <button type="button" onClick={() => setIsAddingPayment(false)} className="text-secondary hover:text-on-surface">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Type Selection */}
                <div>
                  <span className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-1.5">Payment Type</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['card', 'upi', 'wallet'] as const).map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setNewPaymentType(t);
                          setNewPaymentName(t === 'card' ? 'Visa Credit Card' : t === 'upi' ? 'UPI ID' : 'Mobile Wallet');
                        }}
                        className={`py-2 text-xs font-bold rounded-lg border transition-all uppercase ${
                          newPaymentType === t
                            ? 'bg-primary-container/10 border-primary-container text-primary'
                            : 'bg-transparent border-surface-container text-secondary hover:bg-slate-50'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name Input */}
                <div>
                  <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-1">Provider/Bank Name</label>
                  <input
                    type="text"
                    placeholder="e.g. ICICI Bank, Paytm, GPay"
                    value={newPaymentName}
                    onChange={e => setNewPaymentName(e.target.value)}
                    className="w-full px-3 py-2 border border-surface-container rounded-lg text-xs font-semibold placeholder:text-secondary text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container outline-none"
                    required
                  />
                </div>

                {/* Details Input */}
                <div>
                  <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-1">
                    {newPaymentType === 'card' ? 'Card Number (Last 4 digits or Full)' : newPaymentType === 'upi' ? 'UPI Address' : 'Linked Phone Number'}
                  </label>
                  <input
                    type="text"
                    placeholder={newPaymentType === 'card' ? '**** **** 1234' : newPaymentType === 'upi' ? 'username@upi' : '+91 98765 43210'}
                    value={newPaymentDetails}
                    onChange={e => setNewPaymentDetails(e.target.value)}
                    className="w-full px-3 py-2 border border-surface-container rounded-lg text-xs font-semibold placeholder:text-secondary text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container outline-none"
                    required
                  />
                </div>

                {/* Expiry Input (Only for Card) */}
                {newPaymentType === 'card' && (
                  <div>
                    <label className="block text-[10px] font-bold text-secondary uppercase tracking-widest mb-1">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY (e.g., 08/29)"
                      value={newPaymentExpiry}
                      onChange={e => setNewPaymentExpiry(e.target.value)}
                      className="w-full px-3 py-2 border border-surface-container rounded-lg text-xs font-semibold placeholder:text-secondary text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container outline-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-primary-container hover:bg-primary text-white font-bold rounded-xl text-xs active:scale-95 transition-all"
                >
                  Save Payment Method
                </button>
              </form>
            ) : (
              <button 
                onClick={() => setIsAddingPayment(true)}
                className="w-full py-3 border-2 border-dashed border-primary-container/40 hover:border-primary-container hover:bg-primary-container/5 rounded-xl flex items-center justify-center gap-2 text-primary font-bold text-sm transition-all"
              >
                <Plus className="w-5 h-5" />
                <span>Add Payment Method</span>
              </button>
            )}

            {/* Saved Payment Methods List */}
            <div className="space-y-4 pt-2 text-left">
              {paymentMethods.map(p => (
                <div key={p.id} className="p-4 rounded-xl bg-surface-container-lowest border border-surface-container shadow-[0_4px_20px_rgba(40,44,63,0.04)] flex justify-between items-center gap-4">
                  <div className="flex gap-3.5 items-center">
                    <div className="w-9 h-9 rounded-lg bg-primary-container/10 flex items-center justify-center shrink-0">
                      <CreditCard className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <span className="font-extrabold text-sm text-on-surface block leading-tight">{p.name}</span>
                      <span className="text-[10px] font-mono text-secondary font-bold">{p.details}</span>
                      {p.expiry && (
                        <span className="text-[9px] font-bold text-tertiary ml-2 uppercase">Exp: {p.expiry}</span>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDeletePayment(p.id)}
                    className="p-1.5 rounded-lg hover:bg-rose-500/10 text-secondary hover:text-rose-500 transition-colors shrink-0"
                    title="Delete Payment Method"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {paymentMethods.length === 0 && (
                <div className="text-center py-12 text-secondary font-semibold text-sm">
                  No payment methods saved. Click add to configure a card, UPI ID, or mobile wallet!
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= SUB SCREEN: SETTINGS ================= */}
      {activeSubScreen === 'settings' && (
        <div className="absolute inset-0 z-40 bg-surface flex flex-col animate-slide-up pb-16">
          <header className="flex justify-between items-center w-full px-5 h-16 sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-surface-container-highest/20 shrink-0">
            <div className="flex items-center gap-4">
              <button 
                className="p-2 rounded-full hover:bg-surface-container transition-colors active:scale-90"
                onClick={() => { setActiveSubScreen('none'); }}
              >
                <ArrowLeft className="w-6 h-6 text-on-surface" />
              </button>
              <h1 className="font-sans font-extrabold text-[22px] leading-7 text-on-surface">Settings</h1>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto hide-scrollbar px-5 py-4 space-y-6">
            
            {/* Swiggy Preference Center Header Banner */}
            <div className="bg-primary/5 border border-primary/15 p-4 rounded-xl flex gap-3 items-start text-left">
              <Settings className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-on-surface">System Preferences</h4>
                <p className="text-[10px] text-secondary font-medium leading-relaxed mt-0.5">
                  Configure communication thresholds, local cache parameters, and audit dynamic authorization states instantly.
                </p>
              </div>
            </div>

            {/* Language Selection */}
            <div className="space-y-2 text-left">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                <h3 className="font-sans font-extrabold text-xs uppercase tracking-wider text-secondary">App Language</h3>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-surface-container shadow-[0_4px_20px_rgba(40,44,63,0.04)]">
                <p className="text-[10px] text-secondary font-semibold mb-3 leading-tight">Choose your preferred reading language. Localization is cached on-device.</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'hi', label: 'हिन्दी (Hindi)' },
                    { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
                    { code: 'ta', label: 'தமிழ் (Tamil)' },
                    { code: 'te', label: 'తెలుగు (Telugu)' }
                  ].map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setSelectedLang(lang.label);
                        alert(`Interactive setting: App language switched to ${lang.label}!`);
                      }}
                      className={`py-2 px-3 text-xs font-bold rounded-lg border text-left flex justify-between items-center transition-all ${
                        selectedLang === lang.label
                          ? 'bg-primary-container/10 border-primary text-primary'
                          : 'bg-transparent border-surface-container text-secondary hover:bg-slate-50'
                      }`}
                    >
                      <span>{lang.label}</span>
                      {selectedLang === lang.label && <Check className="w-3.5 h-3.5 text-primary" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Notification Channels Preference Toggles */}
            <div className="space-y-2 text-left">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary" />
                <h3 className="font-sans font-extrabold text-xs uppercase tracking-wider text-secondary">Communication Channels</h3>
              </div>
              <div className="rounded-xl bg-surface-container-lowest border border-surface-container shadow-[0_4px_20px_rgba(40,44,63,0.04)] overflow-hidden divide-y divide-surface-container">
                {/* push toggle */}
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-sm text-on-surface block leading-tight">Push Notifications</span>
                    <span className="text-[10px] text-secondary font-medium">Real-time status updates &amp; food alerts</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => {
                      setNotifPush(!notifPush);
                      alert(`Consent logged: Push notifications consent ${!notifPush ? 'granted' : 'withdrawn'}`);
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative ${notifPush ? 'bg-primary' : 'bg-surface-container-highest'}`}
                  >
                    <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all ${notifPush ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* sms toggle */}
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-sm text-on-surface block leading-tight">SMS Messages</span>
                    <span className="text-[10px] text-secondary font-medium">Backup verification &amp; delivery text messages</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => {
                      setNotifSMS(!notifSMS);
                      alert(`Consent logged: SMS notifications consent ${!notifSMS ? 'granted' : 'withdrawn'}`);
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative ${notifSMS ? 'bg-primary' : 'bg-surface-container-highest'}`}
                  >
                    <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all ${notifSMS ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* email toggle */}
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-sm text-on-surface block leading-tight">Email Notifications</span>
                    <span className="text-[10px] text-secondary font-medium">PDF Receipts &amp; annual order wrap-ups</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => {
                      setNotifEmail(!notifEmail);
                      alert(`Consent logged: Email notifications consent ${!notifEmail ? 'granted' : 'withdrawn'}`);
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative ${notifEmail ? 'bg-primary' : 'bg-surface-container-highest'}`}
                  >
                    <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all ${notifEmail ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>

                {/* whatsapp toggle */}
                <div className="p-4 flex justify-between items-center">
                  <div>
                    <span className="font-bold text-sm text-on-surface block leading-tight">WhatsApp Updates</span>
                    <span className="text-[10px] text-secondary font-medium">Prompt receipt shared directly on +91 {userProfile.phone.split(' ')[1] || '98765 43210'}</span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => {
                      setNotifWhatsApp(!notifWhatsApp);
                      alert(`Consent logged: WhatsApp updates consent ${!notifWhatsApp ? 'granted' : 'withdrawn'}`);
                    }}
                    className={`w-11 h-6 rounded-full transition-colors relative ${notifWhatsApp ? 'bg-primary' : 'bg-surface-container-highest'}`}
                  >
                    <span className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all ${notifWhatsApp ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Cache and Storage Cleaning (DPDP right to be forgotten compliance) */}
            <div className="space-y-2 text-left">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-primary" />
                <h3 className="font-sans font-extrabold text-xs uppercase tracking-wider text-secondary">Local Device Storage</h3>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-surface-container shadow-[0_4px_20px_rgba(40,44,63,0.04)] flex justify-between items-center gap-4">
                <div>
                  <span className="font-bold text-sm text-on-surface block leading-tight">Local App Cache</span>
                  <span className="text-[10px] text-secondary font-medium leading-normal block mt-1">
                    Swiggy stores minor image assets and menu index tables locally. Under India's DPDP framework, you can request an instant flush.
                  </span>
                  <span className="text-xs font-mono font-bold text-tertiary block mt-2">
                    Current Size: {cacheSize}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setCacheSize('0.0 KB');
                    setCacheCleared(true);
                    alert("App Cache cleared successfully! Unnecessary temporary local assets have been scrubbed.");
                  }}
                  disabled={cacheCleared}
                  className={`px-4 py-2 text-xs font-bold rounded-lg border transition-all ${
                    cacheCleared
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600'
                      : 'bg-primary-container/10 border-primary text-primary hover:bg-primary-container/20'
                  }`}
                >
                  {cacheCleared ? 'Cleared ✓' : 'Clear Cache'}
                </button>
              </div>
            </div>

            {/* Multi-Device Login Sessions */}
            <div className="space-y-2 text-left">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-primary" />
                <h3 className="font-sans font-extrabold text-xs uppercase tracking-wider text-secondary">Active Device Sessions ({activeSessions.length})</h3>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-surface-container shadow-[0_4px_20px_rgba(40,44,63,0.04)] space-y-4">
                <p className="text-[10px] text-secondary font-semibold leading-tight">These are the authorized client devices currently logged into your Swiggy profile.</p>
                <div className="space-y-2.5">
                  {activeSessions.map(session => (
                    <div key={session.id} className="flex justify-between items-center p-2.5 rounded-lg bg-surface-container/30 border border-surface-container/50 text-xs">
                      <div>
                        <span className="font-bold text-on-surface block leading-tight">{session.device}</span>
                        <span className="text-[10px] text-secondary font-medium block mt-0.5">{session.location}</span>
                      </div>
                      {session.id !== 's1' && (
                        <button
                          onClick={() => {
                            setActiveSessions(prev => prev.filter(s => s.id !== session.id));
                            alert(`De-authorized: Session on ${session.device.split(' • ')[0]} has been revoked successfully!`);
                          }}
                          className="text-[10px] font-bold text-error hover:underline"
                        >
                          Revoke
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                {activeSessions.length > 1 && (
                  <button
                    onClick={() => {
                      setActiveSessions([
                        { id: 's1', device: 'iPhone 15 Pro • Active Now', location: 'Noida (IP: 103.45.201.33)' }
                      ]);
                      alert("Done! Revoked all other active sessions except your current device.");
                    }}
                    className="w-full py-2 bg-error/10 hover:bg-error/15 text-error font-bold rounded-lg text-xs transition-all text-center"
                  >
                    Log Out from All Other Devices
                  </button>
                )}
              </div>
            </div>

            {/* DPO / DPDP Contact details */}
            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/15 space-y-2.5 text-left">
              <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-wider">
                <Lock className="w-4 h-4" />
                <span>Grievance &amp; Compliance DPO</span>
              </div>
              <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed">
                Under Chapter VI of India’s **Digital Personal Data Protection Act, 2023**, Swiggy Limited has appointed a dedicated Data Protection Officer to address consumer queries and grievances concerning information safety.
              </p>
              <div className="p-3 rounded-lg bg-white border border-emerald-500/10 text-[11px] space-y-1">
                <div><span className="font-bold text-secondary">Data Protection Officer:</span> <span className="font-bold text-on-surface">Ms. Pragati Agarwal</span></div>
                <div><span className="font-bold text-secondary">Designation:</span> <span className="font-bold text-on-surface">Principal Grievance Officer &amp; DPO</span></div>
                <div><span className="font-bold text-secondary">Escalation Email:</span> <a href="mailto:pragatiagarwal2004@gmail.com" className="text-primary hover:underline font-bold">pragatiagarwal2004@gmail.com</a></div>
                <div><span className="font-bold text-secondary">Nodal Address:</span> <span className="font-medium text-on-surface">Swiggy HQ, Outer Ring Road, Bangalore, KA, India</span></div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ================= EDIT PROFILE MODAL ================= */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl animate-scale-in">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-on-surface">Edit Profile</h3>
              <button onClick={() => setIsEditing(false)} className="p-1 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <form onSubmit={handleSaveProfile} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-container text-slate-800 text-sm font-semibold outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Phone Number</label>
                <input 
                  type="text" 
                  value={editPhone}
                  onChange={e => setEditPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-container text-slate-800 text-sm font-semibold outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={editEmail}
                  onChange={e => setEditEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-container text-slate-800 text-sm font-semibold outline-none"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full py-3 bg-primary-container text-white font-bold rounded-xl active:scale-95 transition-all mt-2"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= ADD MONEY MODAL ================= */}
      {isAddingMoney && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl animate-scale-in">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-on-surface">Add Swiggy Money</h3>
              <button onClick={() => setIsAddingMoney(false)} className="p-1 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <form onSubmit={handleAddMoney} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Amount (₹)</label>
                <input 
                  type="number" 
                  value={addAmount}
                  onChange={e => setAddAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-container text-xl font-bold text-center text-slate-800 outline-none"
                  min="1"
                  required
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {['100', '500', '1000'].map(val => (
                  <button 
                    key={val}
                    type="button"
                    onClick={() => setAddAmount(val)}
                    className="py-2 bg-slate-100 hover:bg-slate-200 font-bold rounded-lg text-sm text-slate-700 transition-colors"
                  >
                    +₹{val}
                  </button>
                ))}
              </div>
              <button 
                type="submit"
                className="w-full py-3 bg-tertiary-container text-white font-bold rounded-xl active:scale-95 transition-all mt-2"
              >
                Confirm Deposit
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Persistent Bottom Nav (Only displayed when no full overlay sub-screen is open) */}
      {activeSubScreen === 'none' && (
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
            onClick={() => setActiveSubScreen('orders')}
            className="flex flex-col items-center justify-center text-secondary py-1"
          >
            <Receipt className="w-5 h-5" />
            <span className="text-[10px] font-bold mt-1">Orders</span>
          </button>
          <button 
            className="flex flex-col items-center justify-center text-primary-container font-bold py-1"
          >
            <User className="w-5 h-5 fill-current" />
            <span className="text-[10px] font-bold mt-1">Account</span>
          </button>
        </nav>
      )}
    </div>
  );
};
