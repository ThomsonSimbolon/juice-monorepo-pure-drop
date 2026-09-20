import { create } from 'zustand';
import { CartItem, DeliveryType, OrderStatus } from '@juice/shared';
import {
  calculateSubtotal,
  calculateDiscount,
  calculateGrandTotal,
  calculateRewardPoints,
  FIXED_DELIVERY_FEE,
  PROMO_CODES
} from '@juice/shared';

export interface ActiveOrderState {
  orderNumber: string;
  status: OrderStatus;
  estimatedDeliveryTime: string;
  totalAmount: number;
  deliveryAddress: string;
  courierName: string;
  courierPhone: string;
}

export interface CartStoreState {
  items: CartItem[];
  promoCode: string | null;
  promoDiscountPercent: number;
  deliveryType: DeliveryType;
  deliveryAddress: string;
  paymentMethod: string;
  activeOrder: ActiveOrderState | null;

  // Actions
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, delta: number) => void;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;
  setDeliveryType: (type: DeliveryType) => void;
  setDeliveryAddress: (address: string) => void;
  setPaymentMethod: (method: string) => void;
  clearCart: () => void;
  setActiveOrder: (order: ActiveOrderState | null) => void;
  updateActiveOrderStatus: (status: OrderStatus) => void;

  // Selectors / Getters
  getSubtotal: () => number;
  getDeliveryFee: () => number;
  getDiscount: () => number;
  getGrandTotal: () => number;
  getRewardPoints: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStoreState>((set, get) => ({
  items: [
    {
      id: 'prod_green_vitality-16 oz',
      productId: 'prod_green_vitality',
      name: 'Green Vitality Juice',
      size: '16 oz',
      price: 45000,
      quantity: 2,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbXEmSRkqfJE01gxXGp3IkKjiCtjrwNbcMSIjc8wOOM1jGZnGPInkQ2-GlYj5y97To2VcQmnfAUhPjJFz6QwKO2f844yQ-1vH9Y3N3G09JUCeJNKnLJGXEdnnDiYK9w2FrgWOys-_P-hK9rPE0RJbUN8kyGVnMK_oGKXuHJgiEGwfKG8y1skUDp558J92vK1lmnRPO_wwFF4RqW_0TzI-ogptyn_9HNiuPwMNEEaTQynD9M8AmyGNc',
      calories: '110 kcal'
    }
  ],
  promoCode: 'PURE20',
  promoDiscountPercent: 20,
  deliveryType: 'asap',
  deliveryAddress: 'Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan',
  paymentMethod: 'qris',
  activeOrder: {
    orderNumber: 'JS-8821',
    status: 'blending',
    estimatedDeliveryTime: '20-30 min',
    totalAmount: 100000,
    deliveryAddress: 'Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan',
    courierName: 'Alex Rivera',
    courierPhone: '+62 812-3456-7890'
  },

  addItem: (item) => {
    const id = `${item.productId}-${item.size}`;
    set((state) => {
      const existing = state.items.find((i) => i.id === id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + item.quantity } : i
          )
        };
      }
      return {
        items: [...state.items, { ...item, id }]
      };
    });
  },

  removeItem: (productId, size) => {
    const id = `${productId}-${size}`;
    set((state) => ({
      items: state.items.filter((i) => i.id !== id)
    }));
  },

  updateQuantity: (productId, size, delta) => {
    const id = `${productId}-${size}`;
    set((state) => {
      const updated = state.items
        .map((i) => {
          if (i.id === id) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter((i): i is CartItem => i !== null);
      return { items: updated };
    });
  },

  applyPromo: (code) => {
    const cleaned = code.trim().toUpperCase();
    const promo = PROMO_CODES[cleaned];
    if (promo) {
      set({ promoCode: promo.code, promoDiscountPercent: promo.discountPercentage });
      return true;
    }
    return false;
  },

  removePromo: () => {
    set({ promoCode: null, promoDiscountPercent: 0 });
  },

  setDeliveryType: (type) => set({ deliveryType: type }),
  setDeliveryAddress: (address) => set({ deliveryAddress: address }),
  setPaymentMethod: (method) => set({ paymentMethod: method }),
  clearCart: () => set({ items: [] }),

  setActiveOrder: (order) => set({ activeOrder: order }),
  updateActiveOrderStatus: (status) =>
    set((state) => ({
      activeOrder: state.activeOrder ? { ...state.activeOrder, status } : null
    })),

  getSubtotal: () => {
    return calculateSubtotal(get().items);
  },

  getDeliveryFee: () => {
    return get().items.length > 0 ? FIXED_DELIVERY_FEE : 0;
  },

  getDiscount: () => {
    const subtotal = get().getSubtotal();
    return calculateDiscount(subtotal, get().promoCode);
  },

  getGrandTotal: () => {
    const subtotal = get().getSubtotal();
    const fee = get().getDeliveryFee();
    const discount = get().getDiscount();
    return calculateGrandTotal(subtotal, fee, discount);
  },

  getRewardPoints: () => {
    return calculateRewardPoints(get().getGrandTotal());
  },

  getItemCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  }
}));
