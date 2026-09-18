'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, CheckCircle2, Star, Gift, ArrowRight, ShieldCheck } from 'lucide-react';
import { MOCK_CLEANSE_PLANS, formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

export default function CleansePage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddCleanse = (plan: typeof MOCK_CLEANSE_PLANS[0]) => {
    addItem({
      productId: plan.id,
      name: plan.title,
      size: `${plan.durationDays} Day Program (${plan.bottleCount} Bottles)`,
      price: plan.price,
      quantity: 1,
      imageUrl: plan.imageUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbXEmSRkqfJE01gxXGp3IkKjiCtjrwNbcMSIjc8wOOM1jGZnGPInkQ2-GlYj5y97To2VcQmnfAUhPjJFz6QwKO2f844yQ-1vH9Y3N3G09JUCeJNKnLJGXEdnnDiYK9w2FrgWOys-_P-hK9rPE0RJbUN8kyGVnMK_oGKXuHJgiEGwfKG8y1skUDp558J92vK1lmnRPO_wwFF4RqW_0TzI-ogptyn_9HNiuPwMNEEaTQynD9M8AmyGNc',
      calories: 'Cleanse Plan'
    });
    setSelectedPlan(plan.title);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Toast */}
      {selectedPlan && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#306C00] text-white px-6 py-4 rounded-full shadow-botanical-lg flex items-center gap-3">
          <CheckCircle2 size={20} />
          <span className="text-sm font-bold">{selectedPlan} added to your basket!</span>
          <Link href="/cart" className="underline text-xs font-semibold ml-2 hover:text-[#D7E8CD]">
            Proceed to Checkout
          </Link>
        </div>
      )}

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#306C00] bg-[#E1F2D7] px-4 py-1.5 rounded-full border border-[#D7E8CD]">
          Cellular Detoxification Protocols
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#131B2E] tracking-tight mt-4">
          Nourish, Alkalize & Rejuvenate
        </h1>
        <p className="text-base text-[#64748B] mt-3 leading-relaxed">
          Crafted in consultation with holistic functional medicine practitioners. Daily line-up of 6 cold-pressed botanicals formulated to provide optimal digestive rest while flooding cells with bioavailable nutrients.
        </p>
      </div>

      {/* Plans Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
        {MOCK_CLEANSE_PLANS.map((plan) => {
          const isFeatured = plan.isPopular;
          return (
            <div
              key={plan.id}
              className={`bg-white rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                isFeatured
                  ? 'border-2 border-[#5EAA2B] shadow-botanical-lg md:-translate-y-2'
                  : 'border border-[#EAEDFF] shadow-botanical-sm hover:shadow-botanical-md'
              }`}
            >
              {isFeatured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#5EAA2B] text-white text-[11px] font-extrabold uppercase tracking-wider px-4 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                  <Star size={12} fill="currentColor" />
                  <span>Most Popular Program</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-[#5EAA2B] bg-[#F2F9ED] px-3 py-1 rounded-full">
                    {plan.durationDays} Days • {plan.bottleCount} Bottles
                  </span>
                  <Sparkles size={20} className="text-[#306C00]" />
                </div>

                <h3 className="text-2xl font-extrabold text-[#131B2E]">{plan.title}</h3>
                <p className="text-xs text-[#64748B] mt-2 leading-relaxed">{plan.tagline}</p>

                <div className="my-6">
                  <span className="text-4xl font-extrabold text-[#306C00]">
                    {formatCurrency(plan.price)}
                  </span>
                  <span className="text-xs text-[#64748B] ml-2">
                    ({formatCurrency(plan.price / plan.durationDays)} / day)
                  </span>
                </div>

                <div className="space-y-3 py-4 border-t border-[#F2F3FF] text-xs text-[#414939]">
                  <div className="flex items-center gap-2 font-semibold text-[#131B2E]">
                    <Gift size={15} className="text-[#5EAA2B]" />
                    <span>Protocol Inclusions:</span>
                  </div>
                  <p>• 6 Cold-Pressed Juices delivered daily</p>
                  <p>• Daily Morning Chia Seed Hydrator primer</p>
                  <p>• Night Herbal Teas (Chamomile & Holy Basil)</p>
                  <p>• Insulated cooler bag with ice packs</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAddCleanse(plan)}
                className={`w-full py-4 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-all mt-6 ${
                  isFeatured
                    ? 'bg-[#5EAA2B] hover:bg-[#4B8C20] text-white shadow-botanical-sm'
                    : 'bg-[#E1F2D7] hover:bg-[#D7E8CD] text-[#306C00]'
                }`}
              >
                <span>Select {plan.title}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Protocol Guide Breakdown */}
      <section className="bg-white rounded-3xl p-8 md:p-12 border border-[#EAEDFF] shadow-botanical-sm">
        <h2 className="text-2xl font-extrabold text-[#131B2E] mb-6">Daily 6-Bottle Cleanse Protocol</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {[
            { step: '08:00 AM', name: 'Green Vitality', tag: 'Alkalize & Awaken', color: '#5EAA2B' },
            { step: '10:30 AM', name: 'Golden Glow', tag: 'Anti-Inflammatory', color: '#F59E0B' },
            { step: '01:00 PM', name: 'Green Goddess', tag: 'Deep Cleanse', color: '#306C00' },
            { step: '03:30 PM', name: 'Berry Hydrate', tag: 'Electrolyte Balance', color: '#E11D48' },
            { step: '06:00 PM', name: 'Dragon Punch', tag: 'Antioxidant Armor', color: '#D48700' },
            { step: '08:30 PM', name: 'Almond Elixir', tag: 'Restorative Sleep', color: '#54634E' }
          ].map((item, i) => (
            <div key={i} className="bg-[#F8FAF5] p-4 rounded-2xl border border-[#EAEDFF] text-center">
              <span className="text-[11px] font-extrabold text-[#5EAA2B]">{item.step}</span>
              <h4 className="text-sm font-bold text-[#131B2E] mt-1">{item.name}</h4>
              <p className="text-[10px] text-[#64748B] mt-1">{item.tag}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
