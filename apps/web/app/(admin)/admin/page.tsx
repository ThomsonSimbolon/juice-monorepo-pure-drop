'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  DollarSign,
  TrendingUp,
  Users,
  Repeat,
  Package,
  Layers,
  Sparkles,
  ArrowRight,
  Plus,
  Edit2,
  CheckCircle2,
  ShieldCheck,
  ChefHat,
  Bike
} from 'lucide-react';
import { formatCurrency } from '@juice/shared';

export default function AdminDashboardPage() {
  const [products, setProducts] = useState([
    {
      id: 'prod_green_vitality',
      name: 'Green Vitality Juice',
      category: 'Juices',
      sizes: [
        { size: '12 oz', price: 5.50 },
        { size: '16 oz', price: 6.50 },
        { size: '20 oz', price: 7.50 }
      ],
      rating: 4.9,
      isActive: true
    },
    {
      id: 'prod_acai_power',
      name: 'Acai Power Smoothie',
      category: 'Smoothies',
      sizes: [
        { size: '12 oz', price: 6.50 },
        { size: '16 oz', price: 7.50 },
        { size: '20 oz', price: 8.50 }
      ],
      rating: 5.0,
      isActive: true
    },
    {
      id: 'prod_golden_glow',
      name: 'Golden Glow Turmeric',
      category: 'Juices',
      sizes: [
        { size: '12 oz', price: 5.75 },
        { size: '16 oz', price: 6.75 },
        { size: '20 oz', price: 7.75 }
      ],
      rating: 4.8,
      isActive: true
    },
    {
      id: 'prod_dragon_punch',
      name: 'Dragon Punch Bowl Elixir',
      category: 'Smoothies',
      sizes: [
        { size: '12 oz', price: 6.50 },
        { size: '16 oz', price: 7.50 },
        { size: '20 oz', price: 8.50 }
      ],
      rating: 4.9,
      isActive: true
    }
  ]);

  const [editProductId, setEditProductId] = useState<string | null>(null);

  // GMV & Operations KPI Metrics
  const stats = [
    {
      title: 'Total Gross GMV',
      value: '$48,920.50',
      change: '+18.4% this month',
      icon: DollarSign,
      color: 'text-[#306C00]',
      bg: 'bg-[#E1F2D7]'
    },
    {
      title: 'Total Orders Processed',
      value: '2,840',
      change: '+142 today',
      icon: Package,
      color: 'text-[#5EAA2B]',
      bg: 'bg-[#F2F9ED]'
    },
    {
      title: 'Active Subscribers',
      value: '412 Members',
      change: 'Weekly Smoothie Club',
      icon: Repeat,
      color: 'text-amber-600',
      bg: 'bg-amber-100'
    },
    {
      title: 'Loyalty Customers',
      value: '1,950',
      change: 'Avg 320 Pts balance',
      icon: Users,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold text-[#131B2E]">Super Admin Dashboard</h1>
            <span className="bg-[#E1F2D7] text-[#306C00] font-bold text-xs px-3 py-1 rounded-full border border-[#D7E8CD]">
              Store Owner Portal
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-1">
            Omnichannel Management: GMV Revenue, Bottle Sizing & Pricing, Cleanse Plans
          </p>
        </div>

        {/* Quick Portal Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/operator"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border border-[#EAEDFF] text-xs font-bold transition-all shadow-sm"
          >
            <ChefHat size={14} />
            <span>Open Kitchen KDS</span>
          </Link>
          <Link
            href="/courier"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border border-[#EAEDFF] text-xs font-bold transition-all shadow-sm"
          >
            <Bike size={14} />
            <span>Courier Dispatch</span>
          </Link>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#5EAA2B] hover:bg-[#4B8C20] text-white text-xs font-bold shadow-sm transition-all"
          >
            <Package size={14} />
            <span>Orders Queue Table</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#64748B]">{stat.title}</span>
                <div className={`w-10 h-10 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                  <Icon size={20} />
                </div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#131B2E]">{stat.value}</div>
                <div className="text-[11px] font-semibold text-[#5EAA2B] mt-1">{stat.change}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Product Catalog & Bottle Pricing Management */}
      <div className="bg-white rounded-3xl border border-[#EAEDFF] shadow-botanical-sm overflow-hidden">
        <div className="p-6 border-b border-[#EAEDFF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#131B2E]">
              Catalog & Bottle Size Pricing Matrix
            </h2>
            <p className="text-xs text-[#64748B]">
              Configure sizing tiers (12 oz, 16 oz, 20 oz) and customer catalog visibility
            </p>
          </div>
          <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5EAA2B] text-white text-xs font-bold shadow-sm hover:bg-[#4B8C20] transition-all">
            <Plus size={14} />
            <span>Add New Juice / Blend</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8FF] border-b border-[#EAEDFF] text-[#54634E] font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-4 px-6">Product</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6">12 oz Price</th>
                <th className="py-4 px-6">16 oz Price (Default)</th>
                <th className="py-4 px-6">20 oz Price</th>
                <th className="py-4 px-6">Catalog Visibility</th>
                <th className="py-4 px-6">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F3FF]">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8FAF5]/60 transition-colors">
                  <td className="py-4 px-6">
                    <span className="font-extrabold text-[#131B2E]">{p.name}</span>
                    <span className="block text-[10px] text-[#64748B]">★ {p.rating} / 5.0</span>
                  </td>

                  <td className="py-4 px-6">
                    <span className="bg-[#E1F2D7] text-[#306C00] font-bold px-2.5 py-1 rounded-full text-[10px] uppercase">
                      {p.category}
                    </span>
                  </td>

                  <td className="py-4 px-6 font-semibold text-[#131B2E]">
                    {formatCurrency(p.sizes[0]?.price || 5.50)}
                  </td>

                  <td className="py-4 px-6 font-extrabold text-[#306C00]">
                    {formatCurrency(p.sizes[1]?.price || 6.50)}
                  </td>

                  <td className="py-4 px-6 font-semibold text-[#131B2E]">
                    {formatCurrency(p.sizes[2]?.price || 7.50)}
                  </td>

                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#306C00] bg-[#E1F2D7] px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 size={12} />
                      <span>Active</span>
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <button className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] font-bold text-xs border border-[#EAEDFF]">
                      <Edit2 size={12} />
                      <span>Edit Pricing</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
