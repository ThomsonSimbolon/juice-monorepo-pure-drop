'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, Tag, Sparkles, ArrowRight, ShoppingBag, ArrowLeft } from 'lucide-react';
import { formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

export default function CartPage() {
  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState('');

  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const promoCode = useCartStore((state) => state.promoCode);
  const applyPromo = useCartStore((state) => state.applyPromo);
  const removePromo = useCartStore((state) => state.removePromo);
  const clearCart = useCartStore((state) => state.clearCart);

  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getDeliveryFee = useCartStore((state) => state.getDeliveryFee);
  const getDiscount = useCartStore((state) => state.getDiscount);
  const getGrandTotal = useCartStore((state) => state.getGrandTotal);
  const getRewardPoints = useCartStore((state) => state.getRewardPoints);

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const discount = getDiscount();
  const grandTotal = getGrandTotal();
  const rewardPoints = getRewardPoints();

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    const ok = applyPromo(promoInput);
    if (ok) {
      setPromoMsg('Promo code applied!');
      setPromoInput('');
    } else {
      setPromoMsg('Invalid promo code. Try PURE20 or FRESH10');
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-[#E1F2D7] text-[#306C00] mx-auto flex items-center justify-center mb-6">
          <ShoppingBag size={36} />
        </div>
        <h1 className="text-3xl font-extrabold text-[#131B2E]">Your Botanical Basket is Empty</h1>
        <p className="text-sm text-[#64748B] mt-2 max-w-md mx-auto">
          Explore our raw cold-pressed juices and superfood smoothie blends to begin your nourishment journey.
        </p>
        <Link
          href="/menu"
          className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#5EAA2B] hover:bg-[#4B8C20] text-white font-bold text-sm shadow-botanical-sm transition-all"
        >
          <span>Explore Living Menu</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[#131B2E] tracking-tight">Your Botanical Basket</h1>
          <p className="text-xs text-[#64748B] mt-1">{items.length} unique items in order</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-bold text-[#E11D48] hover:underline"
        >
          Clear Basket
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-5 border border-[#EAEDFF] shadow-botanical-sm flex flex-col sm:flex-row items-center gap-6 justify-between"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  className="w-20 h-24 object-cover rounded-2xl bg-[#F2F3FF]"
                />
                <div>
                  <h3 className="text-base font-bold text-[#131B2E]">{item.name}</h3>
                  <p className="text-xs text-[#64748B] mt-0.5">{item.size}</p>
                  <p className="text-sm font-extrabold text-[#306C00] mt-2">
                    {formatCurrency(item.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#F2F3FF]">
                {/* Stepper */}
                <div className="flex items-center gap-3 bg-[#E1F2D7] px-3 py-1.5 rounded-full">
                  <button
                    onClick={() => updateQuantity(item.productId, item.size, -1)}
                    className="w-6 h-6 rounded-full bg-white text-[#306C00] flex items-center justify-center font-bold text-xs"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-sm font-extrabold text-[#306C00] min-w-[20px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.size, 1)}
                    className="w-6 h-6 rounded-full bg-white text-[#306C00] flex items-center justify-center font-bold text-xs"
                  >
                    <Plus size={12} />
                  </button>
                </div>

                <span className="text-base font-extrabold text-[#131B2E]">
                  {formatCurrency(item.price * item.quantity)}
                </span>

                <button
                  onClick={() => removeItem(item.productId, item.size)}
                  className="text-[#94A3B8] hover:text-[#E11D48] transition-colors p-1"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#5EAA2B] hover:text-[#306C00] pt-2"
          >
            <ArrowLeft size={16} />
            <span>Continue Adding Juices</span>
          </Link>
        </div>

        {/* Order Summary & Checkout Card */}
        <div className="space-y-6">
          {/* Promo Code Form */}
          <div className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm">
            <h3 className="text-sm font-bold text-[#131B2E] mb-3">Promotional Discount</h3>
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="Code (e.g. PURE20)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-full bg-[#F8FAF5] border border-[#EAEDFF] text-xs uppercase text-[#131B2E] focus:outline-none focus:ring-2 focus:ring-[#5EAA2B]/30"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-[#E1F2D7] text-[#306C00] font-bold text-xs hover:bg-[#D7E8CD] transition-colors"
              >
                Apply
              </button>
            </form>

            {promoCode && (
              <div className="flex items-center justify-between mt-3 bg-[#F2F9ED] px-3 py-1.5 rounded-xl text-xs">
                <span className="font-semibold text-[#4B8C20]">Active: {promoCode} (20% Off)</span>
                <button onClick={removePromo} className="text-[#E11D48] font-bold">Remove</button>
              </div>
            )}
            {promoMsg && <p className="text-xs text-[#5EAA2B] mt-2">{promoMsg}</p>}
          </div>

          {/* Breakdown Card */}
          <div className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm space-y-4">
            <h3 className="text-base font-extrabold text-[#131B2E]">Order Breakdown</h3>

            <div className="flex items-center justify-between text-sm text-[#64748B]">
              <span>Subtotal</span>
              <span className="font-semibold text-[#131B2E]">{formatCurrency(subtotal)}</span>
            </div>

            <div className="flex items-center justify-between text-sm text-[#64748B]">
              <span>Eco-Courier Delivery</span>
              <span className="font-semibold text-[#131B2E]">{formatCurrency(deliveryFee)}</span>
            </div>

            {discount > 0 && (
              <div className="flex items-center justify-between text-sm text-[#E11D48]">
                <span>Promo Discount</span>
                <span className="font-bold">-{formatCurrency(discount)}</span>
              </div>
            )}

            <div className="pt-3 border-t border-[#F2F3FF] flex items-center justify-between">
              <span className="text-lg font-extrabold text-[#131B2E]">Total Amount</span>
              <span className="text-2xl font-extrabold text-[#306C00]">
                {formatCurrency(grandTotal)}
              </span>
            </div>

            {/* Points preview */}
            <div className="flex items-center gap-2 bg-[#E1F2D7] p-3 rounded-2xl text-xs text-[#163800]">
              <Sparkles size={16} className="text-[#306C00]" />
              <span>Earn <strong>+{rewardPoints} Vitality Points</strong> with this order</span>
            </div>

            <Link
              href="/checkout"
              className="w-full py-4 rounded-full bg-[#5EAA2B] hover:bg-[#4B8C20] text-white font-bold text-sm shadow-botanical-sm flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
