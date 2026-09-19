'use client';

import React, { useState, useEffect } from 'react';
import {
  Package,
  Clock,
  CheckCircle2,
  RefreshCw,
  Search,
  Filter,
  Truck,
  Database,
  ArrowUpDown
} from 'lucide-react';
import { OrderStatus, formatCurrency } from '@juice/shared';

interface OrderItem {
  id: string;
  sizeName: string;
  quantity: number;
  unitPrice: number;
  product?: { name: string };
}

interface OrderData {
  id: string;
  orderNumber: string;
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  deliveryAddress: string;
  deliveryType: string;
  paymentMethod: string;
  status: OrderStatus;
  estimatedDeliveryTime?: string;
  createdAt: string;
  items: OrderItem[];
  user?: { fullName: string; email: string };
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderData[]>([
    {
      id: 'ord_sample_8821',
      orderNumber: 'JS-8821',
      subtotal: 13.00,
      deliveryFee: 2.50,
      totalAmount: 15.50,
      deliveryAddress: '742 Evergreen Terrace, Beverly Hills, CA 90210',
      deliveryType: 'asap',
      paymentMethod: 'apple_pay',
      status: 'blending',
      estimatedDeliveryTime: '20-30 min',
      createdAt: new Date().toISOString(),
      user: { fullName: 'Emma Watson', email: 'emma.wellness@example.com' },
      items: [
        {
          id: '1',
          sizeName: '16 oz',
          quantity: 2,
          unitPrice: 6.50,
          product: { name: 'Green Vitality Juice' }
        }
      ]
    },
    {
      id: 'ord_sample_9042',
      orderNumber: 'JS-9042',
      subtotal: 129.00,
      deliveryFee: 0.00,
      totalAmount: 129.00,
      deliveryAddress: '100 Sunset Blvd, Los Angeles, CA 90028',
      deliveryType: 'scheduled',
      paymentMethod: 'visa',
      status: 'pending',
      estimatedDeliveryTime: 'Tomorrow 6:00 AM',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      user: { fullName: 'Liam Gallagher', email: 'liam@example.com' },
      items: [
        {
          id: '2',
          sizeName: '3-Day Cleanse',
          quantity: 1,
          unitPrice: 129.00,
          product: { name: '3 Day Deep Glow Cleanse (18 Bottles)' }
        }
      ]
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [search, setSearch] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.success && data.data.length > 0) {
        setOrders(data.data);
      }
    } catch (e) {
      console.warn('Using local fallback state');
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
      console.warn('Simulating status update locally');
    }

    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
  };

  const filteredOrders = orders.filter((o) => {
    const matchesFilter = filterStatus === 'all' || o.status === filterStatus;
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.user?.fullName.toLowerCase().includes(search.toLowerCase()) ||
      o.deliveryAddress.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'paid':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'blending':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'ready_for_dispatch':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'out_for_delivery':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'delivered':
        return 'bg-[#E1F2D7] text-[#306C00] border-[#D7E8CD]';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold text-[#131B2E]">Store Operator Dispatcher</h1>
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#306C00] bg-[#E1F2D7] px-3 py-1 rounded-full border border-[#D7E8CD]">
              <Database size={13} />
              <span>MySQL 8.0+ via Prisma</span>
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-1">Real-time order incoming queue and kitchen dispatcher</p>
        </div>

        <button
          onClick={fetchOrders}
          disabled={loading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F2F9ED] text-[#306C00] border border-[#EAEDFF] text-xs font-bold shadow-sm transition-all"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          <span>Refresh Queue</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-3xl p-5 border border-[#EAEDFF] shadow-botanical-sm mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 no-scrollbar">
          {['all', 'pending', 'paid', 'blending', 'ready_for_dispatch', 'out_for_delivery', 'delivered', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-4 py-2 rounded-full text-xs font-bold capitalize transition-all whitespace-nowrap ${
                filterStatus === st
                  ? 'bg-[#5EAA2B] text-white'
                  : 'bg-[#F8FAF5] text-[#54634E] hover:bg-[#E1F2D7]'
              }`}
            >
              {st.replace(/_/g, ' ')}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5EAA2B]" />
          <input
            type="text"
            placeholder="Search order #, customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F8FAF5] border border-[#EAEDFF] text-xs focus:outline-none focus:ring-2 focus:ring-[#5EAA2B]/30"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-[#EAEDFF] shadow-botanical-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF8FF] border-b border-[#EAEDFF] text-[#54634E] font-bold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-4 px-6">Order</th>
                <th className="py-4 px-6">Customer</th>
                <th className="py-4 px-6">Bottles / Cleanse</th>
                <th className="py-4 px-6">Total</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Dispatch Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2F3FF]">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#F8FAF5]/60 transition-colors">
                  <td className="py-4 px-6">
                    <span className="font-extrabold text-[#131B2E]">{ord.orderNumber}</span>
                    <span className="block text-[11px] text-[#64748B] mt-0.5">
                      {ord.deliveryType === 'asap' ? '⚡ ASAP (20-30m)' : '⏰ Scheduled'}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <span className="font-bold text-[#131B2E]">
                      {ord.user?.fullName || 'Emma Watson'}
                    </span>
                    <span className="block text-[11px] text-[#64748B] truncate max-w-[180px]">
                      {ord.deliveryAddress}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    {ord.items.map((item, idx) => (
                      <div key={idx} className="font-medium text-[#414939]">
                        {item.quantity}x {item.product?.name || 'Cold-Pressed Blend'} ({item.sizeName})
                      </div>
                    ))}
                  </td>

                  <td className="py-4 px-6">
                    <span className="font-extrabold text-[#306C00]">
                      {formatCurrency(Number(ord.totalAmount))}
                    </span>
                    <span className="block text-[10px] text-[#64748B] uppercase">
                      {ord.paymentMethod}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <span
                      className={`inline-block px-3 py-1 rounded-full font-bold uppercase text-[10px] border ${getStatusBadge(
                        ord.status
                      )}`}
                    >
                      {ord.status.replace(/_/g, ' ')}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <select
                      value={ord.status}
                      onChange={(e) => handleUpdateStatus(ord.id, e.target.value as OrderStatus)}
                      className="bg-[#F8FAF5] border border-[#EAEDFF] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#131B2E] focus:outline-none focus:ring-2 focus:ring-[#5EAA2B]/30 cursor-pointer"
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="blending">Blending</option>
                      <option value="ready_for_dispatch">Ready for Dispatch</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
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
