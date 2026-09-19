'use client';

import React from 'react';
import { Bike, AlertTriangle, RotateCcw } from 'lucide-react';
import { formatCurrency, OrderStatus } from '@juice/shared';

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

interface OrderAuditDrawerProps {
  order: OrderData | null;
  onClose: () => void;
  onEmergencyRefund: (orderId: string) => void;
  getStatusColor: (status: OrderStatus) => string;
}

export default function OrderAuditDrawer({
  order,
  onClose,
  onEmergencyRefund,
  getStatusColor
}: OrderAuditDrawerProps) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-[#E2E8DC] p-6 space-y-6 overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-[#E2E8DC]">
          <div>
            <span className="text-xl font-black text-slate-900">
              #{order.orderNumber?.replace('#', '') || order.id}
            </span>
            <span className="text-xs text-[#717A67] block">Audit Detail Transaksi & Log Dispatch</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-800"
          >
            ✕
          </button>
        </div>

        {/* Status Pill */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC]">
          <span className="text-xs font-bold text-slate-600">Current Order State:</span>
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-black border uppercase ${getStatusColor(
              order.status
            )}`}
          >
            {order.status?.replace('_', ' ')}
          </span>
        </div>

        {/* Financial Reference */}
        <div className="p-4 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] space-y-2 text-xs">
          <span className="text-[11px] font-black uppercase text-[#717A67] block">Payment Gateway Audit</span>
          <div className="flex justify-between">
            <span className="text-slate-600">Payment Reference ID:</span>
            <span className="font-mono font-bold text-slate-900">{order.paymentReference || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Method:</span>
            <span className="font-bold text-slate-900 uppercase">{order.paymentMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Payment Status:</span>
            <span className="font-bold text-emerald-700 uppercase">{order.paymentStatus || 'PAID'}</span>
          </div>
        </div>

        {/* Delivery & Destination */}
        <div className="space-y-2 text-xs">
          <span className="text-[11px] font-black uppercase text-[#717A67] block">Pengantaran & Kurir</span>
          <div className="p-3 rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-2 font-bold text-slate-800 mb-1">
              <Bike size={16} className="text-[#306C00]" />
              <span>{order.courierName || 'Belum ditugaskan'}</span>
            </div>
            <p className="text-slate-600 mt-1">{order.deliveryAddress}</p>
          </div>
        </div>

        {/* Items Breakdown */}
        <div className="space-y-2 text-xs">
          <span className="text-[11px] font-black uppercase text-[#717A67] block">Rincian Item Resep</span>
          <div className="space-y-1.5">
            {order.items?.map((item) => (
              <div
                key={item.id}
                className="p-2.5 rounded-lg bg-[#F8FAF5] border border-[#E2E8DC] flex justify-between items-center"
              >
                <div>
                  <span className="font-bold text-slate-900">
                    {item.quantity}x {item.product?.name || 'Cold-Pressed Botanical'}
                  </span>
                  <span className="text-[10px] text-[#717A67] block">{item.sizeName}</span>
                </div>
                <span className="font-bold text-slate-800">
                  {formatCurrency(Number(item.quantity || 1) * Number(item.unitPrice || 0))}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Override (Cancel & Refund) */}
        <div className="pt-4 border-t border-[#E2E8DC] space-y-3">
          <span className="text-xs font-black text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
            <AlertTriangle size={14} />
            <span>Emergency Override Operations</span>
          </span>
          <p className="text-[11px] text-slate-500">
            Gunakan tombol ini jika terjadi pembatalan sepihak pelanggan atau kendala stok dapur mendesak.
          </p>

          {order.status !== 'cancelled' ? (
            <button
              onClick={() => onEmergencyRefund(order.id)}
              className="w-full h-11 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <RotateCcw size={16} />
              <span>Batalkan Pesanan & Terbitkan Refund</span>
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-bold text-xs text-center">
              Pesanan telah dibatalkan dan dana di-refund.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
