export type Role = 'customer' | 'operator' | 'courier' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone?: string | null;
  avatarUrl?: string | null;
  rewardPoints: number;
  defaultAddress?: string | null;
  role: Role;
  createdAt?: string;
  updatedAt?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  sortOrder: number;
  isActive: boolean;
}

export interface ProductSize {
  id: string;
  productId: string;
  sizeName: string; // '12 oz' | '16 oz' | '20 oz'
  price: number;
  isDefault: boolean;
  isAvailable?: boolean;
}

export interface Product {
  id: string;
  categoryId?: string | null;
  category?: Category | null;
  name: string;
  tagline?: string | null;
  description?: string | null;
  imageUrl: string;
  rating: number;
  calories?: string | null;
  tags: string[];
  isActive: boolean;
  sizes: ProductSize[];
  ingredients?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CleansePlan {
  id: string;
  title: string;
  durationDays: number;
  bottleCount: number;
  price: number;
  tagline?: string | null;
  isPopular: boolean;
  imageUrl?: string | null;
  isActive: boolean;
}

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'blending'
  | 'ready_for_dispatch'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type DeliveryType = 'asap' | 'scheduled';
export type PaymentMethod = 'visa' | 'mastercard' | 'paypal' | 'apple_pay' | 'qris';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface OrderItem {
  id: string;
  orderId: string;
  productId?: string | null;
  product?: Product | null;
  sizeName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  userId: string;
  user?: UserProfile | null;
  courierId?: string | null;
  courier?: UserProfile | null;
  orderNumber: string;
  paymentReference?: string | null;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  totalAmount: number;
  deliveryAddress: string;
  deliveryType: DeliveryType;
  paymentMethod: PaymentMethod | string;
  paymentStatus: PaymentStatus | string;
  status: OrderStatus;
  estimatedDeliveryTime?: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export type SubscriptionPlanType = 'weekly' | 'monthly';
export type SubscriptionStatus = 'active' | 'paused' | 'cancelled';

export interface Subscription {
  id: string;
  userId: string;
  planType: SubscriptionPlanType;
  priceRate: number;
  discountPercentage: number;
  status: SubscriptionStatus;
  renewalDay: string;
  createdAt: string;
  updatedAt: string;
}

export interface RewardLog {
  id: string;
  userId: string;
  pointsDelta: number;
  reason: string;
  createdAt: string;
}

export interface CartItem {
  id: string; // composite key: `${productId}-${sizeName}`
  productId: string;
  name: string;
  size: string; // '12 oz' | '16 oz' | '20 oz'
  price: number;
  quantity: number;
  imageUrl: string;
  calories?: string | null;
}

export interface PromoCode {
  code: string;
  discountPercentage: number;
  description: string;
}
