'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import {
  Tag,
  Gift,
  Plus,
  Calendar,
  Percent,
  DollarSign,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { formatCurrency } from '@juice/shared';

// Dynamic lazy-loaded modal for voucher creation
const CreateCouponModal = dynamic(() => import('./CreateCouponModal'), {
  ssr: false
});

interface CouponItem {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minSpend: number;
  expiryDate: string;
  quota: number;
  claimedCount: number;
  isActive: boolean;
}

interface RewardLogItem {
  id: string;
  customerName: string;
  pointsDelta: number; // positive = earn, negative = redeem
  reason: string;
  createdAt: string;
}

export default function AdminPromotionsPage() {
  const [coupons, setCoupons] = useState<CouponItem[]>([]);
  const [rewardLogs, setRewardLogs] = useState<RewardLogItem[]>([]);

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [discountValue, setDiscountValue] = useState(15);
  const [minSpend, setMinSpend] = useState(100000);
  const [quota, setQuota] = useState(200);
  const [expiryDate, setExpiryDate] = useState('2026-11-30');

  const fetchPromotions = async () => {
    try {
      const res = await fetch('/api/promotions');
      const json = await res.json();
      if (json.success && json.data) {
        if (Array.isArray(json.data.coupons)) setCoupons(json.data.coupons);
        if (Array.isArray(json.data.rewardLogs)) setRewardLogs(json.data.rewardLogs);
      }
    } catch (e) {
      console.error('Failed to load promotions data:', e);
    }
  };

  useEffect(() => {
    fetchPromotions();
    const interval = setInterval(fetchPromotions, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;

    const payload = {
      code: newCode.toUpperCase().trim(),
      type: discountType,
      value: Number(discountValue),
      minSpend: Number(minSpend),
      expiryDate,
      quota: Number(quota)
    };

    try {
      await fetch('/api/promotions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      fetchPromotions();
    } catch (e) {
      console.error('Failed to create coupon:', e);
    }

    setIsCreateOpen(false);
    setNewCode('');
  };

  const toggleCouponStatus = async (id: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
    try {
      await fetch('/api/promotions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      fetchPromotions();
    } catch (e) {
      console.error('Failed to toggle coupon status:', e);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Create Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Kupon & Program Loyalitas Poin</h1>
          <p className="text-xs text-[#717A67] font-medium mt-0.5">
            Generator kode voucher diskon toko, kuota klaim, dan audit log riwayat poin reward pelanggan
          </p>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="h-11 px-5 rounded-xl bg-[#306C00] hover:bg-[#255400] text-white font-extrabold text-xs flex items-center gap-2 shadow-md transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Buat Kode Voucher Baru</span>
        </button>
      </div>

      {/* Coupons List */}
      <div className="bg-white rounded-2xl border border-[#E2E8DC] p-6 shadow-sm space-y-4">
        <h2 className="font-extrabold text-lg text-slate-900">Kupon & Kode Promo Aktif</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {coupons.map((c) => (
            <div
              key={c.id}
              className="p-5 rounded-2xl bg-[#F8FAF5] border border-[#E2E8DC] flex flex-col justify-between space-y-4 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-base font-black tracking-wider text-[#306C00] bg-white px-3 py-1 rounded-lg border border-[#E2E8DC]">
                  {c.code}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    c.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {c.isActive ? 'Aktif' : 'Nonaktif'}
                </span>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <span>Diskon:</span>
                  <span className="text-sm font-black text-[#306C00]">
                    {c.type === 'percentage' ? `${c.value}% OFF` : `${formatCurrency(c.value)} OFF`}
                  </span>
                </div>
                <div className="text-[11px] text-[#717A67]">
                  Min. Belanja: <span className="font-bold text-slate-800">{formatCurrency(c.minSpend)}</span>
                </div>
                <div className="text-[11px] text-[#717A67]">
                  Kedaluwarsa: <span className="font-bold text-slate-800">{c.expiryDate}</span>
                </div>
                <div className="text-[11px] text-[#717A67]">
                  Kuota Digunakan: <span className="font-bold text-slate-800">{c.claimedCount} / {c.quota}</span>
                </div>
              </div>

              <button
                onClick={() => toggleCouponStatus(c.id)}
                className="w-full py-2 rounded-xl text-xs font-bold border border-[#E2E8DC] bg-white hover:bg-[#F2F9ED] text-slate-800 transition-colors"
              >
                {c.isActive ? 'Nonaktifkan Kupon' : 'Aktifkan Kupon'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Reward Points Audit Log (reward_logs) */}
      <div className="bg-white rounded-2xl border border-[#E2E8DC] p-6 shadow-sm space-y-4">
        <div>
          <h2 className="font-extrabold text-lg text-slate-900">Audit Log Poin Reward Pelanggan (reward_logs)</h2>
          <p className="text-xs text-[#717A67]">Catatan perolehan (+1 poin / Rp 1.000) dan penukaran kupon member</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8DC] text-[11px] font-black uppercase tracking-wider text-[#717A67] bg-[#F8FAF5]">
                <th className="py-3 px-4">PELANGGAN</th>
                <th className="py-3 px-4">DELTA POIN</th>
                <th className="py-3 px-4">KETERANGAN AKTIVITAS</th>
                <th className="py-3 px-4 text-right">TIMESTAMP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8DC] text-xs">
              {rewardLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#F8FAF5]/60">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{log.customerName}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full font-black text-xs ${
                        log.pointsDelta > 0
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {log.pointsDelta > 0 ? `+${log.pointsDelta} pts` : `${log.pointsDelta} pts`}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">{log.reason}</td>
                  <td className="py-3.5 px-4 text-right font-mono text-[11px] text-[#717A67]">
                    {log.createdAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dynamic Lazy-Loaded Modal Buat Kupon */}
      <CreateCouponModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        newCode={newCode}
        setNewCode={setNewCode}
        discountType={discountType}
        setDiscountType={setDiscountType}
        discountValue={discountValue}
        setDiscountValue={setDiscountValue}
        minSpend={minSpend}
        setMinSpend={setMinSpend}
        quota={quota}
        setQuota={setQuota}
        expiryDate={expiryDate}
        setExpiryDate={setExpiryDate}
        onSubmit={handleCreateCoupon}
      />
    </div>
  );
}
