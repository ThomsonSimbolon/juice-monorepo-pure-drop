'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  DollarSign,
  Package,
  Repeat,
  Users,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ExternalLink,
  ChevronRight,
  Filter,
  CheckCircle2,
  Clock,
  Flame,
  Bike
} from 'lucide-react';
import { formatCurrency } from '@juice/shared';

export default function AdminAnalyticsDashboard() {
  const [selectedOrderModal, setSelectedOrderModal] = useState<any | null>(null);

  // 4 Top KPI Cards from PRD Blueprint v2.1 with dynamic state
  const [kpis, setKpis] = useState([
    {
      title: 'TOTAL REVENUE',
      value: 'Rp 45.360.000',
      change: '+14% vs yesterday',
      isPositive: true,
      icon: DollarSign,
      color: 'text-[#306C00]',
      bg: 'bg-[#E1F2D7]'
    },
    {
      title: 'ORDERS TODAY',
      value: '142 Orders',
      change: '+22 during lunch rush',
      isPositive: true,
      icon: Package,
      color: 'text-[#5EAA2B]',
      bg: 'bg-[#F2F9ED]'
    },
    {
      title: 'ACTIVE SUBSCRIBERS',
      value: '88 Customers',
      change: 'Weekly & 30-Day Detox',
      isPositive: true,
      icon: Users,
      color: 'text-amber-700',
      bg: 'bg-amber-100'
    },
    {
      title: 'LOW STOCK ALERT',
      value: 'Optimal (0)',
      change: 'Catalog healthy',
      isPositive: true,
      icon: AlertTriangle,
      color: 'text-rose-600',
      bg: 'bg-rose-50'
    }
  ]);

  // Hourly GMV Data for Visual Bar Chart
  const [hourlyGmv, setHourlyGmv] = useState([
    { hour: '07:00', amount: 2400000, height: '35%' },
    { hour: '08:00', amount: 4800000, height: '65%' },
    { hour: '09:00', amount: 6200000, height: '85%' },
    { hour: '10:00', amount: 3900000, height: '52%' },
    { hour: '11:00', amount: 5100000, height: '70%' },
    { hour: '12:00', amount: 7900000, height: '100%' },
    { hour: '13:00', amount: 5800000, height: '78%' },
    { hour: '14:00', amount: 3100000, height: '42%' },
    { hour: '15:00', amount: 4400000, height: '60%' },
    { hour: '16:00', amount: 2800000, height: '38%' }
  ]);

  // Top Selling Juices from PRD
  const [topSelling, setTopSelling] = useState([
    { rank: 1, name: 'Green Glow Detox', percentage: 42, sold: '164 bottles', color: 'bg-[#306C00]' },
    { rank: 2, name: 'Berry Blast Antioxidant', percentage: 28, sold: '108 bottles', color: 'bg-[#5EAA2B]' },
    { rank: 3, name: 'Tropical Sun Cold-Pressed', percentage: 18, sold: '72 bottles', color: 'bg-amber-500' },
    { rank: 4, name: 'Acai Power Smoothie', percentage: 12, sold: '46 bowls', color: 'bg-purple-600' }
  ]);

  // Live Orders Recent Table
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  const fetchAnalytics = async () => {
    try {
      const res = await fetch('/api/analytics');
      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        if (d.kpis) {
          setKpis((prev) => [
            { ...prev[0], value: d.kpis.totalRevenue },
            { ...prev[1], value: d.kpis.ordersToday },
            { ...prev[2], value: d.kpis.activeSubscribers },
            {
              ...prev[3],
              value: d.kpis.lowStockAlert,
              isPositive: !d.kpis.lowStockAlert.includes('⚠️'),
              change: d.kpis.lowStockAlert.includes('⚠️') ? 'Action required in Catalog' : 'Catalog healthy'
            }
          ]);
        }
        if (d.hourlyGmv) setHourlyGmv(d.hourlyGmv);
        if (d.topSelling) setTopSelling(d.topSelling);
        if (d.recentOrders && Array.isArray(d.recentOrders)) {
          const mapped = d.recentOrders.map((o: any) => ({
            id: o.id,
            orderNumber: `#${o.orderNumber?.replace('#', '') || o.id}`,
            customer: o.user?.fullName || 'Customer',
            itemsSummary: `${o.items?.length || 1}x Items (${o.items?.[0]?.sizeName || '16 oz'})`,
            total: o.totalAmount,
            paymentMethod: `Paid - ${o.paymentMethod?.toUpperCase() || 'VISA'}`,
            status: o.status,
            statusColor:
              o.status === 'blending'
                ? 'bg-amber-100 text-amber-800 border-amber-300'
                : o.status === 'ready_for_dispatch'
                ? 'bg-blue-100 text-blue-800 border-blue-300'
                : o.status === 'out_for_delivery'
                ? 'bg-purple-100 text-purple-800 border-purple-300'
                : o.status === 'delivered'
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                : 'bg-slate-100 text-slate-800 border-slate-300',
            address: o.deliveryAddress || 'Pickup in store',
            paymentRef: o.paymentReference || 'ch_live_ref',
            courier: o.courierName || 'Awaiting Courier Assignment'
          }));
          setRecentOrders(mapped);
        }
      }
    } catch (e) {
      console.error('Failed to poll admin analytics:', e);
    }
  };

  useEffect(() => {
    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-[#E2E8DC] shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#717A67]">
                  {kpi.title}
                </span>
                <div className={`w-10 h-10 rounded-xl ${kpi.bg} ${kpi.color} flex items-center justify-center`}>
                  <Icon size={20} />
                </div>
              </div>
              <div>
                <span className="text-3xl font-black text-slate-900 tracking-tight block">
                  {kpi.value}
                </span>
                <span
                  className={`text-xs font-bold mt-1 inline-flex items-center gap-1 ${
                    kpi.isPositive ? 'text-[#306C00]' : 'text-rose-600'
                  }`}
                >
                  {kpi.isPositive && <TrendingUp size={14} />}
                  {kpi.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Section: Sales Overview Chart & Top Selling Juices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Overview Hourly GMV Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-[#E2E8DC] shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">SALES OVERVIEW</h3>
              <p className="text-xs text-[#717A67] font-medium">Daily Hourly GMV Performance & Peak Order Rush</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#F2F9ED] text-[#306C00] font-black text-xs border border-[#5EAA2B]/30">
              Peak: 12:00 PM (Rp 7.900.000)
            </span>
          </div>

          {/* Synthetic SVG/Bar Chart */}
          <div className="h-64 flex items-end justify-between gap-3 pt-8 pb-2 px-2 border-b border-[#E2E8DC]">
            {hourlyGmv.map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-black bg-slate-900 text-white px-1.5 py-0.5 rounded shadow whitespace-nowrap -mb-1">
                  {formatCurrency(item.amount)}
                </div>
                <div
                  style={{ height: item.height }}
                  className="w-full max-w-[36px] rounded-t-lg bg-gradient-to-t from-[#306C00] to-[#5EAA2B] group-hover:to-[#8BDB57] transition-all"
                />
                <span className="text-[10px] font-bold text-[#717A67] group-hover:text-[#306C00]">
                  {item.hour}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 text-xs font-semibold text-[#717A67]">
            <span>Dawn Blending (07:00)</span>
            <span>Lunch Detox Rush (12:00)</span>
            <span>Afternoon Wellness (16:00)</span>
          </div>
        </div>

        {/* Top Selling Juices Ranking */}
        <div className="p-6 rounded-2xl bg-white border border-[#E2E8DC] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">TOP SELLING JUICES</h3>
              <Link href="/admin/products" className="text-xs font-bold text-[#306C00] hover:underline flex items-center gap-1">
                <span>View Menu</span>
                <ChevronRight size={14} />
              </Link>
            </div>

            <div className="space-y-4">
              {topSelling.map((item) => (
                <div key={item.rank} className="p-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC]">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-white border border-[#E2E8DC] text-[10px] font-black text-slate-700 flex items-center justify-center">
                        {item.rank}
                      </span>
                      <span className="text-xs font-bold text-slate-900">{item.name}</span>
                    </div>
                    <span className="text-xs font-black text-[#306C00]">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-[#E2E8DC] h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-[#717A67] font-semibold mt-1 block">
                    {item.sold} ordered today
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E2E8DC]">
            <Link
              href="/admin/products"
              className="w-full py-2.5 rounded-xl bg-[#F2F9ED] text-[#306C00] font-extrabold text-xs flex items-center justify-center gap-1.5 hover:bg-[#E1F2D7] transition-colors"
            >
              <span>Manage All Recipes & Sizes</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Live Orders Recent Table */}
      <div className="p-6 rounded-2xl bg-white border border-[#E2E8DC] shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">LIVE ORDERS RECENT TABLE</h3>
            <p className="text-xs text-[#717A67] font-medium">Real-time queue across Storefront, Kitchen KDS, and Courier</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/orders"
              className="px-4 py-2 rounded-xl bg-[#306C00] text-white font-extrabold text-xs hover:bg-[#255400] transition-colors"
            >
              View Full Order Audit
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8DC] text-[11px] font-black uppercase tracking-wider text-[#717A67] bg-[#F8FAF5]">
                <th className="py-3 px-4 rounded-l-xl">ID</th>
                <th className="py-3 px-4">CUSTOMER</th>
                <th className="py-3 px-4">ITEMS</th>
                <th className="py-3 px-4">TOTAL</th>
                <th className="py-3 px-4">PAYMENT</th>
                <th className="py-3 px-4">STATUS</th>
                <th className="py-3 px-4 text-right rounded-r-xl">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8DC] text-xs font-semibold">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#F8FAF5]/60 transition-colors">
                  <td className="py-3.5 px-4 font-black text-slate-900">{order.orderNumber}</td>
                  <td className="py-3.5 px-4 text-slate-800">{order.customer}</td>
                  <td className="py-3.5 px-4 text-[#54634E]">{order.itemsSummary}</td>
                  <td className="py-3.5 px-4 font-black text-slate-900">{formatCurrency(order.total)}</td>
                  <td className="py-3.5 px-4 text-slate-600">{order.paymentMethod}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black border uppercase ${order.statusColor}`}>
                      {order.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrderModal(order)}
                      className="px-3 py-1.5 rounded-lg bg-[#F8FAF5] hover:bg-[#E2E8DC] text-slate-800 font-extrabold text-xs transition-colors border border-[#E2E8DC]"
                    >
                      Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-[#E2E8DC] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8DC]">
              <div className="flex items-center gap-2">
                <span className="text-xl font-black text-[#306C00]">{selectedOrderModal.orderNumber}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase ${selectedOrderModal.statusColor}`}>
                  {selectedOrderModal.status.replace('_', ' ')}
                </span>
              </div>
              <button
                onClick={() => setSelectedOrderModal(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2 bg-[#F8FAF5] p-3 rounded-xl">
                <div>
                  <span className="text-[#717A67] font-bold block">Customer:</span>
                  <span className="font-extrabold text-slate-900">{selectedOrderModal.customer}</span>
                </div>
                <div>
                  <span className="text-[#717A67] font-bold block">Payment Ref:</span>
                  <span className="font-mono text-[11px] text-slate-700">{selectedOrderModal.paymentRef}</span>
                </div>
              </div>

              <div>
                <span className="text-[#717A67] font-bold block mb-1">Delivery Destination:</span>
                <span className="text-slate-800 font-medium">{selectedOrderModal.address}</span>
              </div>

              <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-900 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bike size={16} className="text-[#306C00]" />
                  <span className="font-bold">Assigned Dispatch Courier:</span>
                </div>
                <span className="font-extrabold">{selectedOrderModal.courier}</span>
              </div>

              <div className="pt-2 flex justify-between font-black text-sm">
                <span>Total Charge:</span>
                <span className="text-[#306C00]">{formatCurrency(selectedOrderModal.total)}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8DC] flex justify-end gap-2">
              <button
                onClick={() => setSelectedOrderModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Close
              </button>
              <Link
                href="/admin/orders"
                className="px-4 py-2 rounded-xl bg-[#306C00] hover:bg-[#255400] text-white font-bold text-xs"
              >
                Open in Full Audit
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
