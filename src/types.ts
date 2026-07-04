export type ScreenType =
  | 'account'
  | 'privacy-dashboard'
  | 'manage-consent'
  | 'download-data'
  | 'delete-data'
  | 'request-received';

export interface ConsentSettings {
  locationAccess: boolean;
  personalizedRecommendations: boolean;
  marketingNotifications: boolean;
  thirdPartySharing: boolean;
  orderHistoryPersonalization: boolean;
}

export type RequestActionType = 'download' | 'delete' | 'consent-update';

export interface PrivacyRequest {
  id: string;
  type: RequestActionType;
  date: string;
  status: 'Pending' | 'Completed';
  details: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  avatarUrl: string;
  swiggyMoney: number;
  membershipActive: boolean;
}

export interface Order {
  id: string;
  restaurantName: string;
  items: string[];
  totalAmount: number;
  date: string;
  status: 'Delivered' | 'Cancelled' | 'In Progress';
  image: string;
}

export interface Address {
  id: string;
  label: 'Home' | 'Work' | 'Other';
  details: string;
  landmark?: string;
}

export interface FavouriteRestaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'wallet';
  name: string;
  details: string;
  expiry?: string;
}
