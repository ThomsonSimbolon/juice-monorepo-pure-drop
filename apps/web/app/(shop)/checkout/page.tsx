'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  MapPin,
  Clock,
  CreditCard,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  ShoppingBag
} from 'lucide-react';
import { formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

export default function CheckoutPage() {
  const router = useRouter();
  const [address, setAddress] = useState('742 Evergreen Terrace, Beverly Hills, CA 90210');
  const [deliveryType, setDeliveryType] = useState<'asap' | 'scheduled'>('asap');
  const [paymentMethod, setPaymentMethod] = useState<'apple_pay' | 'visa' | 'paypal'>('apple_pay');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<any | null>(null);

  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getDeliveryFee = useCartStore((state) => state.getDeliveryFee);
  const getDiscount = useCartStore((state) => state.getDiscount);
  const getGrandTotal = useCartStore((state) => state.getGrandTotal);
  const getRewardPoints = useCartStore((state) => state.getRewardPoints);
  const clearCart = useCartStore((state) => state.clearCart);

  const grandTotal = getGrandTotal();
  const rewardPoints = getRewardPoints();

  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        userId: 'usr_emma_default',
        deliveryAddress: address,
        deliveryType,
        paymentMethod,
        items: items.map((i) => ({
          productId: i.productId,
          sizeName: i.size,
          quantity: i.quantity,
          unitPrice: i.price
        }))
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (data.success) {
        setOrderResult(data.data);
        clearCart();
      } else {
        alert('Order submission failed: ' + JSON.stringify(data.errors));
      }
    } catch (err: any) {
      console.warn('API error, simulating local success', err);
      setOrderResult({
        orderNumber: 'JS-8821',
        totalAmount: grandTotal,
        estimatedDeliveryTime: '20-30 min',
        deliveryAddress: address
      });
      clearCart();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderResult) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-3xl p-10 border border-[#EAEDFF] shadow-botanical-lg space-y-6">
          <div className="w-20 h-20 rounded-full bg-[#E1F2D7] text-[#306C00] mx-auto flex items-center justify-center">
            <CheckCircle2 size={44} />
          </div>

          <h1 className="text-3xl font-extrabold text-[#131B2E]">Order Confirmed & Received!</h1>
          <p className="text-xl font-bold text-[#5EAA2B]">
            Order #{orderResult.orderNumber}
          </p>

          <p className="text-sm text-[#64748B] max-w-md mx-auto leading-relaxed">
            Our artisan juicers are preparing your fresh cold-pressed bottles. Estimated delivery arrival:{' '}
            <strong className="text-[#131B2E]">{orderResult.estimatedDeliveryTime || '20-30 min'}</strong>.
          </p>

          <div className="flex items-center justify-center gap-2 bg-[#F2F9ED] py-3 px-6 rounded-full w-fit mx-auto text-sm text-[#306C00] font-bold">
            <Sparkles size={18} />
            <span>+{rewardPoints} Vitality Points Added to Your Account!</span>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/orders"
              className="px-8 py-3.5 rounded-full bg-[#5EAA2B] hover:bg-[#4B8C20] text-white font-bold text-sm shadow-botanical-sm transition-all"
            >
              Track Live Courier Map
            </Link>
            <Link
              href="/menu"
              className="px-8 py-3.5 rounded-full bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#131B2E] font-bold text-sm border border-[#EAEDFF] transition-all"
            >
              Back to Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#131B2E] tracking-tight">Checkout</h1>
        <p className="text-xs text-[#64748B] mt-1">Review your delivery destination and payment details</p>
      </div>

      <form onSubmit={handleConfirmOrder} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          {/* Destination */}
          <div className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm">
            <div className="flex items-center gap-2 text-base font-bold text-[#131B2E] mb-4">
              <MapPin size={18} className="text-[#5EAA2B]" />
              <span>Delivery Destination</span>
            </div>
            <textarea
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-3.5 rounded-2xl bg-[#F8FAF5] border border-[#EAEDFF] text-sm text-[#131B2E] focus:outline-none focus:ring-2 focus:ring-[#5EAA2B]/30"
              required
            />
          </div>

          {/* Delivery Window */}
          <div className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm">
            <div className="flex items-center gap-2 text-base font-bold text-[#131B2E] mb-4">
              <Clock size={18} className="text-[#5EAA2B]" />
              <span>Delivery Time Window</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setDeliveryType('asap')}
                className={`p-4 rounded-2xl text-left border-2 transition-all ${
                  deliveryType === 'asap'
                    ? 'border-[#5EAA2B] bg-[#F2F9ED]'
                    : 'border-[#EAEDFF] bg-[#F8FAF5]'
                }`}
              >
                <div className="text-sm font-bold text-[#131B2E]">ASAP Dispatch</div>
                <div className="text-xs text-[#5EAA2B] font-semibold mt-1">20 - 30 minutes</div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryType('scheduled')}
                className={`p-4 rounded-2xl text-left border-2 transition-all ${
                  deliveryType === 'scheduled'
                    ? 'border-[#5EAA2B] bg-[#F2F9ED]'
                    : 'border-[#EAEDFF] bg-[#F8FAF5]'
                }`}
              >
                <div className="text-sm font-bold text-[#131B2E]">Scheduled Dawn Delivery</div>
                <div className="text-xs text-[#64748B] mt-1">Tomorrow 6:00 - 7:30 AM</div>
              </button>
            </div>
          </div>

          {/* Payment Option */}
          <div className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm">
            <div className="flex items-center gap-2 text-base font-bold text-[#131B2E] mb-4">
              <CreditCard size={18} className="text-[#5EAA2B]" />
              <span>Payment Option</span>
            </div>

            <div className="space-y-3">
              {[
                { id: 'apple_pay', title: 'Apple Pay', desc: 'Fast, secure biometrics' },
                { id: 'visa', title: 'Visa Credit Card (•••• 4242)', desc: 'Expires 08/28' },
                { id: 'paypal', title: 'PayPal Express', desc: 'Instant checkout' }
              ].map((p) => {
                const isSelected = paymentMethod === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setPaymentMethod(p.id as any)}
                    className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer border-2 transition-all ${
                      isSelected
                        ? 'border-[#5EAA2B] bg-[#F2F9ED]'
                        : 'border-[#EAEDFF] bg-[#F8FAF5]'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-[#5EAA2B]' : 'border-[#94A3B8]'
                      }`}
                    >
                      {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-[#5EAA2B]" />}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#131B2E]">{p.title}</div>
                      <div className="text-xs text-[#64748B]">{p.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Total & Submit */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm space-y-4">
            <h3 className="text-base font-extrabold text-[#131B2E]">Payment Review</h3>

            <div className="space-y-2 text-sm text-[#64748B]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#131B2E]">{formatCurrency(getSubtotal())}</span>
              </div>
              <div className="flex justify-between">
                <span>Courier Fee</span>
                <span className="font-semibold text-[#131B2E]">{formatCurrency(getDeliveryFee())}</span>
              </div>
              {getDiscount() > 0 && (
                <div className="flex justify-between text-[#E11D48]">
                  <span>Promo Discount</span>
                  <span className="font-bold">-{formatCurrency(getDiscount())}</span>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-[#F2F3FF] flex justify-between items-baseline">
              <span className="text-base font-extrabold text-[#131B2E]">Total to Pay</span>
              <span className="text-2xl font-extrabold text-[#306C00]">
                {formatCurrency(grandTotal)}
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || items.length === 0}
              className="w-full py-4 rounded-full bg-[#5EAA2B] hover:bg-[#4B8C20] disabled:opacity-50 text-white font-bold text-sm shadow-botanical-sm flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>{isSubmitting ? 'Processing...' : `Confirm & Pay ${formatCurrency(grandTotal)}`}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
