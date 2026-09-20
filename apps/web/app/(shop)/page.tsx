'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Droplets,
  Plus,
  Star,
  Sparkles,
  ShieldCheck,
  Zap,
  Check,
  Search,
  Filter
} from 'lucide-react';
import { MOCK_PRODUCTS, formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'juices' | 'smoothies' | 'shots'>('all');
  const [search, setSearch] = useState('');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const addItem = useCartStore((state) => state.addItem);

  const filteredProducts = MOCK_PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.ingredients?.some((ing) => ing.toLowerCase().includes(search.toLowerCase()));
    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'juices') return matchesSearch && p.categoryId === 'cat_juices';
    if (selectedCategory === 'smoothies') return matchesSearch && p.categoryId === 'cat_smoothies';
    if (selectedCategory === 'shots') return matchesSearch && p.categoryId === 'cat_shots';
    return matchesSearch;
  });

  const handleQuickAdd = (product: typeof MOCK_PRODUCTS[0]) => {
    const defaultSize = product.sizes.find((s) => s.isDefault) || product.sizes[0];
    addItem({
      productId: product.id,
      name: product.name,
      size: defaultSize?.sizeName || '16 oz',
      price: defaultSize?.price || 6.50,
      quantity: 1,
      imageUrl: product.imageUrl,
      calories: product.calories
    });
    setAddedNotice(product.name);
    setTimeout(() => setAddedNotice(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Toast Notification */}
      {addedNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#306C00] text-white px-5 py-3 rounded-full shadow-botanical-lg flex items-center gap-2 animate-bounce">
          <Check size={18} />
          <span className="text-sm font-bold">{addedNotice} added to cart!</span>
          <Link href="/cart" className="underline text-xs font-semibold ml-2 hover:text-[#D7E8CD]">
            View Basket
          </Link>
        </div>
      )}

      {/* Hero Promo Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#306C00] via-[#5EAA2B] to-[#8BDB57] text-white p-8 md:p-14 shadow-botanical-glow mb-12">
        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20">
            <Droplets size={14} className="text-[#A6F870]" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">Cold-Pressed Daily at Dawn</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-none">
            Rise. Refresh. <span className="text-[#A6F870]">Recharge.</span>
          </h1>

          <p className="text-base md:text-lg text-[#E1F2D7] font-medium leading-relaxed">
            100% raw botanical juices and functional smoothie blends. Never heat-treated, with living phytonutrients delivered straight to your door.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/menu"
              className="h-13 px-8 rounded-full bg-white text-[#306C00] font-bold text-base shadow-lg hover:bg-[#F8FAF5] hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Explore Menu</span>
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/cleanse"
              className="h-13 px-8 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/30 font-bold text-base hover:bg-white/25 transition-all flex items-center gap-2"
            >
              <span>Detox Cleanse Plans</span>
              <Sparkles size={18} className="text-[#A6F870]" />
            </Link>
          </div>
        </div>

        {/* Hero Product Bottle Visual */}
        <div className="absolute -right-4 -bottom-6 w-44 h-56 opacity-40 sm:opacity-75 sm:w-64 sm:h-72 md:opacity-100 md:w-80 md:h-96 md:right-12 md:bottom-0 pointer-events-none">
          <img
            src="/images/hero-bottle-transparent.png"
            alt="Cold pressed juice bottle"
            loading="eager"
            decoding="async"
            className="w-full h-full object-contain filter drop-shadow-2xl scale-110"
          />
        </div>
      </section>

      {/* Search & Category Filter Bar */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        {/* Category Buttons */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {[
            { id: 'all', label: 'All Botanicals' },
            { id: 'juices', label: 'Cold-Pressed Juices' },
            { id: 'smoothies', label: 'Smoothies' },
            { id: 'shots', label: 'Immunity Shots' }
          ].map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#5EAA2B] text-white shadow-botanical-sm'
                    : 'bg-white text-[#54634E] hover:bg-[#F2F9ED] border border-[#EAEDFF]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5EAA2B]" />
          <input
            type="text"
            placeholder="Search juices, turmeric, kale..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-[#EAEDFF] text-sm text-[#131B2E] placeholder-[#717A67] focus:outline-none focus:ring-2 focus:ring-[#5EAA2B]/30 transition-all shadow-sm"
          />
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#131B2E] tracking-tight">Popular Fresh Picks</h2>
            <p className="text-sm text-[#64748B]">Hand-bottled this morning in Los Angeles</p>
          </div>
          <Link href="/menu" className="text-sm font-bold text-[#5EAA2B] hover:text-[#306C00]">
            See Entire Lineup →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const defaultSize = product.sizes.find((s) => s.isDefault) || product.sizes[0];
            return (
              <div
                key={product.id}
                className="group bg-white rounded-3xl p-5 border border-[#EAEDFF] shadow-botanical-sm hover:shadow-botanical-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-[#F2F3FF] mb-4 flex items-center justify-center">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#131B2E] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {defaultSize?.sizeName || '16 oz'}
                    </span>
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[#131B2E] text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                      <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#131B2E] group-hover:text-[#306C00] transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#64748B] mt-1 line-clamp-2 leading-relaxed">
                    {product.ingredients?.join(', ') || product.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {product.tags.slice(0, 2).map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-semibold bg-[#E1F2D7] text-[#4B8C20] px-2.5 py-0.5 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                    {product.calories && (
                      <span className="text-[11px] font-medium text-[#64748B] px-2 py-0.5">
                        {product.calories}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#F2F3FF]">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-extrabold text-[#306C00]">
                      {formatCurrency(defaultSize?.price || 6.50)}
                    </span>
                    <span className="text-xs text-[#64748B]">/ bottle</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleQuickAdd(product)}
                    className="w-11 h-11 rounded-full bg-[#5EAA2B] hover:bg-[#4B8C20] text-white flex items-center justify-center shadow-botanical-sm hover:scale-110 active:scale-95 transition-all"
                  >
                    <Plus size={22} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cleanse Banner Feature */}
      <section className="bg-[#E1F2D7] rounded-3xl p-8 md:p-12 border border-[#D7E8CD] flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
        <div className="space-y-4 max-w-xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#306C00] bg-white px-3 py-1 rounded-full">
            Clinical Nutritionist Protocol
          </span>
          <h3 className="text-3xl font-extrabold text-[#131B2E]">
            Reset Your Cellular Vitality in 3 Days
          </h3>
          <p className="text-sm text-[#414939] leading-relaxed">
            Eliminate digestive inflammation, beat bloating, and experience mental clarity. 18 cold-pressed elixirs including alkalizing greens, anti-inflammatory roots, and calming chamomile bedtime tea.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <Link
              href="/cleanse"
              className="px-6 py-3 rounded-full bg-[#5EAA2B] hover:bg-[#4B8C20] text-white font-bold text-sm shadow-botanical-sm transition-all"
            >
              Choose Cleanse Plan (Rp 799.000)
            </Link>
            <span className="text-xs font-semibold text-[#306C00]">Free Courier Cooler Bag Included</span>
          </div>
        </div>

        <div className="relative w-64 h-64 shrink-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAy04jN3vEH52j6ZEu8ymbpNxaVrmiLpW0HMGVNniYaH9LJ9qtqvR7SSi_dV0tTtleATxyoGrIc7NEzXfRtNdP3qhd0mMe0ckOX7z7E7N6Zrz3f87bv10r94v_5XwV2AElsMWoCkZhcDamJFpjDnKGX_e86yg0e7zrvOjjlmTmuTV_2SiEQFoJ3SjTAAp5F9EHySIQn1Xs-yJgmQdVIwqG_EqX19CgVbt-Li79ktm2_jp2OYEATTJXq"
            alt="Cleanse lineup"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-2xl shadow-botanical-md"
          />
        </div>
      </section>

      {/* Sustainable Craft Metrics */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="bg-white p-6 rounded-2xl border border-[#EAEDFF] shadow-sm">
          <span className="text-3xl font-extrabold text-[#306C00]">15,000+</span>
          <p className="text-sm font-bold text-[#131B2E] mt-1">Cold-Pressed Bottles</p>
          <p className="text-xs text-[#64748B] mt-1">Handcrafted in our sterile commercial micro-kitchen.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-[#EAEDFF] shadow-sm">
          <span className="text-3xl font-extrabold text-[#306C00]">12 Farms</span>
          <p className="text-sm font-bold text-[#131B2E] mt-1">California Partner Orchards</p>
          <p className="text-xs text-[#64748B] mt-1">Organic heirloom fruits picked at peak biological ripeness.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-[#EAEDFF] shadow-sm">
          <span className="text-3xl font-extrabold text-[#306C00]">100% Glass</span>
          <p className="text-sm font-bold text-[#131B2E] mt-1">Circular Closed Loop</p>
          <p className="text-xs text-[#64748B] mt-1">Return sanitized empties for +25 Vitality Points each.</p>
        </div>
      </section>
    </div>
  );
}
