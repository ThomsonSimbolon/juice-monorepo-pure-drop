'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import {
  Package,
  Clock,
  CheckCircle2,
  RefreshCw,
  Search,
  Filter,
  Truck,
  Database,
  ArrowUpDown,
  AlertTriangle,
  RotateCcw,
  XCircle,
  Bike,
  CreditCard,
  Check
} from 'lucide-react';
import { OrderStatus, formatCurrency } from '@juice/shared';

// Dynamic lazy-loaded drawer for modal code-splitting
const OrderAuditDrawer = dynamic(() => import('./OrderAuditDrawer'), {
  ssr: false
});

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
  paymentReference?: string;
  subtotal: number;
  deliveryFee: number;
  totalAmount: number;
  deliveryAddress: string;
  deliveryType: string;
  paymentMethod: string;
  paymentStatus?: string;
  status: OrderStatus;
  courierName?: string;
  estimatedDeliveryTime?: string;
  createdAt: string;
  items: OrderItem[];
  user?: { fullName: string; email: string };
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<OrderData | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const fetchLiveOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setOrders(json.data);
      }
    } catch (e) {
      console.error('Failed to load orders in admin:', e);
    }
  };

  useEffect(() => {
    fetchLiveOrders();
    const interval = setInterval(fetchLiveOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  // Emergency override action: Cancel order and issue refund
  const handleEmergencyRefund = async (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: 'cancelled', paymentStatus: 'refunded' }
          : o
      )
    );
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: 'cancelled', paymentStatus: 'refunded' });
    }
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'cancelled', paymentStatus: 'refunded' })
      });
      fetchLiveOrders();
      setNotice(`Order #${orderId} was cancelled and refund was initiated via Payment Gateway.`);
      setTimeout(() => setNotice(null), 5000);
    } catch (e) {
      console.error('Failed to refund order:', e);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = filterStatus === 'all' || o.status === filterStatus;
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      (o.user?.fullName && o.user.fullName.toLowerCase().includes(search.toLowerCase())) ||
      (o.paymentReference && o.paymentReference.toLowerCase().includes(search.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'paid':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'blending':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'ready_for_dispatch':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'out_for_delivery':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'delivered':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notice */}
      {notice && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-bold text-xs flex items-center justify-between shadow-sm">
          <span>{notice}</span>
          <button onClick={() => setNotice(null)}>✕</button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Pusat Pesanan & Audit Transaksi</h1>
          <p className="text-xs text-[#717A67] font-medium mt-0.5">
            Audit status harian, payment reference ID, pelacakan kurir, dan tombol emergency refund
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 bg-white rounded-2xl border border-[#E2E8DC] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
          {[
            { id: 'all', label: 'All Orders' },
            { id: 'paid', label: 'Paid' },
            { id: 'blending', label: 'Blending' },
            { id: 'ready_for_dispatch', label: 'Ready' },
            { id: 'cancelled', label: 'Cancelled / Refund' }
          ].map((tab) => {
            const isActive = filterStatus === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilterStatus(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-[#306C00] text-white shadow-sm'
                    : 'bg-[#F8FAF5] text-[#54634E] hover:bg-[#E2E8DC]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari order #, customer, ref ID..."
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] text-xs font-medium focus:outline-none focus:border-[#306C00]"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-[#E2E8DC] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8DC] text-[11px] font-black uppercase tracking-wider text-[#717A67] bg-[#F8FAF5]">
                <th className="py-3.5 px-4">ORDER ID</th>
                <th className="py-3.5 px-4">CUSTOMER</th>
                <th className="py-3.5 px-4">PAYMENT REF</th>
                <th className="py-3.5 px-4">TOTAL</th>
                <th className="py-3.5 px-4">STATUS</th>
                <th className="py-3.5 px-4">KURIR</th>
                <th className="py-3.5 px-4 text-right">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8DC] text-xs font-medium">
              {filteredOrders.map((o) => (
                <tr key={o.id} className="hover:bg-[#F8FAF5]/60 transition-colors">
                  <td className="py-4 px-4 font-black text-slate-900">#{o.orderNumber?.replace('#', '') || o.id}</td>
                  <td className="py-4 px-4">
                    <span className="font-extrabold text-slate-900 block">{o.user?.fullName || 'Customer'}</span>
                    <span className="text-[10px] text-[#717A67]">{o.user?.email || '-'}</span>
                  </td>
                  <td className="py-4 px-4 font-mono text-[11px] text-slate-600">
                    {o.paymentReference || 'N/A'}
                  </td>
                  <td className="py-4 px-4 font-black text-[#306C00]">{formatCurrency(o.totalAmount)}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black border uppercase ${getStatusColor(o.status)}`}>
                      {o.status?.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-700 font-semibold">{o.courierName || 'Pending'}</td>
                  <td className="py-4 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(o)}
                      className="px-3 py-1.5 rounded-lg bg-[#F8FAF5] hover:bg-[#E2E8DC] text-slate-800 font-extrabold text-xs transition-colors border border-[#E2E8DC]"
                    >
                      Audit & Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Lazy-Loaded Slide-over Audit & Detail Drawer */}
      <OrderAuditDrawer
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onEmergencyRefund={handleEmergencyRefund}
        getStatusColor={getStatusColor}
      />
    </div>
  );
}
