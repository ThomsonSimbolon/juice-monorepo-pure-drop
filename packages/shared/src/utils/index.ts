import { CartItem, PromoCode } from '../types';

export const PROMO_CODES: Record<string, PromoCode> = {
  PURE20: {
    code: 'PURE20',
    discountPercentage: 20,
    description: '20% off pure organic juices'
  },
  FRESH10: {
    code: 'FRESH10',
    discountPercentage: 10,
    description: '10% off for fresh subscribers'
  },
  DETOX15: {
    code: 'DETOX15',
    discountPercentage: 15,
    description: '15% off Cleanse programs'
  }
};

export const FIXED_DELIVERY_FEE = 2.50;
export const POINTS_PER_DOLLAR = 10;

export function calculateSubtotal(items: CartItem[]): number {
  const sum = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  return Math.round(sum * 100) / 100;
}

export function calculateDiscount(subtotal: number, promoCode?: string | null): number {
  if (!promoCode) return 0;
  const promo = PROMO_CODES[promoCode.trim().toUpperCase()];
  if (!promo) return 0;
  const discount = (subtotal * promo.discountPercentage) / 100;
  return Math.round(discount * 100) / 100;
}

export function calculateGrandTotal(subtotal: number, deliveryFee: number, discount: number): number {
  const total = Math.max(0, subtotal + deliveryFee - discount);
  return Math.round(total * 100) / 100;
}

export function calculateRewardPoints(totalAmount: number): number {
  return Math.floor(totalAmount * POINTS_PER_DOLLAR);
}

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
