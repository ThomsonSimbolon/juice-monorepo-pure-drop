'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import dynamic from 'next/dynamic';
import {
  Bike,
  MapPin,
  Phone,
  Navigation,
  Camera,
  CheckCircle2,
  Clock,
  RefreshCw,
  Sparkles,
  Package,
  Layers,
  Award,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { OrderStatus, formatCurrency } from '@juice/shared';

const DeliveryProofModal = dynamic(() => import('./DeliveryProofModal'), { ssr: false });

interface CourierOrderItem {
  id: string;
  sizeName: string;
  quantity: number;
  product?: { name: string };
}

interface CourierOrder {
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
  updatedAt?: string;
  items: CourierOrderItem[];
  user?: { fullName: string; phone?: string | null };
  notes?: string;
}

type FilterTab = 'all' | 'active' | 'ready' | 'completed';

export default function CourierDispatchPortal() {
  const [orders, setOrders] = useState<CourierOrder[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [proofModalOrder, setProofModalOrder] = useState<CourierOrder | null>(null);
  const [proofSubmitted, setProofSubmitted] = useState(false);

  // Fetch orders from API with active loading state
  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setOrders(data.data);
      }
    } catch (e) {
      console.warn('Operating in offline simulation mode');
    } finally {
      setLoading(false);
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, [fetchOrders]);

  // Claim order
  const handleClaimOrder = async (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: 'out_for_delivery', estimatedDeliveryTime: '15-20 min' }
          : o
      )
    );

    try {
      await fetch(`/api/orders/${orderId}/claim`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courierId: 'usr_courier_alex',
          courierName: 'Alex Rivera (Eco Bike #04)'
        })
      });
      fetchOrders();
    } catch (e) {
      console.warn('Claimed order locally');
    }
  };

  // Complete delivery
  const handleCompleteDelivery = async (orderId: string) => {
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'delivered',
          estimatedDeliveryTime: 'Delivered'
        })
      });
    } catch (e) {
      console.warn('Delivered order locally');
    }

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: 'delivered', estimatedDeliveryTime: 'Delivered' }
          : o
      )
    );
    setProofSubmitted(true);
    setTimeout(() => {
      setProofModalOrder(null);
      setProofSubmitted(false);
    }, 1800);
  };

  // Categorized order segments
  const activeDeliveries = useMemo(
    () => orders.filter((o) => o.status === 'out_for_delivery'),
    [orders]
  );
  const readyOrders = useMemo(
    () => orders.filter((o) => o.status === 'ready_for_dispatch'),
    [orders]
  );
  const completedOrders = useMemo(
    () => orders.filter((o) => o.status === 'delivered'),
    [orders]
  );

  // Delivered GMV handled by courier today
  const totalDeliveredGMV = useMemo(
    () =>
      completedOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0) +
      activeDeliveries.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0),
    [completedOrders, activeDeliveries]
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Top Header Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#EAEDFF] shadow-botanical-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#5EAA2B] text-white flex items-center justify-center shadow-botanical-md shrink-0">
            <Bike size={26} />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#131B2E]">
                Courier Dispatch Portal
              </h1>
              <span className="bg-[#E1F2D7] text-[#306C00] font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Eco E-Cargo Unit #04
              </span>
            </div>
            <p className="text-xs text-[#64748B] mt-0.5">
              Logged in as <span className="font-bold text-[#131B2E]">Alex Rivera</span> • Beverly Hills Dispatch Zone
            </p>
          </div>
        </div>

        {/* Live sync & quick refresh pill */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F8FAF5] border border-[#EAEDFF]">
            <span className="w-2 h-2 rounded-full bg-[#5EAA2B] animate-ping" />
            <span className="text-[11px] font-bold text-[#306C00]">Live GPS Sync (3s)</span>
          </div>
          <button
            onClick={fetchOrders}
            disabled={loading}
            title="Refresh active tasks"
            className="p-2 rounded-xl bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border border-[#EAEDFF] shadow-sm transition-all active:scale-90 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw size={15} className={loading ? 'animate-spin text-[#5EAA2B]' : ''} />
          </button>
        </div>
      </div>

      {/* KPI Metrics Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Metric 1: In Route */}
        <div
          onClick={() => setActiveTab('active')}
          className={`bg-white rounded-2xl p-4 border transition-all cursor-pointer ${
            activeTab === 'active'
              ? 'border-[#5EAA2B] ring-2 ring-[#5EAA2B]/20 shadow-botanical-sm'
              : 'border-[#EAEDFF] hover:border-[#5EAA2B]/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-bold text-[#64748B] mb-2">
            <span>In Transit</span>
            <div className="w-7 h-7 rounded-xl bg-[#E1F2D7] text-[#306C00] flex items-center justify-center">
              <Bike size={14} />
            </div>
          </div>
          <div className="text-2xl font-black text-[#131B2E]">
            {initialLoading ? (
              <span className="inline-block w-8 h-7 bg-slate-100 animate-pulse rounded-md" />
            ) : (
              activeDeliveries.length
            )}
          </div>
          <span className="text-[11px] text-[#5EAA2B] font-semibold mt-0.5 block">
            {initialLoading ? 'Memuat rute...' : activeDeliveries.length > 0 ? 'Sedang diantar' : 'Tidak ada rute'}
          </span>
        </div>

        {/* Metric 2: Ready for Pickup */}
        <div
          onClick={() => setActiveTab('ready')}
          className={`bg-white rounded-2xl p-4 border transition-all cursor-pointer ${
            activeTab === 'ready'
              ? 'border-[#5EAA2B] ring-2 ring-[#5EAA2B]/20 shadow-botanical-sm'
              : 'border-[#EAEDFF] hover:border-[#5EAA2B]/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-bold text-[#64748B] mb-2">
            <span>Ready at Kitchen</span>
            <div className="w-7 h-7 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Package size={14} />
            </div>
          </div>
          <div className="text-2xl font-black text-[#131B2E]">
            {initialLoading ? (
              <span className="inline-block w-8 h-7 bg-slate-100 animate-pulse rounded-md" />
            ) : (
              readyOrders.length
            )}
          </div>
          <span className="text-[11px] text-amber-600 font-semibold mt-0.5 block">
            {initialLoading ? 'Memeriksa kitchen...' : readyOrders.length > 0 ? 'Siap dijemput' : 'Kitchen blending'}
          </span>
        </div>

        {/* Metric 3: Completed Today */}
        <div
          onClick={() => setActiveTab('completed')}
          className={`bg-white rounded-2xl p-4 border transition-all cursor-pointer ${
            activeTab === 'completed'
              ? 'border-[#5EAA2B] ring-2 ring-[#5EAA2B]/20 shadow-botanical-sm'
              : 'border-[#EAEDFF] hover:border-[#5EAA2B]/40'
          }`}
        >
          <div className="flex items-center justify-between text-xs font-bold text-[#64748B] mb-2">
            <span>Delivered Today</span>
            <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 size={14} />
            </div>
          </div>
          <div className="text-2xl font-black text-[#131B2E]">
            {initialLoading ? (
              <span className="inline-block w-8 h-7 bg-slate-100 animate-pulse rounded-md" />
            ) : (
              completedOrders.length
            )}
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold mt-0.5 block">
            {initialLoading ? 'Menghitung task...' : completedOrders.length > 0 ? 'Sukses serah terima' : 'Belum ada drop-off'}
          </span>
        </div>

        {/* Metric 4: Total Handled GMV */}
        <div className="bg-white rounded-2xl p-4 border border-[#EAEDFF]">
          <div className="flex items-center justify-between text-xs font-bold text-[#64748B] mb-2">
            <span>Handled GMV</span>
            <div className="w-7 h-7 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Award size={14} />
            </div>
          </div>
          <div className="text-2xl font-black text-[#306C00]">
            {initialLoading ? (
              <span className="inline-block w-16 h-7 bg-slate-100 animate-pulse rounded-md" />
            ) : (
              formatCurrency(totalDeliveredGMV)
            )}
          </div>
          <span className="text-[11px] text-[#64748B] font-semibold mt-0.5 block">
            Hari ini • Eco Courier
          </span>
        </div>
      </div>

      {/* Proof of Delivery Modal (Dynamically Imported / Lazy Loaded) */}
      <DeliveryProofModal
        order={proofModalOrder}
        onClose={() => setProofModalOrder(null)}
        proofSubmitted={proofSubmitted}
        onConfirm={handleCompleteDelivery}
      />

      {/* Filter Tabs Navigation Bar */}
      <div className="flex items-center gap-2 p-1.5 bg-white rounded-2xl border border-[#EAEDFF] overflow-x-auto shadow-sm">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'all'
              ? 'bg-[#306C00] text-white shadow-sm'
              : 'text-[#64748B] hover:text-[#131B2E] hover:bg-[#F8FAF5]'
          }`}
        >
          <Layers size={14} />
          <span>Semua Tugas {initialLoading ? '' : `(${orders.length})`}</span>
        </button>

        <button
          onClick={() => setActiveTab('active')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'active'
              ? 'bg-[#5EAA2B] text-white shadow-sm'
              : 'text-[#64748B] hover:text-[#131B2E] hover:bg-[#F8FAF5]'
          }`}
        >
          <Bike size={14} />
          <span>Dalam Rute {initialLoading ? '' : `(${activeDeliveries.length})`}</span>
        </button>

        <button
          onClick={() => setActiveTab('ready')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'ready'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-[#64748B] hover:text-[#131B2E] hover:bg-[#F8FAF5]'
          }`}
        >
          <Package size={14} />
          <span>Siap Jemput {initialLoading ? '' : `(${readyOrders.length})`}</span>
        </button>

        <button
          onClick={() => setActiveTab('completed')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'completed'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'text-[#64748B] hover:text-[#131B2E] hover:bg-[#F8FAF5]'
          }`}
        >
          <CheckCircle2 size={14} />
          <span>Selesai {initialLoading ? '' : `(${completedOrders.length})`}</span>
        </button>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="space-y-8">
        {/* SECTION 1: IN TRANSIT ACTIVE DELIVERIES */}
        {(activeTab === 'all' || activeTab === 'active') && (
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#5EAA2B]" />
                <h2 className="text-lg font-black text-[#131B2E]">
                  Current Active Deliveries ({activeDeliveries.length})
                </h2>
              </div>
              <span className="text-xs text-[#64748B] font-medium hidden sm:inline">
                Rute pengantaran langsung ke pintu pelanggan
              </span>
            </div>

            {activeDeliveries.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-[#EAEDFF] shadow-sm space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#F8FAF5] text-[#64748B] flex items-center justify-center mx-auto border border-[#EAEDFF]">
                  <Bike size={22} />
                </div>
                <div className="text-sm font-bold text-[#131B2E]">
                  Tidak ada pengantaran aktif dalam perjalanan.
                </div>
                <p className="text-xs text-[#64748B] max-w-sm mx-auto">
                  Silakan periksa tab <span className="font-bold text-[#306C00]">Siap Jemput</span> di bawah ini untuk mengambil pesanan dari dapur PureDrop.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {activeDeliveries.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-[#5EAA2B] shadow-botanical-md space-y-4"
                  >
                    {/* Card Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-[#EAEDFF]">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-black text-[#131B2E]">
                            {ord.orderNumber}
                          </span>
                          <span className="bg-[#E1F2D7] text-[#306C00] font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                            Out for Delivery
                          </span>
                        </div>
                        <span className="block text-xs text-[#5EAA2B] font-bold mt-0.5">
                          ETA Target: {ord.estimatedDeliveryTime || '15-20 min'}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-base font-black text-[#306C00]">
                          {formatCurrency(Number(ord.totalAmount))}
                        </span>
                        <span className="block text-[11px] text-[#64748B]">
                          Ongkir ${Number(ord.deliveryFee || 2.5).toFixed(2)} disertakan
                        </span>
                      </div>
                    </div>

                    {/* Destination & Customer Info */}
                    <div className="bg-[#F8FAF5] p-4 rounded-2xl space-y-2.5 border border-[#EAEDFF]">
                      <div className="flex items-start gap-3">
                        <MapPin size={20} className="text-[#5EAA2B] mt-0.5 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-extrabold text-[#131B2E] text-sm flex items-center justify-between gap-2">
                            <span>{ord.user?.fullName || 'Pelanggan PureDrop'}</span>
                            <span className="text-[11px] font-bold text-[#64748B] bg-white px-2 py-0.5 rounded-lg border border-[#EAEDFF]">
                              {ord.user?.phone || 'No Phone'}
                            </span>
                          </div>
                          <div className="text-xs text-slate-700 leading-relaxed font-medium mt-1">
                            {ord.deliveryAddress}
                          </div>
                          <div className="text-[11px] text-[#306C00] font-bold mt-2 bg-[#E1F2D7]/50 p-2 rounded-xl flex items-center gap-1.5">
                            <Sparkles size={12} className="shrink-0" />
                            <span>Catatan Drop-off: Hubungi saat tiba, serahkan di hook pagar depan.</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Packed Items Breakdown */}
                    <div className="space-y-1.5">
                      <div className="text-xs font-bold text-[#64748B] flex items-center gap-1.5">
                        <Package size={13} />
                        <span>Isi Carrier Paket ({ord.items.length} item):</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {ord.items.map((item) => (
                          <span
                            key={item.id}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F8FAF5] border border-[#EAEDFF] text-xs font-bold text-[#131B2E]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#E1F2D7] text-[#306C00] text-[10px] font-black flex items-center justify-center">
                              {item.quantity}x
                            </span>
                            <span>{item.product?.name || 'Botanical Juice'}</span>
                            <span className="text-[10px] text-[#64748B]">({item.sizeName})</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions Row with touch-friendly targets */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(
                          ord.deliveryAddress
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="min-h-[44px] py-2.5 px-4 rounded-2xl bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border border-[#EAEDFF] hover:border-[#5EAA2B]/40 text-xs font-extrabold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm"
                      >
                        <Navigation size={15} />
                        <span>Buka Rute Google Maps</span>
                      </a>

                      <a
                        href={ord.user?.phone ? `tel:${ord.user.phone}` : '#'}
                        className={`min-h-[44px] py-2.5 px-4 rounded-2xl border text-xs font-extrabold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm ${
                          ord.user?.phone
                            ? 'bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border-[#EAEDFF]'
                            : 'bg-slate-100 text-slate-400 border-slate-200 pointer-events-none'
                        }`}
                      >
                        <Phone size={15} />
                        <span>Telepon Pelanggan</span>
                      </a>

                      <button
                        onClick={() => setProofModalOrder(ord)}
                        className="min-h-[44px] py-2.5 px-4 rounded-2xl bg-[#5EAA2B] hover:bg-[#4B8C20] text-white text-xs font-black shadow-botanical-sm flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
                      >
                        <Camera size={16} />
                        <span>Selesai & Upload Bukti</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SECTION 2: AVAILABLE READY FOR DISPATCH ORDERS */}
        {(activeTab === 'all' || activeTab === 'ready') && (
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <h2 className="text-lg font-black text-[#131B2E]">
                  Available for Pickup at Kitchen ({readyOrders.length})
                </h2>
              </div>
              <span className="text-xs text-[#64748B] font-medium hidden sm:inline">
                Pesanan yang telah selesai diracik oleh Barista KDS
              </span>
            </div>

            {readyOrders.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-[#EAEDFF] shadow-sm space-y-3">
                <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto border border-amber-100">
                  <Package size={22} />
                </div>
                <div className="text-sm font-bold text-[#131B2E]">
                  Kitchen sedang meracik pesanan berikutnya.
                </div>
                <p className="text-xs text-[#64748B] max-w-sm mx-auto">
                  Begitu barista selesai memproses pesanan di KDS, tiket dispatch akan otomatis muncul di sini secara real-time.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {readyOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white rounded-3xl p-5 border border-[#EAEDFF] shadow-botanical-sm space-y-4 hover:border-[#5EAA2B]/50 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-base font-extrabold text-[#131B2E]">
                            {ord.orderNumber}
                          </span>
                          <span className="block text-xs text-[#64748B] mt-0.5">
                            {ord.items.length} botol dikemas rapi dalam carrier bag
                          </span>
                        </div>
                        <span className="font-extrabold text-sm text-[#306C00] bg-[#E1F2D7] px-2.5 py-1 rounded-xl">
                          {formatCurrency(Number(ord.totalAmount))}
                        </span>
                      </div>

                      {/* Destination Preview */}
                      <div className="text-xs space-y-1 bg-[#F8FAF5] p-3 rounded-2xl border border-[#EAEDFF]">
                        <div className="font-bold text-[#131B2E] flex items-center gap-1.5">
                          <MapPin size={13} className="text-[#5EAA2B]" />
                          <span>Tujuan Pengantaran:</span>
                        </div>
                        <div className="text-slate-600 line-clamp-2 leading-relaxed font-medium">
                          {ord.deliveryAddress}
                        </div>
                      </div>

                      {/* Items Summary */}
                      <div className="text-[11px] text-[#64748B]">
                        <span className="font-semibold text-slate-700">Menu: </span>
                        {ord.items.map((i) => `${i.quantity}x ${i.product?.name || 'Juice'}`).join(', ')}
                      </div>
                    </div>

                    <button
                      onClick={() => handleClaimOrder(ord.id)}
                      className="w-full min-h-[44px] py-2.5 rounded-2xl bg-[#306C00] hover:bg-[#163800] text-white font-extrabold text-xs shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
                    >
                      <Bike size={15} />
                      <span>Ambil Antaran & Mulai Rute (Claim)</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SECTION 3: COMPLETED DELIVERIES TODAY */}
        {(activeTab === 'all' || activeTab === 'completed') && (
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                <h2 className="text-lg font-black text-[#131B2E]">
                  Completed Deliveries Today ({completedOrders.length})
                </h2>
              </div>
              <span className="text-xs text-[#64748B] font-medium hidden sm:inline">
                Bukti serah terima terverifikasi & poin reward dikreditkan
              </span>
            </div>

            {completedOrders.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-[#EAEDFF] shadow-sm space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100">
                  <CheckCircle2 size={22} />
                </div>
                <div className="text-sm font-bold text-[#131B2E]">
                  Belum ada pengantaran yang diselesaikan hari ini.
                </div>
                <p className="text-xs text-[#64748B] max-w-sm mx-auto">
                  Setelah Anda menyelesaikan rute dan mengunggah foto bukti serah terima, riwayatnya akan tercatat rapi di sini.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {completedOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white rounded-2xl p-4 sm:p-5 border border-emerald-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-emerald-300 transition-all"
                  >
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200">
                        <CheckCircle2 size={20} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-[#131B2E]">
                            {ord.orderNumber}
                          </span>
                          <span className="bg-emerald-100 text-emerald-700 font-bold text-[10px] px-2 py-0.5 rounded-md uppercase">
                            Delivered
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium truncate max-w-xs sm:max-w-md mt-0.5">
                          {ord.deliveryAddress}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div className="text-right">
                        <span className="font-black text-sm text-[#306C00]">
                          {formatCurrency(Number(ord.totalAmount))}
                        </span>
                        <span className="block text-[10px] font-bold text-emerald-600">
                          +{Math.floor(Number(ord.totalAmount || 0) * 10)} pts dikreditkan
                        </span>
                      </div>
                      <span className="text-xs text-slate-400 font-medium bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                        Verified POD
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
