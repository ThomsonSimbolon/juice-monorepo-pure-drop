'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Clock,
  MapPin,
  Bike,
  CheckCircle2,
  Phone,
  MessageCircle,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  Wifi,
  WifiOff
} from 'lucide-react';
import { formatCurrency } from '@juice/shared';
import { useRealtimeOrders } from '@/hooks/useRealtimeOrders';
import { LiveCourierMap } from '@/components/LiveCourierMap';

export default function OrdersTrackingPage() {
  const { orders, isConnected } = useRealtimeOrders();
  const [status, setStatus] = useState<
    'paid' | 'blending' | 'ready_for_dispatch' | 'out_for_delivery' | 'delivered'
  >('blending');
  const [showProofModal, setShowProofModal] = useState(false);

  // Sync with latest active order from SSE stream
  useEffect(() => {
    if (orders && orders.length > 0) {
      const active = orders.find(
        (o) => o.id === 'ord_8821' || o.orderNumber?.includes('8821')
      ) || orders[0];
      if (active && active.status && ['paid', 'blending', 'ready_for_dispatch', 'out_for_delivery', 'delivered'].includes(active.status)) {
        setStatus(active.status);
      }
    }
  }, [orders]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Proof Modal */}
      {showProofModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#131B2E]">Contactless Delivery Proof</h3>
              <button onClick={() => setShowProofModal(false)} className="text-xs font-bold text-[#64748B]">Close</button>
            </div>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAY04jN3vEH52j6ZEu8ymbpNxaVrmiLpW0HMGVNniYaH9LJ9qtqvR7SSi_dV0tTtleATxyoGrIc7NEzXfRtNdP3qhd0mMe0ckOX7z7E7N6Zrz3f87bv10r94v_5XwV2AElsMWoCkZhcDamJFpjDnKGX_e86yg0e7zrvOjjlmTmuTV_2SiEQFoJ3SjTAAp5F9EHySIQn1Xs-yJgmQdVIwqG_EqX19CgVbt-Li79ktm2_jp2OYEATTJXq"
              alt="Delivery proof carrier bag"
              loading="lazy"
              decoding="async"
              className="w-full h-64 object-cover rounded-2xl"
            />
            <p className="text-xs text-[#64748B]">
              Photo captured by courier Alex R. at front gate doorstep hook. Chilled craft carrier intact.
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-extrabold text-[#131B2E] tracking-tight">Active Delivery Status</h1>
            {isConnected ? (
              <span className="inline-flex items-center gap-1.5 bg-[#E1F2D7] text-[#306C00] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5EAA2B] animate-ping" />
                <Wifi size={12} />
                <span>Live SSE Stream</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-amber-200">
                <WifiOff size={12} />
                <span>Syncing</span>
              </span>
            )}
          </div>
          <p className="text-sm text-[#64748B] mt-1">Order #JS-8821 • Placed Today at 8:45 AM</p>
        </div>

        {/* Demo Dispatch Status Buttons */}
        <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-full border border-[#EAEDFF] shadow-sm">
          <span className="text-[11px] font-bold text-[#64748B] px-2">Lifecycle:</span>
          <button
            onClick={() => setStatus('paid')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              status === 'paid' ? 'bg-[#5EAA2B] text-white' : 'text-[#54634E] hover:bg-[#F2F9ED]'
            }`}
          >
            Paid
          </button>
          <button
            onClick={() => setStatus('blending')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              status === 'blending' ? 'bg-[#5EAA2B] text-white' : 'text-[#54634E] hover:bg-[#F2F9ED]'
            }`}
          >
            Blending
          </button>
          <button
            onClick={() => setStatus('ready_for_dispatch')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              status === 'ready_for_dispatch' ? 'bg-[#5EAA2B] text-white' : 'text-[#54634E] hover:bg-[#F2F9ED]'
            }`}
          >
            Packed & Ready
          </button>
          <button
            onClick={() => setStatus('out_for_delivery')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              status === 'out_for_delivery' ? 'bg-[#5EAA2B] text-white' : 'text-[#54634E] hover:bg-[#F2F9ED]'
            }`}
          >
            On Route
          </button>
          <button
            onClick={() => setStatus('delivered')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              status === 'delivered' ? 'bg-[#5EAA2B] text-white' : 'text-[#54634E] hover:bg-[#F2F9ED]'
            }`}
          >
            Delivered
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Status & Map Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status Progression Card */}
          <div className="bg-white rounded-3xl p-8 border border-[#EAEDFF] shadow-botanical-sm space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5EAA2B]">
                  Estimated Arrival
                </span>
                <h3 className="text-3xl font-extrabold text-[#306C00] mt-1">
                  {status === 'delivered'
                    ? 'Delivered!'
                    : status === 'paid'
                    ? 'Order Confirmed'
                    : '18 - 24 Minutes'}
                </h3>
              </div>
              <div className="bg-[#F2F9ED] px-4 py-2 rounded-2xl text-xs text-[#163800] font-semibold flex items-center gap-2">
                <Clock size={16} className="text-[#5EAA2B]" />
                <span>Zero-Emission Cargo Bike Dispatch</span>
              </div>
            </div>

            {/* Stepper */}
            <div className="grid grid-cols-5 gap-2 pt-4">
              {[
                { label: 'Confirmed', done: true },
                { label: 'Blending', done: status !== 'paid' },
                {
                  label: 'Packed & Ready',
                  done:
                    status === 'ready_for_dispatch' ||
                    status === 'out_for_delivery' ||
                    status === 'delivered'
                },
                {
                  label: 'On Route',
                  done: status === 'out_for_delivery' || status === 'delivered'
                },
                { label: 'Delivered', done: status === 'delivered' }
              ].map((step, idx) => (
                <div key={idx} className="space-y-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      step.done ? 'bg-[#5EAA2B]' : 'bg-[#EAEDFF]'
                    }`}
                  />
                  <span
                    className={`block text-[11px] font-bold ${
                      step.done ? 'text-[#131B2E]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Live Courier Map with Street Routing & Telemetry */}
          <LiveCourierMap
            orderStatus={status}
            orderNumber="JS-8821"
            onViewProof={() => setShowProofModal(true)}
          />
        </div>

        {/* Courier & Delivery Info Sidebar */}
        <div className="space-y-6">
          {/* Courier Card */}
          <div className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm space-y-4">
            <h3 className="text-sm font-bold text-[#131B2E]">Your Eco-Courier</h3>

            <div className="flex items-center gap-4">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYSTwcFIlua6BJT8nVXIY4wkYM0a9dyKRm4NhJWbCDoA-8PcaqqKpk7MrgJRzbneIb3Oa5Pn8FhNi9tCq03gXAYP0YY5a7HbRrVsJzkdYWMqwEybVbmBRFUAZBMyjLzWaq5-gyh2xTApUOr9X9k_lxYNRO5MF7a-Nl3o8JfChkm25Rwp_373UCNw6TIf_tIFfHRABMl41uT5KNiZpEUWlPIaM9nvpLtuzWPicTJWI0Qjf6Qppjuwjv"
                alt="Alex Rivera"
                loading="lazy"
                decoding="async"
                className="w-14 h-14 rounded-full object-cover ring-2 ring-[#E1F2D7]"
              />
              <div>
                <h4 className="text-base font-bold text-[#131B2E]">Alex Rivera</h4>
                <p className="text-xs text-[#64748B]">Eco Cargo Bike • ★ 4.98 (840 trips)</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button className="py-2.5 rounded-full bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] font-bold text-xs border border-[#EAEDFF] flex items-center justify-center gap-2">
                <Phone size={14} />
                <span>Call Courier</span>
              </button>
              <button className="py-2.5 rounded-full bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] font-bold text-xs border border-[#EAEDFF] flex items-center justify-center gap-2">
                <MessageCircle size={14} />
                <span>Message</span>
              </button>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#131B2E]">
              <MapPin size={16} className="text-[#5EAA2B]" />
              <span>Destination</span>
            </div>
            <p className="text-xs text-[#414939] leading-relaxed">
              Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan
            </p>
            <p className="text-[11px] text-[#5EAA2B] italic">
              Note: Contactless drop-off at front door hook
            </p>
          </div>

          {/* Items in this order */}
          <div className="bg-white rounded-3xl p-6 border border-[#EAEDFF] shadow-botanical-sm space-y-3">
            <h3 className="text-sm font-bold text-[#131B2E]">Order Summary</h3>
            <div className="space-y-2 text-xs text-[#414939]">
              <div className="flex justify-between">
                <span>2x Green Vitality Juice (16 oz)</span>
                <span className="font-semibold">{formatCurrency(90000)}</span>
              </div>
              <div className="flex justify-between text-[#64748B]">
                <span>Courier Delivery</span>
                <span>{formatCurrency(10000)}</span>
              </div>
              <div className="pt-2 border-t border-[#F2F3FF] flex justify-between font-bold text-sm text-[#131B2E]">
                <span>Total Paid</span>
                <span className="text-[#306C00]">{formatCurrency(100000)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
