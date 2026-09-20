'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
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
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Sliders,
  Check,
  AlertCircle,
  Wifi,
  WifiOff,
  Zap,
  Layers
} from 'lucide-react';
import { LogoutButton } from '@/components/LogoutButton';
import { useRealtimeOrders } from '@/hooks/useRealtimeOrders';
import { OrderStatus } from '@juice/shared';

interface KDSOrderItem {
  id: string;
  name: string;
  sizeName: string;
  quantity: number;
  modifiers?: string[];
}

interface KDSOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  status: OrderStatus;
  deliveryType: 'asap' | 'scheduled';
  createdAt: number; // timestamp in ms
  items: KDSOrderItem[];
  courierName?: string;
  courierStatus?: 'Assigned' | 'Arrived' | 'Ready';
}

interface QuickStockItem {
  id: string;
  name: string;
  type: 'size' | 'ingredient';
  isAvailable: boolean;
}

export default function KitchenOperatorKDS() {
  const [currentTime, setCurrentTime] = useState<number>(Date.now());
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [isOosDrawerOpen, setIsOosDrawerOpen] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'tickets' | 'batching'>('tickets');
  const [selectedStation, setSelectedStation] = useState<'all' | 'Cold Press' | 'Vitamix Blender' | 'Immunity Press'>('all');
  const [batchActionLoading, setBatchActionLoading] = useState<string | null>(null);

  // Quick OOS state
  const [stockItems, setStockItems] = useState<QuickStockItem[]>([
    { id: 'size_12', name: '12 oz Bottles', type: 'size', isAvailable: true },
    { id: 'size_16', name: '16 oz Bottles', type: 'size', isAvailable: true },
    { id: 'size_20', name: '20 oz Bottles', type: 'size', isAvailable: true },
    { id: 'ing_kale', name: 'Organic Kale', type: 'ingredient', isAvailable: true },
    { id: 'ing_ginger', name: 'Fresh Ginger Root', type: 'ingredient', isAvailable: true },
    { id: 'ing_acai', name: 'Brazilian Acai Puree', type: 'ingredient', isAvailable: true },
    { id: 'ing_dragon', name: 'Red Dragon Fruit', type: 'ingredient', isAvailable: true },
    { id: 'ing_avocado', name: 'Hass Avocado', type: 'ingredient', isAvailable: false }
  ]);

  // Helper mapper from server store LiveOrder to KDSOrder
  const mapLiveOrderToKDS = (o: any): KDSOrder => ({
    id: o.id,
    orderNumber: o.orderNumber?.replace('#', '') || o.id,
    customerName: o.user?.fullName || 'Customer',
    status: o.status,
    deliveryType: (o.deliveryType as any) || 'asap',
    createdAt: new Date(o.createdAt).getTime(),
    courierName: o.courierName,
    courierStatus: o.courierStatus,
    items: (o.items || []).map((item: any) => ({
      id: item.id,
      name: item.product?.name || item.productId,
      sizeName: item.sizeName,
      quantity: item.quantity,
      modifiers: item.modifiers || []
    }))
  });

  // Audio synthesizer chime using Web Audio API
  const playChime = useCallback(() => {
    if (!audioEnabled || typeof window === 'undefined') return;
    try {
      const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      const ctx = new AudioContext();
      
      const playTone = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
        gain.gain.setValueAtTime(0.3, ctx.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + start);
        osc.stop(ctx.currentTime + start + duration);
      };

      playTone(587.33, 0, 0.25); // D5
      playTone(880.00, 0.15, 0.4); // A5
    } catch {
      // Audio context might be restricted before interaction
    }
  }, [audioEnabled]);

  // Instant SSE Event-driven Chime
  const handleNewPaidOrder = useCallback((newOrder: any) => {
    playChime();
  }, [playChime]);

  // Real-Time Server-Sent Events stream with graceful reconnect
  const { orders: rawOrders, setOrders, isConnected, refetch: fetchOrders } = useRealtimeOrders(handleNewPaidOrder);

  // Mapped KDS orders from realtime stream
  const orders = useMemo(() => {
    return rawOrders.map(mapLiveOrderToKDS);
  }, [rawOrders]);

  // Clock tick to update elapsed timers every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Move status handlers with live API mutations
  const handleStartBlending = async (orderId: string) => {
    setOrders((prev: any[]) =>
      prev.map((o: any) => (o.id === orderId ? { ...o, status: 'blending' } : o))
    );
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'blending' })
      });
      fetchOrders();
    } catch (e) {
      console.error('Failed to update status to blending:', e);
    }
  };

  const handleMarkReady = async (orderId: string) => {
    setOrders((prev: any[]) =>
      prev.map((o: any) =>
        o.id === orderId
          ? { ...o, status: 'ready_for_dispatch', courierName: 'Budi (Motorbike #1)', courierStatus: 'Ready' }
          : o
      )
    );
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'ready_for_dispatch',
          courierName: 'Budi (Motorbike #1)',
          courierStatus: 'Ready'
        })
      });
      fetchOrders();
    } catch (e) {
      console.error('Failed to update status to ready_for_dispatch:', e);
    }
  };

  const handleConfirmHandover = async (orderId: string) => {
    setOrders((prev: any[]) => prev.filter((o: any) => o.id !== orderId));
    try {
      await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'out_for_delivery' })
      });
      fetchOrders();
    } catch (e) {
      console.error('Failed to update status to out_for_delivery:', e);
    }
  };

  const toggleStock = (id: string) => {
    setStockItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isAvailable: !item.isAvailable } : item))
    );
  };

  // Smart Recipe Batching Aggregator: Group items by identical recipe across paid & blending tickets
  const recipeBatches = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status === 'paid' || o.status === 'blending');
    const batchMap: Record<string, {
      key: string;
      name: string;
      sizeName: string;
      station: 'Cold Press' | 'Vitamix Blender' | 'Immunity Press';
      totalQuantity: number;
      statusSummary: { paid: number; blending: number };
      orders: Array<{
        orderId: string;
        orderNumber: string;
        customerName: string;
        quantity: number;
        modifiers: string[];
        status: OrderStatus;
      }>;
      allModifiers: string[];
      estimatedMinutesSaved: number;
    }> = {};

    for (const ord of activeOrders) {
      for (const item of ord.items) {
        const key = `${item.name}__${item.sizeName}`;
        if (!batchMap[key]) {
          let station: 'Cold Press' | 'Vitamix Blender' | 'Immunity Press' = 'Cold Press';
          const lower = item.name.toLowerCase();
          if (
            lower.includes('smoothie') ||
            lower.includes('acai') ||
            lower.includes('punch') ||
            lower.includes('hydrate') ||
            lower.includes('berry')
          ) {
            station = 'Vitamix Blender';
          } else if (lower.includes('shot') || lower.includes('immunity')) {
            station = 'Immunity Press';
          }

          batchMap[key] = {
            key,
            name: item.name,
            sizeName: item.sizeName,
            station,
            totalQuantity: 0,
            statusSummary: { paid: 0, blending: 0 },
            orders: [],
            allModifiers: [],
            estimatedMinutesSaved: 0
          };
        }

        batchMap[key].totalQuantity += item.quantity;
        if (ord.status === 'paid') batchMap[key].statusSummary.paid += item.quantity;
        if (ord.status === 'blending') batchMap[key].statusSummary.blending += item.quantity;

        batchMap[key].orders.push({
          orderId: ord.id,
          orderNumber: ord.orderNumber,
          customerName: ord.customerName,
          quantity: item.quantity,
          modifiers: item.modifiers || [],
          status: ord.status
        });

        if (item.modifiers && item.modifiers.length > 0) {
          batchMap[key].allModifiers.push(...item.modifiers);
        }
      }
    }

    // Calculate time saved (e.g. 2 min prep per individual bottle vs 3 min batch)
    return Object.values(batchMap).map((b) => {
      const individualTime = b.totalQuantity * 2.5;
      const batchTime = 3.0 + (b.totalQuantity - 1) * 0.5;
      const saved = Math.max(1, Math.round(individualTime - batchTime));
      return { ...b, estimatedMinutesSaved: saved };
    }).sort((a, b) => b.totalQuantity - a.totalQuantity);
  }, [orders]);

  // Batch action: start blending multiple orders
  const handleBatchBlend = async (batchKey: string, orderIds: string[]) => {
    setBatchActionLoading(batchKey);
    setOrders((prev: any[]) =>
      prev.map((o: any) => (orderIds.includes(o.id) ? { ...o, status: 'blending' } : o))
    );
    playChime();

    try {
      await fetch('/api/orders/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'batch_blend',
          orderIds
        })
      });
      fetchOrders();
    } catch (e) {
      console.error('Failed to batch blend:', e);
    } finally {
      setBatchActionLoading(null);
    }
  };

  // Batch action: mark ready all orders in this batch
  const handleBatchReady = async (batchKey: string, orderIds: string[]) => {
    setBatchActionLoading(batchKey);
    setOrders((prev: any[]) =>
      prev.map((o: any) =>
        orderIds.includes(o.id)
          ? { ...o, status: 'ready_for_dispatch', courierName: 'Budi (Motorbike #1)', courierStatus: 'Ready' }
          : o
      )
    );
    playChime();

    try {
      await fetch('/api/orders/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'batch_ready',
          orderIds
        })
      });
      fetchOrders();
    } catch (e) {
      console.error('Failed to batch ready:', e);
    } finally {
      setBatchActionLoading(null);
    }
  };

  const filteredBatches = useMemo(() => {
    if (selectedStation === 'all') return recipeBatches;
    return recipeBatches.filter((b) => b.station === selectedStation);
  }, [recipeBatches, selectedStation]);

  // Filter columns
  const newOrders = orders.filter((o) => o.status === 'paid');
  const blendingOrders = orders.filter((o) => o.status === 'blending');
  const readyOrders = orders.filter((o) => o.status === 'ready_for_dispatch');

  // Format elapsed seconds as MM:SS
  const formatElapsed = (createdAt: number) => {
    const totalSecs = Math.max(0, Math.floor((currentTime - createdAt) / 1000));
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isOverSLA = (createdAt: number) => {
    const totalSecs = (currentTime - createdAt) / 1000;
    return totalSecs > 420; // 7 minutes
  };

  const getSizeBadgeColor = (sizeName: string) => {
    if (sizeName.includes('12')) return 'bg-amber-500/25 text-amber-300 border-amber-500/40';
    if (sizeName.includes('20')) return 'bg-purple-500/25 text-purple-300 border-purple-500/40';
    return 'bg-emerald-500/25 text-emerald-300 border-emerald-500/40'; // 16 oz
  };

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* KDS Kitchen Top Bar */}
      <header className="h-16 px-6 bg-[#0B1120] border-b border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-[#5EAA2B]/20 border border-[#5EAA2B]/40 flex items-center justify-center text-[#5EAA2B]">
              <ChefHat size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-white tracking-tight">KITCHEN DISPLAY SYSTEM</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[#5EAA2B]/20 text-[#A6F870] font-bold border border-[#5EAA2B]/30">
                  Store #01
                </span>
                {isConnected ? (
                  <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <Wifi size={11} />
                    <span>SSE Live</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                    <WifiOff size={11} />
                    <span>Reconnecting</span>
                  </span>
                )}
              </div>
              <span className="text-[11px] text-slate-400 font-medium">Real-time Order Preparation & Barista Dispatch</span>
            </div>
          </Link>
        </div>

        {/* View Switcher: Mode Tiket vs Smart Batching */}
        <div className="flex items-center bg-[#0F172A] p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setViewMode('tickets')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              viewMode === 'tickets'
                ? 'bg-[#5EAA2B] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ChefHat size={14} />
            <span>Mode Tiket ({orders.length})</span>
          </button>
          <button
            onClick={() => setViewMode('batching')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              viewMode === 'batching'
                ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                : 'text-slate-400 hover:text-amber-400'
            }`}
          >
            <Zap size={14} className={viewMode === 'batching' ? 'fill-current' : ''} />
            <span>Smart Batching ({recipeBatches.length})</span>
          </button>
        </div>

        {/* Live Metrics & Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-6 border-r border-slate-800 pr-6">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Active Tickets</span>
              <span className="text-base font-black text-white">{orders.length} Orders</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">SLA Avg Speed</span>
              <span className="text-base font-black text-[#A6F870]">4m 12s</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setAudioEnabled(!audioEnabled);
                if (!audioEnabled) playChime();
              }}
              title={audioEnabled ? 'Mute Chime' : 'Unmute Chime'}
              className={`p-2.5 rounded-xl border transition-all ${
                audioEnabled
                  ? 'bg-emerald-950/40 border-emerald-700/50 text-emerald-400 hover:bg-emerald-900/50'
                  : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {audioEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>

            <button
              onClick={playChime}
              className="text-xs font-bold px-3 py-2 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 active:scale-95 transition-all"
            >
              Test Chime
            </button>

            <button
              onClick={() => setIsOosDrawerOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-sm hover:bg-amber-500/25 active:scale-95 transition-all"
            >
              <Sliders size={16} />
              <span>Quick OOS</span>
            </button>

            <LogoutButton variant="icon" className="bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-rose-400 hover:bg-rose-950/40" />
          </div>
        </div>
      </header>

      {/* Main Content: Mode Tiket Kanban OR Smart Recipe Batching */}
      {viewMode === 'tickets' ? (
        /* 3-Column Interactive Kanban Stream */
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 p-4 overflow-hidden bg-[#0F172A]">
        {/* COLUMN 1: NEW / PAID */}
        <section className="flex flex-col bg-[#1E293B]/70 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="p-3.5 bg-[#1E293B] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
              <h2 className="font-extrabold text-sm uppercase tracking-wider text-blue-300">
                New / Paid ({newOrders.length})
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-slate-400">Audio Chime On</span>
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-3">
            {newOrders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center p-6">
                <CheckCircle2 size={36} className="mb-2 text-slate-600" />
                <p className="text-sm font-medium">All incoming orders handled</p>
              </div>
            ) : (
              newOrders.map((order) => {
                const elapsed = formatElapsed(order.createdAt);
                return (
                  <div
                    key={order.id}
                    className="p-4 rounded-xl bg-[#0F172A] border border-blue-900/40 shadow-lg flex flex-col justify-between transition-all hover:border-blue-600/60"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-base font-black text-white">#{order.orderNumber}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-black bg-blue-500/20 text-blue-300 border border-blue-500/30 uppercase">
                            {order.deliveryType}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300">
                          <Clock size={13} className="text-blue-400" />
                          <span>{elapsed} ago</span>
                        </div>
                      </div>
                      <div className="text-xs text-slate-400 font-semibold mb-3">
                        Customer: <span className="text-slate-200">{order.customerName}</span>
                      </div>

                      {/* Items */}
                      <div className="space-y-2 mb-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="bg-[#1E293B] p-2.5 rounded-lg border border-slate-800">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-slate-100">
                                {item.quantity}x {item.name}
                              </span>
                              <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${getSizeBadgeColor(item.sizeName)}`}>
                                {item.sizeName}
                              </span>
                            </div>
                            {item.modifiers && item.modifiers.length > 0 && (
                              <div className="mt-1 flex flex-wrap gap-1">
                                {item.modifiers.map((mod, idx) => (
                                  <span
                                    key={idx}
                                    className="bg-yellow-400 text-yellow-950 font-black text-[11px] px-2 py-0.5 rounded shadow-sm"
                                  >
                                    + {mod}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartBlending(order.id)}
                      className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                    >
                      <Play size={16} fill="currentColor" />
                      <span>Start Blending</span>
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* COLUMN 2: BLENDING IN-PROGRESS */}
        <section className="flex flex-col bg-[#1E293B]/70 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="p-3.5 bg-[#1E293B] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
              <h2 className="font-extrabold text-sm uppercase tracking-wider text-amber-300">
                Blending In-Progress ({blendingOrders.length})
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-slate-400">SLA Target: 7 min</span>
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-3">
            {blendingOrders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center p-6">
                <Flame size={36} className="mb-2 text-slate-600" />
                <p className="text-sm font-medium">Ready for next batch to blend</p>
              </div>
            ) : (
              blendingOrders.map((order) => {
                const elapsed = formatElapsed(order.createdAt);
                const overSLA = isOverSLA(order.createdAt);

                return (
                  <div
                    key={order.id}
                    className={`p-4 rounded-xl flex flex-col justify-between transition-all ${
                      overSLA
                        ? 'bg-rose-950/30 border-2 border-rose-500/80 shadow-rose-950/50 shadow-xl'
                        : 'bg-[#0F172A] border border-amber-500/40 shadow-lg'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-base font-black text-white">#{order.orderNumber}</span>
                          {overSLA && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-rose-500 text-white animate-pulse flex items-center gap-1">
                              <AlertTriangle size={10} />
                              <span>OverSLA</span>
                            </span>
                          )}
                        </div>
                        <div
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-black ${
                            overSLA ? 'bg-rose-500 text-white' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          <Clock size={13} />
                          <span>[{elapsed}]</span>
                        </div>
                      </div>

                      <div className="text-xs text-slate-400 font-semibold mb-3">
                        Barista Station: <span className="text-slate-200">Blender #2</span> • {order.customerName}
                      </div>

                      {/* Items */}
                      <div className="space-y-2 mb-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="bg-[#1E293B] p-2.5 rounded-lg border border-slate-800">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-slate-100">
                                {item.quantity}x {item.name}
                              </span>
                              <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${getSizeBadgeColor(item.sizeName)}`}>
                                {item.sizeName}
                              </span>
                            </div>
                            {item.modifiers && item.modifiers.length > 0 && (
                              <div className="mt-1.5 flex flex-wrap gap-1">
                                {item.modifiers.map((mod, idx) => (
                                  <span
                                    key={idx}
                                    className="bg-yellow-400 text-yellow-950 font-black text-[11px] px-2 py-0.5 rounded shadow-sm"
                                  >
                                    + {mod}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleMarkReady(order.id)}
                      className="w-full h-11 rounded-xl bg-[#5EAA2B] hover:bg-[#4B8C20] active:scale-95 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                    >
                      <PackageCheck size={18} />
                      <span>Mark Ready for Dispatch</span>
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* COLUMN 3: READY FOR DISPATCH */}
        <section className="flex flex-col bg-[#1E293B]/70 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="p-3.5 bg-[#1E293B] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <h2 className="font-extrabold text-sm uppercase tracking-wider text-emerald-300">
                Ready for Dispatch ({readyOrders.length})
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-slate-400">Awaiting Courier Pickup</span>
          </div>

          <div className="flex-1 p-3 overflow-y-auto space-y-3">
            {readyOrders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center p-6">
                <CheckCircle2 size={36} className="mb-2 text-slate-600" />
                <p className="text-sm font-medium">No pending dispatches</p>
              </div>
            ) : (
              readyOrders.map((order) => {
                const elapsed = formatElapsed(order.createdAt);
                return (
                  <div
                    key={order.id}
                    className="p-4 rounded-xl bg-[#0F172A] border border-emerald-600/40 shadow-lg flex flex-col justify-between transition-all hover:border-emerald-500/70"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-base font-black text-white">#{order.orderNumber}</span>
                        <span className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-400">
                          <Clock size={13} />
                          <span>[{elapsed}]</span>
                        </span>
                      </div>

                      {/* Courier Tag */}
                      <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-700/50 flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                          <span className="text-xs font-bold text-emerald-200">
                            Courier: {order.courierName || 'Unassigned'}
                          </span>
                        </div>
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-500/30 text-emerald-200 border border-emerald-500/40">
                          {order.courierStatus || 'Waiting'}
                        </span>
                      </div>

                      {/* Items summary */}
                      <div className="space-y-1.5 mb-4">
                        {order.items.map((item) => (
                          <div key={item.id} className="text-xs text-slate-300 flex justify-between font-medium">
                            <span>
                              {item.quantity}x {item.name}
                            </span>
                            <span className="font-bold text-slate-400">{item.sizeName}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleConfirmHandover(order.id)}
                      className="w-full h-11 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 border border-slate-700 font-extrabold text-sm flex items-center justify-center gap-2 transition-all hover:text-white"
                    >
                      <CheckCircle2 size={16} className="text-emerald-400" />
                      <span>Confirm Handover</span>
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
      ) : (
        /* Smart Recipe Batching View */
        <div className="flex-1 flex flex-col p-4 overflow-hidden bg-[#0F172A] space-y-4">
          {/* Subheader: Station Filter & Time Saving Metrics */}
          <div className="bg-[#1E293B] p-3 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0 shadow-lg">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Station:</span>
              {(['all', 'Cold Press', 'Vitamix Blender', 'Immunity Press'] as const).map((station) => (
                <button
                  key={station}
                  onClick={() => setSelectedStation(station)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedStation === station
                      ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {station === 'all'
                    ? `Semua Station (${recipeBatches.length})`
                    : station === 'Cold Press'
                    ? `🍏 Cold-Press (${recipeBatches.filter((b) => b.station === 'Cold Press').length})`
                    : station === 'Vitamix Blender'
                    ? `🫐 Vitamix Blender (${recipeBatches.filter((b) => b.station === 'Vitamix Blender').length})`
                    : `⚡ Immunity Press (${recipeBatches.filter((b) => b.station === 'Immunity Press').length})`}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 bg-emerald-950/50 border border-emerald-500/30 px-3.5 py-1.5 rounded-xl text-emerald-300 text-xs font-bold shadow-inner">
              <Sparkles size={14} className="text-emerald-400" />
              <span>
                Efisiensi Dapur: Hemat ~{recipeBatches.reduce((sum, b) => sum + b.estimatedMinutesSaved, 0)} Menit vs Racik Satuan
              </span>
            </div>
          </div>

          {/* Batching Cards Grid */}
          <div className="flex-1 overflow-y-auto pr-1">
            {filteredBatches.length === 0 ? (
              <div className="h-full min-h-[360px] flex flex-col items-center justify-center text-center p-8 bg-[#1E293B]/50 rounded-3xl border border-slate-800 space-y-3">
                <div className="w-16 h-16 rounded-3xl bg-slate-800 text-slate-500 flex items-center justify-center border border-slate-700 shadow-lg">
                  <CheckCircle2 size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-lg font-black text-white">Semua Batch Resep Selesai!</h3>
                <p className="text-xs text-slate-400 max-w-md leading-relaxed">
                  Tidak ada antrean resep jus atau smoothie yang perlu diracik saat ini. Begitu pelanggan melakukan pembayaran, sistem akan otomatis mengelompokkannya di sini secara real-time.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-6">
                {filteredBatches.map((batch) => {
                  const hasPendingPaid = batch.statusSummary.paid > 0;
                  const isBlending = batch.statusSummary.blending > 0;
                  const isLoading = batchActionLoading === batch.key;

                  return (
                    <div
                      key={batch.key}
                      className={`p-5 rounded-3xl border shadow-xl flex flex-col justify-between transition-all space-y-4 ${
                        isBlending
                          ? 'bg-[#1E293B] border-amber-500/60 ring-1 ring-amber-500/30'
                          : 'bg-[#1E293B] border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        {/* Top Badges */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border ${
                              batch.station === 'Cold Press'
                                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30'
                                : batch.station === 'Vitamix Blender'
                                ? 'bg-purple-950/60 text-purple-300 border-purple-500/30'
                                : 'bg-amber-950/60 text-amber-300 border-amber-500/30'
                            }`}
                          >
                            {batch.station}
                          </span>

                          <span className="text-[11px] font-mono text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded-lg border border-emerald-500/20">
                            ⚡ Hemat {batch.estimatedMinutesSaved}m
                          </span>
                        </div>

                        {/* Title & Total Quantity Portion */}
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div>
                            <h3 className="text-lg font-black text-white leading-tight">
                              {batch.name}
                            </h3>
                            <span className={`inline-block mt-1 text-xs font-bold px-2.5 py-0.5 rounded-lg border ${getSizeBadgeColor(batch.sizeName)}`}>
                              {batch.sizeName}
                            </span>
                          </div>

                          <div className="text-right shrink-0">
                            <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex flex-col items-center justify-center font-black shadow-inner">
                              <span className="text-xl leading-none">{batch.totalQuantity}x</span>
                              <span className="text-[9px] uppercase font-bold text-amber-300/80 mt-0.5">Porsi</span>
                            </div>
                          </div>
                        </div>

                        {/* Associated Order Tickets Breakdown */}
                        <div className="bg-[#0F172A] p-3 rounded-2xl border border-slate-800/80 space-y-2">
                          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
                            <span>Tiket Pemesan ({batch.orders.length} order):</span>
                            <span className="text-slate-500 text-[10px]">Porsi / Status</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {batch.orders.map((ord, idx) => (
                              <span
                                key={idx}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border ${
                                  ord.status === 'blending'
                                    ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                                    : 'bg-blue-500/15 text-blue-300 border-blue-500/30'
                                }`}
                              >
                                <span>#{ord.orderNumber}</span>
                                <span className="opacity-70">({ord.quantity}x)</span>
                                <span className="text-[10px] opacity-60">• {ord.customerName}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Modifiers Warning Badge if any */}
                        {batch.allModifiers.length > 0 && (
                          <div className="mt-3 p-3 rounded-2xl bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 space-y-1.5">
                            <div className="flex items-center gap-1.5 text-xs font-black text-yellow-400">
                              <AlertTriangle size={14} />
                              <span>Catatan Kustomisasi Bahan ({batch.allModifiers.length}):</span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {batch.allModifiers.map((mod, idx) => (
                                <span
                                  key={idx}
                                  className="bg-yellow-400 text-yellow-950 font-black text-[10px] px-2 py-0.5 rounded-lg shadow-sm"
                                >
                                  + {mod}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Batch Action Buttons */}
                      <div className="pt-2 border-t border-slate-800 space-y-2">
                        {hasPendingPaid && (
                          <button
                            onClick={() => handleBatchBlend(batch.key, batch.orders.map((o) => o.orderId))}
                            disabled={isLoading}
                            className="w-full min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                          >
                            <Zap size={16} className="fill-current" />
                            <span>
                              {isLoading
                                ? 'Memproses Batch...'
                                : `Mulai Racik Batch (${batch.totalQuantity} Porsi Sekaligus)`}
                            </span>
                          </button>
                        )}

                        {isBlending && (
                          <button
                            onClick={() => handleBatchReady(batch.key, batch.orders.map((o) => o.orderId))}
                            disabled={isLoading}
                            className="w-full min-h-[44px] rounded-xl bg-[#5EAA2B] hover:bg-[#4B8C20] active:scale-95 text-white font-black text-xs flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                          >
                            <CheckCircle2 size={16} />
                            <span>
                              {isLoading
                                ? 'Menandai Selesai...'
                                : `Selesaikan Batch & Siapkan Tiket`}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* KDS Kitchen Footer Bar (Deactivated / Commented out per user request) */}
      {/*
      <footer className="h-10 px-6 bg-[#0B1120] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 shrink-0 font-medium">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Kitchen Live Stream: Connected
          </span>
          <span className="text-slate-700">•</span>
          <span>Barista Station #01 (Cold-Pressed & Blenders)</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Auto-Sync: Active (1s)</span>
          <span className="text-slate-700">•</span>
          <span>SLA Target: 7m 00s</span>
        </div>
      </footer>
      */}

      {/* QUICK OOS DRAWER (Modal Slide-over) */}
      {isOosDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-[#1E293B] h-full shadow-2xl flex flex-col border-l border-slate-700 animate-in slide-in-from-right duration-300">
            <div className="p-5 border-b border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300">
                  <Sliders size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white">Quick Out-of-Stock (OOS)</h3>
                  <p className="text-xs text-slate-400">Toggle immediate availability for sizes and raw items</p>
                </div>
              </div>
              <button
                onClick={() => setIsOosDrawerOpen(false)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-5 overflow-y-auto space-y-6">
              {/* Bottle Sizes Toggle */}
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-slate-400 block mb-3">
                  Bottle Sizes
                </span>
                <div className="space-y-2">
                  {stockItems
                    .filter((item) => item.type === 'size')
                    .map((item) => (
                      <div
                        key={item.id}
                        onClick={() => toggleStock(item.id)}
                        className="p-3.5 rounded-xl bg-[#0F172A] border border-slate-800 flex items-center justify-between cursor-pointer hover:border-slate-700 transition-colors"
                      >
                        <span className="text-sm font-bold text-white">{item.name}</span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded ${
                              item.isAvailable ? 'bg-emerald-950 text-emerald-300' : 'bg-rose-950 text-rose-300'
                            }`}
                          >
                            {item.isAvailable ? 'In Stock' : 'Out of Stock'}
                          </span>
                          {item.isAvailable ? (
                            <ToggleRight size={28} className="text-[#5EAA2B]" />
                          ) : (
                            <ToggleLeft size={28} className="text-slate-500" />
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Key Ingredients Toggle */}
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-slate-400 block mb-3">
                  Critical Raw Botanicals
                </span>
                <div className="space-y-2">
                  {stockItems
                    .filter((item) => item.type === 'ingredient')
                    .map((item) => (
                      <div
                        key={item.id}
                        onClick={() => toggleStock(item.id)}
                        className="p-3.5 rounded-xl bg-[#0F172A] border border-slate-800 flex items-center justify-between cursor-pointer hover:border-slate-700 transition-colors"
                      >
                        <span className="text-sm font-bold text-white">{item.name}</span>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded ${
                              item.isAvailable ? 'bg-emerald-950 text-emerald-300' : 'bg-rose-950 text-rose-300'
                            }`}
                          >
                            {item.isAvailable ? 'Available' : 'Unavailable'}
                          </span>
                          {item.isAvailable ? (
                            <ToggleRight size={28} className="text-[#5EAA2B]" />
                          ) : (
                            <ToggleLeft size={28} className="text-slate-500" />
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-700 bg-[#0F172A] flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Updates sync instantly to Storefront</span>
              <button
                onClick={() => setIsOosDrawerOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-[#5EAA2B] hover:bg-[#4B8C20] text-white font-bold text-sm transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
