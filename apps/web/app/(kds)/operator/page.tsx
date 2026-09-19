'use client';

import React, { useState, useEffect } from 'react';
import {
  ChefHat,
  Clock,
  CheckCircle2,
  RefreshCw,
  Flame,
  AlertTriangle,
  Play,
  PackageCheck,
  ToggleLeft,
  ToggleRight,
  Database,
  Sparkles
} from 'lucide-react';
import { OrderStatus, formatCurrency } from '@juice/shared';

interface KDSOrderItem {
  id: string;
  sizeName: string;
  quantity: number;
  unitPrice: number;
  product?: {
    id: string;
    name: string;
    tags?: string[];
    calories?: string | null;
  };
}

interface KDSOrder {
  id: string;
  orderNumber: string;
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  deliveryAddress: string;
  deliveryType: string;
  status: OrderStatus;
  estimatedDeliveryTime?: string;
  createdAt: string;
  items: KDSOrderItem[];
  user?: { fullName: string };
}

interface StockProduct {
  id: string;
  name: string;
  category: string;
  isActive: boolean;
}

export default function KitchenOperatorKDS() {
  const [orders, setOrders] = useState<KDSOrder[]>([
    {
      id: 'ord_sample_8821',
      orderNumber: 'JS-8821',
      subtotal: 13.00,
      deliveryFee: 2.50,
      totalAmount: 15.50,
      deliveryAddress: '742 Evergreen Terrace, Beverly Hills, CA',
      deliveryType: 'asap',
      status: 'blending',
      estimatedDeliveryTime: '20-30 min',
      createdAt: new Date().toISOString(),
      user: { fullName: 'Emma Watson' },
      items: [
        {
          id: 'item_1',
          sizeName: '16 oz',
          quantity: 2,
          unitPrice: 6.50,
          product: {
            id: 'prod_green_vitality',
            name: 'Green Vitality Juice',
            tags: ['Cold-Pressed', 'Kale + Celery', 'Lemon Ginger']
          }
        }
      ]
    },
    {
      id: 'ord_sample_8822',
      orderNumber: 'JS-8822',
      subtotal: 7.50,
      deliveryFee: 2.50,
      totalAmount: 10.00,
      deliveryAddress: '412 Ocean Ave, Santa Monica, CA',
      deliveryType: 'asap',
      status: 'paid',
      estimatedDeliveryTime: '15-25 min',
      createdAt: new Date(Date.now() - 300000).toISOString(),
      user: { fullName: 'Michael B.' },
      items: [
        {
          id: 'item_2',
          sizeName: '16 oz',
          quantity: 1,
          unitPrice: 7.50,
          product: {
            id: 'prod_acai_power',
            name: 'Acai Power Smoothie',
            tags: ['Brazilian Acai', 'Blueberry Protein', 'Almond Butter']
          }
        }
      ]
    },
    {
      id: 'ord_sample_8820',
      orderNumber: 'JS-8820',
      subtotal: 14.50,
      deliveryFee: 2.50,
      totalAmount: 17.00,
      deliveryAddress: '902 Palm Dr, Beverly Hills, CA',
      deliveryType: 'asap',
      status: 'ready_for_dispatch',
      estimatedDeliveryTime: '10 min',
      createdAt: new Date(Date.now() - 900000).toISOString(),
      user: { fullName: 'Sophia Chen' },
      items: [
        {
          id: 'item_3',
          sizeName: '20 oz',
          quantity: 1,
          unitPrice: 8.50,
          product: {
            id: 'prod_dragon_punch',
            name: 'Dragon Punch Bowl Elixir',
            tags: ['Pink Pitaya', 'Alphonso Mango']
          }
        }
      ]
    }
  ]);

  const [products, setProducts] = useState<StockProduct[]>([
    { id: 'prod_green_vitality', name: 'Green Vitality Juice', category: 'Juices', isActive: true },
    { id: 'prod_acai_power', name: 'Acai Power Smoothie', category: 'Smoothies', isActive: true },
    { id: 'prod_golden_glow', name: 'Golden Glow Turmeric', category: 'Juices', isActive: true },
    { id: 'prod_berry_hydrate', name: 'Berry Hydrate Smoothie', category: 'Smoothies', isActive: true },
    { id: 'prod_ginger_immunity_shot', name: 'Fiery Ginger Immunity Shot', category: 'Shots', isActive: true }
  ]);

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'kds' | 'stock'>('kds');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.success && data.data?.length > 0) {
        setOrders(data.data);
      }
    } catch (e) {
      console.warn('Operating in offline simulation');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {
      console.warn('Updated status locally');
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const handleToggleStock = async (productId: string, currentActive: boolean) => {
    const nextState = !currentActive;
    try {
      await fetch(`/api/products/${productId}/stock`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: nextState })
      });
    } catch (e) {
      console.warn('Stock toggled locally');
    }

    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, isActive: nextState } : p))
    );
  };

  // Group active kitchen orders
  const paidOrders = orders.filter((o) => o.status === 'paid' || o.status === 'pending');
  const blendingOrders = orders.filter((o) => o.status === 'blending');
  const readyOrders = orders.filter((o) => o.status === 'ready_for_dispatch');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#5EAA2B] text-white flex items-center justify-center shadow-botanical-md">
              <ChefHat size={24} />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#131B2E] tracking-tight">
                Kitchen Display System (KDS)
              </h1>
              <p className="text-xs text-[#64748B]">
                Store Operator Barista Station • Touch Interface & Out of Stock Controls
              </p>
            </div>
          </div>
        </div>

        {/* View Switcher & Refresh */}
        <div className="flex items-center gap-3">
          <div className="bg-white p-1 rounded-full border border-[#EAEDFF] shadow-sm flex">
            <button
              onClick={() => setActiveTab('kds')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'kds'
                  ? 'bg-[#5EAA2B] text-white'
                  : 'text-[#54634E] hover:bg-[#F2F9ED]'
              }`}
            >
              Live KDS Queue
            </button>
            <button
              onClick={() => setActiveTab('stock')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'stock'
                  ? 'bg-[#5EAA2B] text-white'
                  : 'text-[#54634E] hover:bg-[#F2F9ED]'
              }`}
            >
              Inventory Stock Toggle
            </button>
          </div>

          <button
            onClick={fetchOrders}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#F2F9ED] text-[#306C00] border border-[#EAEDFF] text-xs font-bold shadow-sm"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            <span>Sync</span>
          </button>
        </div>
      </div>

      {activeTab === 'kds' ? (
        /* KDS 3-COLUMN LIVE DISPLAY */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* COLUMN 1: PAID / INCOMING QUEUE */}
          <div className="space-y-4">
            <div className="bg-amber-500 text-white px-4 py-3 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2">
                <Clock size={18} />
                <span className="font-extrabold text-xs uppercase tracking-wider">
                  1. Incoming Queue ({paidOrders.length})
                </span>
              </div>
              <span className="text-[11px] font-bold bg-white/20 px-2.5 py-0.5 rounded-full">
                PAID
              </span>
            </div>

            <div className="space-y-4">
              {paidOrders.length === 0 ? (
                <div className="bg-white rounded-3xl p-8 text-center text-xs text-[#64748B] border border-[#EAEDFF]">
                  No incoming orders waiting
                </div>
              ) : (
                paidOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white rounded-3xl p-5 border-2 border-amber-200 shadow-botanical-sm space-y-4"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-lg font-black text-[#131B2E]">
                          {ord.orderNumber}
                        </span>
                        <span className="block text-xs text-[#64748B]">
                          Customer: {ord.user?.fullName || 'Customer'}
                        </span>
                      </div>
                      <span className="bg-amber-100 text-amber-900 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                        {ord.deliveryType}
                      </span>
                    </div>

                    <div className="space-y-2 border-t border-b border-[#F2F3FF] py-3">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="text-xs">
                          <span className="font-extrabold text-[#306C00] text-sm">
                            {it.quantity}x
                          </span>{' '}
                          <span className="font-bold text-[#131B2E]">
                            {it.product?.name || 'Cold-Pressed Juice'}
                          </span>{' '}
                          <span className="bg-[#E1F2D7] text-[#306C00] px-2 py-0.5 rounded-full font-bold text-[10px]">
                            {it.sizeName}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => handleUpdateStatus(ord.id, 'blending')}
                      className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                    >
                      <Play size={16} />
                      <span>Start Blending</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* COLUMN 2: BLENDING IN PROGRESS */}
          <div className="space-y-4">
            <div className="bg-[#5EAA2B] text-white px-4 py-3 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2">
                <Flame size={18} />
                <span className="font-extrabold text-xs uppercase tracking-wider">
                  2. Blending ({blendingOrders.length})
                </span>
              </div>
              <span className="text-[11px] font-bold bg-white/20 px-2.5 py-0.5 rounded-full">
                IN KITCHEN
              </span>
            </div>

            <div className="space-y-4">
              {blendingOrders.length === 0 ? (
                <div className="bg-white rounded-3xl p-8 text-center text-xs text-[#64748B] border border-[#EAEDFF]">
                  No bottles currently blending
                </div>
              ) : (
                blendingOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white rounded-3xl p-5 border-2 border-[#5EAA2B] shadow-botanical-md space-y-4"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-lg font-black text-[#131B2E]">
                          {ord.orderNumber}
                        </span>
                        <span className="block text-xs text-[#64748B]">
                          Customer: {ord.user?.fullName || 'Emma W.'}
                        </span>
                      </div>
                      <span className="bg-[#E1F2D7] text-[#306C00] text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase animate-pulse">
                        BLENDING
                      </span>
                    </div>

                    <div className="space-y-2 border-t border-b border-[#F2F3FF] py-3">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="bg-[#F8FAF5] p-3 rounded-2xl space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="font-extrabold text-[#131B2E] text-sm">
                              {it.quantity}x {it.product?.name}
                            </span>
                            <span className="bg-[#5EAA2B] text-white px-2 py-0.5 rounded-full font-extrabold text-xs">
                              {it.sizeName}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#54634E] italic">
                            Recipe: Cold-press fresh, chill to 38°F, seal in airtight bottle.
                          </p>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => handleUpdateStatus(ord.id, 'ready_for_dispatch')}
                      className="w-full py-3 rounded-2xl bg-[#306C00] hover:bg-[#163800] text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                    >
                      <PackageCheck size={16} />
                      <span>Ready for Pickup</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* COLUMN 3: READY FOR COURIER PICKUP */}
          <div className="space-y-4">
            <div className="bg-blue-600 text-white px-4 py-3 rounded-2xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} />
                <span className="font-extrabold text-xs uppercase tracking-wider">
                  3. Courier Handover ({readyOrders.length})
                </span>
              </div>
              <span className="text-[11px] font-bold bg-white/20 px-2.5 py-0.5 rounded-full">
                READY
              </span>
            </div>

            <div className="space-y-4">
              {readyOrders.length === 0 ? (
                <div className="bg-white rounded-3xl p-8 text-center text-xs text-[#64748B] border border-[#EAEDFF]">
                  No orders waiting for courier pickup
                </div>
              ) : (
                readyOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white rounded-3xl p-5 border border-blue-200 shadow-botanical-sm space-y-4"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-lg font-black text-[#131B2E]">
                          {ord.orderNumber}
                        </span>
                        <span className="block text-xs text-[#64748B]">
                          Waiting for Eco-Courier
                        </span>
                      </div>
                      <span className="bg-blue-100 text-blue-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                        READY FOR DISPATCH
                      </span>
                    </div>

                    <div className="text-xs text-[#414939] space-y-1 bg-[#FAF8FF] p-3 rounded-2xl border border-[#EAEDFF]">
                      <div className="font-bold text-[#131B2E]">Bagged in Chilled Carrier:</div>
                      {ord.items.map((it, idx) => (
                        <div key={idx}>
                          • {it.quantity}x {it.product?.name} ({it.sizeName})
                        </div>
                      ))}
                    </div>

                    <div className="text-[11px] text-[#64748B] text-center font-medium">
                      Waiting for courier to claim and scan...
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        /* STOCK AVAILABILITY / OUT OF STOCK CONTROLS */
        <div className="bg-white rounded-3xl border border-[#EAEDFF] p-6 shadow-botanical-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#131B2E]">
                Menu Inventory & Ingredient Stock Toggle
              </h2>
              <p className="text-xs text-[#64748B]">
                Barista can mark depleted ingredients or juices as Out of Stock in real-time
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((p) => (
              <div
                key={p.id}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between ${
                  p.isActive
                    ? 'bg-[#F8FAF5] border-[#E1F2D7]'
                    : 'bg-red-50/60 border-red-200'
                }`}
              >
                <div>
                  <h4 className="text-sm font-bold text-[#131B2E]">{p.name}</h4>
                  <span className="text-[10px] font-bold uppercase text-[#5EAA2B]">
                    {p.category}
                  </span>
                </div>

                <button
                  onClick={() => handleToggleStock(p.id, p.isActive)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    p.isActive
                      ? 'bg-[#E1F2D7] text-[#306C00] hover:bg-red-100 hover:text-red-700'
                      : 'bg-red-100 text-red-700 hover:bg-[#E1F2D7] hover:text-[#306C00]'
                  }`}
                >
                  {p.isActive ? (
                    <>
                      <ToggleRight size={18} />
                      <span>In Stock</span>
                    </>
                  ) : (
                    <>
                      <ToggleLeft size={18} />
                      <span>Out of Stock</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
