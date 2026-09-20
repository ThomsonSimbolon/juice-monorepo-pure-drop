'use client';

import React from 'react';

interface CreateCouponModalProps {
  isOpen: boolean;
  onClose: () => void;
  newCode: string;
  setNewCode: (code: string) => void;
  discountType: 'percentage' | 'fixed';
  setDiscountType: (type: 'percentage' | 'fixed') => void;
  discountValue: number;
  setDiscountValue: (val: number) => void;
  minSpend: number;
  setMinSpend: (val: number) => void;
  quota: number;
  setQuota: (val: number) => void;
  expiryDate: string;
  setExpiryDate: (date: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function CreateCouponModal({
  isOpen,
  onClose,
  newCode,
  setNewCode,
  discountType,
  setDiscountType,
  discountValue,
  setDiscountValue,
  minSpend,
  setMinSpend,
  quota,
  setQuota,
  expiryDate,
  setExpiryDate,
  onSubmit
}: CreateCouponModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-[#E2E8DC] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8DC]">
          <h3 className="text-lg font-black text-slate-900">Buat Kode Promo Baru</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Kode Voucher:</label>
            <input
              type="text"
              required
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="Contoh: HEALTHY20"
              className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-black uppercase text-slate-900 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Jenis Potongan:</label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value as 'percentage' | 'fixed')}
                className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-semibold text-slate-900 focus:outline-none"
              >
                <option value="percentage">Persentase (%)</option>
                <option value="fixed">Nominal Tetap (Rp)</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Nilai Diskon:</label>
              <input
                type="number"
                value={discountValue}
                onChange={(e) => setDiscountValue(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-black text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Min. Belanja (Rp):</label>
              <input
                type="number"
                value={minSpend}
                onChange={(e) => setMinSpend(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-bold text-slate-900 focus:outline-none"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Batas Kuota:</label>
              <input
                type="number"
                value={quota}
                onChange={(e) => setQuota(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-bold text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Tanggal Kedaluwarsa:</label>
            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-bold text-slate-900 focus:outline-none"
            />
          </div>

          <div className="pt-3 border-t border-[#E2E8DC] flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#306C00] text-white font-extrabold cursor-pointer"
            >
              Terbitkan Voucher
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
