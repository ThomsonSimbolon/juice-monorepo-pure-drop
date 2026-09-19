'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';

interface NewProductForm {
  name: string;
  category: string;
  calories: string;
  price12: number;
  price16: number;
  price20: number;
  ingredients: string;
}

interface CreateProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  form: NewProductForm;
  setForm: (form: NewProductForm) => void;
  formError: string | null;
  onSubmit: (e: React.FormEvent) => void;
}

export default function CreateProductModal({
  isOpen,
  onClose,
  form,
  setForm,
  formError,
  onSubmit
}: CreateProductModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
      <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-[#E2E8DC] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8DC]">
          <h3 className="text-lg font-black text-slate-900">Buat Resep / Menu Baru</h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-800"
          >
            ✕
          </button>
        </div>

        {formError && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
            <AlertCircle size={16} />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Nama Produk Jus:</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Mango Collagen Burst"
              className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-semibold text-slate-900 focus:outline-none focus:border-[#306C00]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Kategori:</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-semibold text-slate-900 focus:outline-none"
              >
                <option value="juices">Juices</option>
                <option value="smoothies">Smoothies</option>
                <option value="shots">Immunity Shots</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Estimasi Kalori:</label>
              <input
                type="text"
                value={form.calories}
                onChange={(e) => setForm({ ...form, calories: e.target.value })}
                className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-semibold text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Daftar Bahan Alami (Pisahkan Koma):</label>
            <input
              type="text"
              value={form.ingredients}
              onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
              placeholder="Mangga, Chia Seeds, Lemon, Air Kelapa"
              className="w-full h-10 px-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8DC] font-semibold text-slate-900 focus:outline-none"
            />
          </div>

          {/* Price per bottle size */}
          <div className="p-3 bg-[#F8FAF5] rounded-xl border border-[#E2E8DC]">
            <label className="font-black text-slate-800 block mb-2">Penetapan Harga Per Ukuran ($):</label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <span className="text-[10px] font-bold text-[#717A67] block">12 oz:</span>
                <input
                  type="number"
                  step="0.25"
                  value={form.price12}
                  onChange={(e) => setForm({ ...form, price12: Number(e.target.value) })}
                  className="w-full h-8 px-2 rounded-lg bg-white border border-[#E2E8DC] font-black"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#717A67] block">16 oz (Default):</span>
                <input
                  type="number"
                  step="0.25"
                  value={form.price16}
                  onChange={(e) => setForm({ ...form, price16: Number(e.target.value) })}
                  className="w-full h-8 px-2 rounded-lg bg-white border border-[#E2E8DC] font-black"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#717A67] block">20 oz:</span>
                <input
                  type="number"
                  step="0.25"
                  value={form.price20}
                  onChange={(e) => setForm({ ...form, price20: Number(e.target.value) })}
                  className="w-full h-8 px-2 rounded-lg bg-white border border-[#E2E8DC] font-black"
                />
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E2E8DC] flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#306C00] hover:bg-[#255400] text-white font-extrabold cursor-pointer"
            >
              Simpan Produk
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
