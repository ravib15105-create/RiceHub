export type UserRole = 'customer' | 'vendor' | 'admin' | 'delivery_partner' | 'farmer';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  location?: string;
  isVerified: boolean;
  bio?: string;
  phoneNumber?: string;
  walletBalance: number;
  referralCode?: string;
  addresses?: Address[];
}

export interface Address {
  id: string;
  type: 'home' | 'work' | 'other';
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface ProductVariant {
  weight: string; // e.g., '1 KG', '5 KG', '25 KG'
  price: number;
  discountPrice?: number;
  stock: number;
}

export interface RiceProduct {
  id: string;
  vendorId: string;
  name: string;
  description: string;
  category: RiceCategory;
  brand: string;
  ageOfRice?: string; // e.g., '12 Months', '24 Months'
  variants: ProductVariant[];
  nutritionInfo?: {
    calories?: string;
    protein?: string;
    carbs?: string;
    fat?: string;
    fiber?: string;
  };
  cookingInstructions?: string;
  images: string[];
  videoUrl?: string;
  isPremium: boolean;
  rating: number;
  reviewCount: number;
  createdAt: number;
  updatedAt: number;
}

export type RiceCategory = 
  | 'HMT' 
  | 'Sonamasoori' 
  | 'Kolam' 
  | 'JSR' 
  | 'Brown' 
  | 'Organic' 
  | 'Single Polish' 
  | 'Diabetic' 
  | 'Steam' 
  | 'Raw' 
  | 'Basmati' 
  | 'Hand Pound' 
  | 'Low GI';

export interface CartItem {
  productId: string;
  variantWeight: string;
  quantity: number;
  price: number;
  productName: string;
  productImage: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  discountAmount: number;
  status: OrderStatus;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  deliveryAddress: Address;
  deliverySlot?: string;
  deliveryAgentId?: string;
  tracking?: {
    lat: number;
    lng: number;
    lastUpdated: number;
  };
  createdAt: number;
}

export type OrderStatus = 'placed' | 'packed' | 'dispatched' | 'out_for_delivery' | 'delivered' | 'cancelled';

export interface Blog {
  id: string;
  title: string;
  content: string;
  category: string;
  image: string;
  author: string;
  createdAt: number;
}

export interface SubscriptionPlan {
  id: string;
  userId: string;
  productId: string;
  variantWeight: string;
  frequency: 'weekly' | 'bi-weekly' | 'monthly';
  nextDelivery: number;
  status: 'active' | 'paused' | 'cancelled';
}

export interface MarketPrice {
  id: string;
  category: string;
  price: number;
  change: number;
  location: string;
  timestamp: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: number;
}
