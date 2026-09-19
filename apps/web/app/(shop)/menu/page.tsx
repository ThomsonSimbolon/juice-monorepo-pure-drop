'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Plus, Star, Droplets, Check, ShoppingBag } from 'lucide-react';
import { MOCK_PRODUCTS, formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

const FILTER_OPTIONS = ['All', 'Cold-Pressed', 'High Protein', 'Immunity', 'Hydration', '100% Organic'];

export default function MenuPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [search, setSearch] = useState('');
  const [addedItem, setAddedItem] = useState<string | null>(null);

  const addItem = useCartStore((state) => state.addItem);

  const filtered = MOCK_PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.ingredients?.some((i) => i.toLowerCase().includes(search.toLowerCase()));
    if (selectedTag === 'All') return matchesSearch;
    return matchesSearch && p.tags.includes(selectedTag);
  });

  const handleAddToCart = (product: typeof MOCK_PRODUCTS[0], sizeName: string, price: number) => {
    addItem({
      productId: product.id,
      name: product.name,
      size: sizeName,
      price: price,
      quantity: 1,
      imageUrl: product.imageUrl,
      calories: product.calories
    });
    setAddedItem(`${product.name} (${sizeName})`);
    setTimeout(() => setAddedItem(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {addedItem && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#306C00] text-white px-5 py-3 rounded-full shadow-botanical-lg flex items-center gap-2">
          <Check size={18} />
          <span className="text-sm font-bold">{addedItem} added!</span>
        </div>
      )}

      {/* Page Header */}
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-[#5EAA2B] bg-[#E1F2D7] px-3.5 py-1 rounded-full">
          Living Botanical Menu
        </span>
        <h1 className="text-4xl font-extrabold text-[#131B2E] tracking-tight mt-3">
          Cold-Pressed Juices & Superfoods
        </h1>
        <p className="text-sm text-[#64748B] mt-2">
          Raw, unpasteurized, nutrient-dense elixirs crafted each morning from heirloom produce.
        </p>

        {/* Search Bar */}
        <div className="relative mt-6 max-w-md mx-auto">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5EAA2B]" />
          <input
            type="text"
            placeholder="Search spinach, ginger, acai, turmeric..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#EAEDFF] text-sm text-[#131B2E] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#5EAA2B]/30"
          />
        </div>
      </div>

      {/* Tag Filters */}
      <div className="flex items-center justify-center gap-2.5 flex-wrap mb-10">
        {FILTER_OPTIONS.map((tag) => {
          const isActive = selectedTag === tag;
          return (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                isActive
                  ? 'bg-[#5EAA2B] text-white shadow-botanical-sm'
                  : 'bg-white text-[#54634E] hover:bg-[#F2F9ED] border border-[#EAEDFF]'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Products Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {filtered.map((product) => {
          const defaultSize = product.sizes.find((s) => s.isDefault) || product.sizes[0];
          return (
            <div
              key={product.id}
              className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm hover:shadow-botanical-md transition-all flex flex-col justify-between"
            >
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="relative w-full sm:w-40 h-48 rounded-2xl overflow-hidden bg-[#F2F3FF] shrink-0 flex items-center justify-center">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[#131B2E] text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {defaultSize?.sizeName || '16 oz'}
                  </span>
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <h3 className="text-xl font-bold text-[#131B2E]">{product.name}</h3>
                    <div className="flex items-center gap-1 bg-[#FAF8FF] px-2 py-0.5 rounded-md text-xs font-bold text-[#131B2E]">
                      <Star size={12} className="text-[#F59E0B] fill-[#F59E0B]" />
                      <span>{product.rating}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#5EAA2B] font-semibold">{product.tagline}</p>

                  <p className="text-xs text-[#64748B] leading-relaxed line-clamp-2">
                    {product.description}
                  </p>

                  {product.ingredients && (
                    <div className="pt-1">
                      <span className="text-[10px] font-extrabold uppercase text-[#306C00]">Ingredients: </span>
                      <span className="text-xs text-[#414939]">{product.ingredients.join(', ')}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {product.tags.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-bold bg-[#E1F2D7] text-[#4B8C20] px-2 py-0.5 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sizes and Add to Cart action */}
              <div className="mt-6 pt-4 border-t border-[#F2F3FF] flex flex-wrap items-center justify-between gap-4">
                {/* Size options */}
                <div className="flex items-center gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz.id}
                      onClick={() => handleAddToCart(product, sz.sizeName, sz.price)}
                      className="px-3 py-1.5 rounded-full bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border border-[#EAEDFF] text-xs font-bold transition-colors flex items-center gap-1.5"
                    >
                      <span>{sz.sizeName}</span>
                      <span className="text-[#5EAA2B] font-extrabold">{formatCurrency(sz.price)}</span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToCart(product, defaultSize?.sizeName || '16 oz', defaultSize?.price || 6.50)}
                  className="px-5 py-2.5 rounded-full bg-[#5EAA2B] hover:bg-[#4B8C20] text-white text-xs font-bold flex items-center gap-1.5 shadow-botanical-sm active:scale-95 transition-all"
                >
                  <Plus size={16} />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
