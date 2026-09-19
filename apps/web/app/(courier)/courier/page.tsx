'use client';

import React, { useState, useEffect } from 'react';
import {
  Bike,
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Camera,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { OrderStatus, formatCurrency } from '@juice/shared';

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
  items: CourierOrderItem[];
  user?: { fullName: string; phone?: string | null };
}

export default function CourierDispatchPortal() {
  const [orders, setOrders] = useState<CourierOrder[]>([
    {
      id: 'ord_sample_8821',
      orderNumber: 'JS-8821',
      subtotal: 13.00,
      deliveryFee: 2.50,
      totalAmount: 15.50,
      deliveryAddress: '742 Evergreen Terrace, Beverly Hills, CA 90210',
      deliveryType: 'asap',
      status: 'out_for_delivery',
      estimatedDeliveryTime: '15-20 min',
      createdAt: new Date().toISOString(),
      user: { fullName: 'Emma Watson', phone: '+1 (555) 234-5678' },
      items: [
        {
          id: 'item_1',
          sizeName: '16 oz',
          quantity: 2,
          product: { name: 'Green Vitality Juice' }
        }
      ]
    },
    {
      id: 'ord_sample_8825',
      orderNumber: 'JS-8825',
      subtotal: 21.50,
      deliveryFee: 2.50,
      totalAmount: 24.00,
      deliveryAddress: '902 Sunset Blvd, West Hollywood, CA 90069',
      deliveryType: 'asap',
      status: 'ready_for_dispatch',
      estimatedDeliveryTime: '25 min',
      createdAt: new Date(Date.now() - 600000).toISOString(),
      user: { fullName: 'Liam Gallagher', phone: '+1 (555) 345-6789' },
      items: [
        {
          id: 'item_2',
          sizeName: '16 oz',
          quantity: 1,
          product: { name: 'Acai Power Smoothie' }
        },
        {
          id: 'item_3',
          sizeName: '20 oz',
          quantity: 1,
          product: { name: 'Dragon Punch Bowl Elixir' }
        }
      ]
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [proofModalOrder, setProofModalOrder] = useState<CourierOrder | null>(null);
  const [proofSubmitted, setProofSubmitted] = useState(false);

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

  const handleClaimOrder = async (orderId: string) => {
    try {
      await fetch(`/api/orders/${orderId}/claim`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courierId: 'usr_courier_alex' })
      });
    } catch (e) {
      console.warn('Claimed order locally');
    }

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: 'out_for_delivery', estimatedDeliveryTime: '15-20 min' }
          : o
      )
    );
  };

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

  const readyOrders = orders.filter((o) => o.status === 'ready_for_dispatch');
  const activeDeliveries = orders.filter((o) => o.status === 'out_for_delivery');
  const completedOrders = orders.filter((o) => o.status === 'delivered');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#5EAA2B] text-white flex items-center justify-center shadow-botanical-md">
            <Bike size={26} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#131B2E]">
                Courier Dispatch Portal
              </h1>
              <span className="bg-[#E1F2D7] text-[#306C00] font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase">
                Active Eco-Courier
              </span>
            </div>
            <p className="text-xs text-[#64748B]">
              Logged in as Alex Rivera • Eco E-Cargo Bike No. 04
            </p>
          </div>
        </div>

        <button
          onClick={fetchOrders}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#F2F9ED] text-[#306C00] border border-[#EAEDFF] text-xs font-bold shadow-sm"
        >
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          <span>Refresh Tasks</span>
        </button>
      </div>

      {/* Proof of Delivery Modal */}
      {proofModalOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-botanical-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#131B2E]">
                Delivery Photo Confirmation
              </h3>
              <button
                onClick={() => setProofModalOrder(null)}
                className="text-xs font-bold text-[#64748B]"
              >
                Close
              </button>
            </div>

            {proofSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#E1F2D7] text-[#306C00] flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="text-lg font-bold text-[#131B2E]">Delivery Confirmed!</h4>
                <p className="text-xs text-[#64748B]">
                  Reward points automatically credited to customer. Excellent work!
                </p>
              </div>
            ) : (
              <>
                <div className="relative rounded-2xl overflow-hidden border border-[#EAEDFF] bg-[#F8FAF5] aspect-video flex items-center justify-center">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAY04jN3vEH52j6ZEu8ymbpNxaVrmiLpW0HMGVNniYaH9LJ9qtqvR7SSi_dV0tTtleATxyoGrIc7NEzXfRtNdP3qhd0mMe0ckOX7z7E7N6Zrz3f87bv10r94v_5XwV2AElsMWoCkZhcDamJFpjDnKGX_e86yg0e7zrvOjjlmTmuTV_2SiEQFoJ3SjTAAp5F9EHySIQn1Xs-yJgmQdVIwqG_EqX19CgVbt-Li79ktm2_jp2OYEATTJXq"
                    alt="Delivery proof carrier"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                    <Camera size={12} />
                    <span>GPS Stamp Beverly Hills</span>
                  </div>
                </div>

                <div className="text-xs text-[#64748B]">
                  Order <span className="font-bold text-[#131B2E]">{proofModalOrder.orderNumber}</span> drop-off photo at front gate hook.
                </div>

                <button
                  onClick={() => handleCompleteDelivery(proofModalOrder.id)}
                  className="w-full py-3 rounded-2xl bg-[#5EAA2B] hover:bg-[#4B8C20] text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={16} />
                  <span>Confirm Delivery & Credit Reward Points</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <div className="space-y-8">
        {/* SECTION 1: IN TRANSIT ACTIVE DELIVERIES */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-[#5EAA2B] animate-ping" />
            <h2 className="text-lg font-extrabold text-[#131B2E]">
              Current Active Deliveries ({activeDeliveries.length})
            </h2>
          </div>

          {activeDeliveries.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center text-xs text-[#64748B] border border-[#EAEDFF]">
              No deliveries currently in transit. Claim an order below to start your route.
            </div>
          ) : (
            <div className="space-y-4">
              {activeDeliveries.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white rounded-3xl p-6 border-2 border-[#5EAA2B] shadow-botanical-md space-y-4"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div>
                      <span className="text-xl font-black text-[#131B2E]">
                        {ord.orderNumber}
                      </span>
                      <span className="block text-xs text-[#5EAA2B] font-bold mt-0.5">
                        ETA: {ord.estimatedDeliveryTime}
                      </span>
                    </div>
                    <span className="bg-[#E1F2D7] text-[#306C00] font-extrabold text-xs px-3 py-1 rounded-full uppercase">
                      Out for Delivery
                    </span>
                  </div>

                  {/* Destination Info */}
                  <div className="bg-[#F8FAF5] p-4 rounded-2xl space-y-2 border border-[#EAEDFF]">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="text-[#5EAA2B] mt-0.5 shrink-0" />
                      <div>
                        <div className="font-extrabold text-[#131B2E] text-sm">
                          {ord.user?.fullName || 'Emma Watson'}
                        </div>
                        <div className="text-xs text-[#414939] leading-relaxed">
                          {ord.deliveryAddress}
                        </div>
                        <div className="text-[11px] text-[#5EAA2B] font-semibold mt-1">
                          Instruction: Contactless drop-off at front door hook
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(
                        ord.deliveryAddress
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2.5 px-4 rounded-2xl bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border border-[#EAEDFF] text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <Navigation size={15} />
                      <span>Open in Maps</span>
                    </a>

                    <a
                      href={`tel:${ord.user?.phone || '5552345678'}`}
                      className="py-2.5 px-4 rounded-2xl bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border border-[#EAEDFF] text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <Phone size={15} />
                      <span>Call Customer</span>
                    </a>

                    <button
                      onClick={() => setProofModalOrder(ord)}
                      className="py-2.5 px-4 rounded-2xl bg-[#5EAA2B] hover:bg-[#4B8C20] text-white text-xs font-extrabold shadow-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <Camera size={15} />
                      <span>Complete & Upload Proof</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SECTION 2: AVAILABLE READY FOR DISPATCH ORDERS */}
        <div>
          <h2 className="text-lg font-extrabold text-[#131B2E] mb-4">
            Available for Pickup at Kitchen ({readyOrders.length})
          </h2>

          {readyOrders.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center text-xs text-[#64748B] border border-[#EAEDFF]">
              Kitchen is currently blending orders. Check back in a few minutes.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {readyOrders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white rounded-3xl p-5 border border-[#EAEDFF] shadow-botanical-sm space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-base font-extrabold text-[#131B2E]">
                        {ord.orderNumber}
                      </span>
                      <span className="block text-xs text-[#64748B] mt-0.5">
                        {ord.items.length} items packed in carrier
                      </span>
                    </div>
                    <span className="font-extrabold text-sm text-[#306C00]">
                      {formatCurrency(Number(ord.totalAmount))}
                    </span>
                  </div>

                  <div className="text-xs text-[#414939] space-y-1">
                    <div className="font-semibold text-[#131B2E]">Delivery Destination:</div>
                    <div className="truncate text-[#64748B]">{ord.deliveryAddress}</div>
                  </div>

                  <button
                    onClick={() => handleClaimOrder(ord.id)}
                    className="w-full py-2.5 rounded-2xl bg-[#306C00] hover:bg-[#163800] text-white font-extrabold text-xs shadow-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <Bike size={15} />
                    <span>Claim Dispatch & Start Route</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
