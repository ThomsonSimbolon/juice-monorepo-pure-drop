import { CartItem, PromoCode } from '../types';

export const PROMO_CODES: Record<string, PromoCode> = {
  PURE20: {
    code: 'PURE20',
    discountPercentage: 20,
    description: 'Diskon 20% untuk semua jus organik'
  },
  FRESH10: {
    code: 'FRESH10',
    discountPercentage: 10,
    description: 'Diskon 10% untuk pelanggan baru'
  },
  DETOX15: {
    code: 'DETOX15',
    discountPercentage: 15,
    description: 'Diskon 15% untuk paket Cleanse Detox'
  }
};

export const FIXED_DELIVERY_FEE = 10000; // Rp 10.000
export const POINTS_PER_THOUSAND = 1; // Rp 1.000 = 1 Poin Reward

/**
 * Calculates subtotal from cart items.
 */
export function calculateSubtotal(items: CartItem[]): number {
  const sum = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  return Math.round(sum);
}

/**
 * Calculates discount amount based on promo code.
 */
export function calculateDiscount(subtotal: number, promoCode?: string | null): number {
  if (!promoCode) return 0;
  const promo = PROMO_CODES[promoCode.trim().toUpperCase()];
  if (!promo) return 0;
  const discount = (subtotal * promo.discountPercentage) / 100;
  return Math.round(discount);
}

/**
 * Calculates grand total including fixed delivery fee and discount deductions.
 */
export function calculateGrandTotal(subtotal: number, deliveryFee: number, discount: number): number {
  const total = Math.max(0, subtotal + deliveryFee - discount);
  return Math.round(total);
}

/**
 * Reward engine: Setiap Rp 1.000 pembelanjaan = 1 reward point.
 */
export function calculateRewardPoints(totalAmount: number): number {
  return Math.floor(totalAmount / 1000);
}

/**
 * Format numeric value to Indonesian Rupiah (IDR / Rp) currency string.
 * Contoh: 45000 -> "Rp 45.000"
 */
export function formatCurrency(amount: number | string | null | undefined): string {
  if (amount === null || amount === undefined) {
    return 'Rp 0';
  }
  const numeric = typeof amount === 'number' ? amount : parseFloat(String(amount));
  if (isNaN(numeric)) {
    return 'Rp 0';
  }
  return `Rp ${Math.round(numeric).toLocaleString('id-ID')}`;
}
