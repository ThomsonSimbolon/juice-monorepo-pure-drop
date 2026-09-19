'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import {
  CupSoda,
  Search,
  Plus,
  Filter,
  Check,
  X,
  Edit3,
  ToggleLeft,
  ToggleRight,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { MOCK_PRODUCTS, formatCurrency, productSchema } from '@juice/shared';

// Dynamic lazy-loaded modal for form code-splitting
const CreateProductModal = dynamic(() => import('./CreateProductModal'), {
  ssr: false
});

interface AdminProductSize {
  sizeName: string;
  price: number;
  isAvailable: boolean;
}

interface AdminProduct {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  calories: string;
  isActive: boolean;
  ingredients: string[];
  sizes: AdminProductSize[];
}

export default function AdminProductsManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Editable products list with live dynamic API fetching
  const [products, setProducts] = useState<AdminProduct[]>([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        const mapped: AdminProduct[] = json.data.map((p: any) => ({
          id: p.id,
          name: p.name,
          category: p.category?.slug || p.categoryId || 'juices',
          imageUrl: p.imageUrl,
          calories: p.calories || '120 kcal',
          isActive: p.isActive !== false,
          ingredients: Array.isArray(p.ingredients) ? p.ingredients : [],
          sizes: (p.sizes || []).map((s: any) => ({
            sizeName: s.sizeName,
            price: Number(s.price || 0),
            isAvailable: s.isAvailable !== false
          }))
        }));
        setProducts(mapped);
      }
    } catch (e) {
      console.error('Failed to load products:', e);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // New product form state
  const [newForm, setNewForm] = useState({
    name: '',
    category: 'juices',
    calories: '120 kcal',
    price12: 5.50,
    price16: 6.50,
    price20: 7.50,
    ingredients: 'Kale, Apple, Lemon'
  });
  const [formError, setFormError] = useState<string | null>(null);

  // Dual Toggle handlers: isActive (catalog global) vs isAvailable (daily stock)
  const toggleGlobalActive = async (productId: string) => {
    const current = products.find((p) => p.id === productId);
    const newActive = !current?.isActive;
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, isActive: newActive } : p))
    );
    try {
      await fetch(`/api/products/${productId}/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: newActive })
      });
      fetchProducts();
    } catch (e) {
      console.error('Failed to toggle product status:', e);
    }
  };

  const toggleSizeAvailable = (productId: string, sizeName: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        return {
          ...p,
          sizes: p.sizes.map((s) =>
            s.sizeName === sizeName ? { ...s, isAvailable: !s.isAvailable } : s
          )
        };
      })
    );
  };

  const handlePriceChange = (productId: string, sizeName: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        return {
          ...p,
          sizes: p.sizes.map((s) =>
            s.sizeName === sizeName ? { ...s, price: newPrice } : s
          )
        };
      })
    );
  };

  // Add product submission
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newForm.name.trim()) {
      setFormError('Product title is required.');
      return;
    }

    const payload = {
      name: newForm.name,
      category: newForm.category,
      calories: newForm.calories,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbXEmSRkqfJE01gxXGp3IkKjiCtjrwNbcMSIjc8wOOM1jGZnGPInkQ2-GlYj5y97To2VcQmnfAUhPjJFz6QwKO2f844yQ-1vH9Y3N3G09JUCeJNKnLJGXEdnnDiYK9w2FrgWOys-_P-hK9rPE0RJbUN8kyGVnMK_oGKXuHJgiEGwfKG8y1skUDp558J92vK1lmnRPO_wwFF4RqW_0TzI-ogptyn_9HNiuPwMNEEaTQynD9M8AmyGNc',
      isActive: true,
      ingredients: newForm.ingredients.split(',').map((s) => s.trim()),
      sizes: [
        { sizeName: '12 oz', price: Number(newForm.price12), isAvailable: true },
        { sizeName: '16 oz', price: Number(newForm.price16), isAvailable: true },
        { sizeName: '20 oz', price: Number(newForm.price20), isAvailable: true }
      ]
    };

    try {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      fetchProducts();
    } catch (e) {
      console.error('Failed to add product:', e);
    }

    setIsAddModalOpen(false);
    setNewForm({
      name: '',
      category: 'juices',
      calories: '120 kcal',
      price12: 5.50,
      price16: 6.50,
      price20: 7.50,
      ingredients: 'Kale, Apple, Lemon'
    });
    setFormError(null);
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Katalog & Manajemen Stok Menu</h1>
          <p className="text-xs text-[#717A67] font-medium mt-0.5">
            Pengaturan harga per ukuran, aktivasi global, dan ketersediaan stok botol harian
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="h-11 px-5 rounded-xl bg-[#306C00] hover:bg-[#255400] active:scale-95 text-white font-extrabold text-xs flex items-center gap-2 shadow-md transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Buat Menu Baru (Zod)</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 bg-white rounded-2xl border border-[#E2E8DC] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
          {[
            { id: 'all', label: 'All Catalog' },
            { id: 'juices', label: 'Juices' },
            { id: 'smoothies', label: 'Smoothies' },
            { id: 'shots', label: 'Immunity Shots' }
          ].map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#306C00] text-white shadow-sm'
                    : 'bg-[#F8FAF5] text-[#54634E] hover:bg-[#E2E8DC]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search Field */}
        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama jus atau bahan..."
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] text-xs font-medium focus:outline-none focus:border-[#306C00]"
          />
        </div>
      </div>

      {/* Interactive Products Table */}
      <div className="bg-white rounded-2xl border border-[#E2E8DC] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8DC] text-[11px] font-black uppercase tracking-wider text-[#717A67] bg-[#F8FAF5]">
                <th className="py-3.5 px-4">PRODUK</th>
                <th className="py-3.5 px-4">KATEGORI</th>
                <th className="py-3.5 px-4">HARGA PER UKURAN & STOK HARIAN</th>
                <th className="py-3.5 px-4 text-center">STATUS KATALOG</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8DC] text-xs">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FAF5]/60 transition-colors">
                  {/* Thumbnail & Name */}
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-14 rounded-xl bg-[#F2F9ED] p-1 border border-[#E2E8DC] flex items-center justify-center shrink-0">
                        <img src={p.imageUrl} alt={p.name} loading="lazy" decoding="async" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <span className="font-extrabold text-sm text-slate-900 block">{p.name}</span>
                        <span className="text-[11px] text-[#717A67] font-medium">{p.calories}</span>
                        <div className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                          {p.ingredients.join(', ')}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-[#F2F9ED] text-[#306C00] border border-[#5EAA2B]/30">
                      {p.category}
                    </span>
                  </td>

                  {/* Sizes Pricing & Daily Availability Toggle */}
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {p.sizes.map((s) => (
                        <div
                          key={s.sizeName}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC]"
                        >
                          <span className="text-[11px] font-bold text-slate-700">{s.sizeName}:</span>
                          <span className="text-xs font-black text-[#306C00]">{formatCurrency(s.price)}</span>
                          <button
                            onClick={() => toggleSizeAvailable(p.id, s.sizeName)}
                            title={s.isAvailable ? 'Toggle Out-of-Stock' : 'Toggle In-Stock'}
                            className="ml-1"
                          >
                            {s.isAvailable ? (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-pointer">
                                STOK
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-rose-100 text-rose-800 border border-rose-300 cursor-pointer">
                                HABIS
                              </span>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* Global Catalog Active Toggle */}
                  <td className="py-4 px-4 text-center">
                    <button
                      onClick={() => toggleGlobalActive(p.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black transition-all"
                    >
                      {p.isActive ? (
                        <span className="flex items-center gap-1 text-[#306C00] bg-[#E1F2D7] px-2.5 py-1 rounded-full border border-[#5EAA2B]/40">
                          <Check size={12} />
                          <span>Tayang</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-300">
                          <X size={12} />
                          <span>Arsip</span>
                        </span>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Lazy-Loaded New Product Modal */}
      <CreateProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        form={newForm}
        setForm={setNewForm}
        formError={formError}
        onSubmit={handleAddProduct}
      />
    </div>
  );
}
