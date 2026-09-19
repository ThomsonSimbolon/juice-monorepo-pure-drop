'use client';

import React, { useState, useRef } from 'react';
import { Camera, CheckCircle2, UploadCloud, RotateCcw, MapPin, Clock } from 'lucide-react';

interface DeliveryProofModalProps {
  order: { id: string; orderNumber: string } | null;
  onClose: () => void;
  proofSubmitted: boolean;
  onConfirm: (orderId: string) => void;
}

export default function DeliveryProofModal({
  order,
  onClose,
  proofSubmitted,
  onConfirm
}: DeliveryProofModalProps) {
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!order) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const defaultPhoto =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAY04jN3vEH52j6ZEu8ymbpNxaVrmiLpW0HMGVNniYaH9LJ9qtqvR7SSi_dV0tTtleATxyoGrIc7NEzXfRtNdP3qhd0mMe0ckOX7z7E7N6Zrz3f87bv10r94v_5XwV2AElsMWoCkZhcDamJFpjDnKGX_e86yg0e7zrvOjjlmTmuTV_2SiEQFoJ3SjTAAp5F9EHySIQn1Xs-yJgmQdVIwqG_EqX19CgVbt-Li79ktm2_jp2OYEATTJXq';

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
      <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-botanical-lg">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#E1F2D7] text-[#306C00] flex items-center justify-center">
              <Camera size={18} />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#131B2E]">
                Proof of Delivery (POD)
              </h3>
              <p className="text-[11px] text-[#64748B] font-medium">
                Order <span className="font-bold text-[#131B2E]">{order.orderNumber}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-xs font-bold text-[#64748B] hover:text-[#131B2E] p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>

        {proofSubmitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#E1F2D7] text-[#306C00] flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <CheckCircle2 size={36} />
            </div>
            <h4 className="text-lg font-black text-[#131B2E]">Pengantaran Sukses!</h4>
            <p className="text-xs text-[#64748B] max-w-xs mx-auto">
              Status pesanan telah diperbarui menjadi <span className="font-bold text-[#306C00]">Delivered</span> dan poin reward otomatis ditambahkan ke akun pelanggan.
            </p>
          </div>
        ) : (
          <>
            {/* Image Preview Container */}
            <div className="relative rounded-2xl overflow-hidden border border-[#EAEDFF] bg-slate-900 aspect-video flex items-center justify-center group shadow-inner">
              <img
                src={customPhoto || defaultPhoto}
                alt="Delivery proof preview"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />

              {/* Watermark Stamps */}
              <div className="absolute top-2 left-2 bg-black/75 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 border border-white/10">
                <MapPin size={11} className="text-[#5EAA2B]" />
                <span>Beverly Hills Hub • GPS Verified</span>
              </div>

              <div className="absolute bottom-2 right-2 bg-black/75 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 border border-white/10">
                <Clock size={11} className="text-[#E1F2D7]" />
                <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} Live Stamp</span>
              </div>

              {customPhoto && (
                <button
                  onClick={() => setCustomPhoto(null)}
                  title="Reset to default photo"
                  className="absolute bottom-2 left-2 bg-black/75 text-white hover:bg-black/90 px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all"
                >
                  <RotateCcw size={11} />
                  <span>Reset Foto</span>
                </button>
              )}
            </div>

            {/* Camera / Upload Action */}
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 py-2 px-3 rounded-xl bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border border-[#EAEDFF] hover:border-[#5EAA2B]/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95"
              >
                <UploadCloud size={14} />
                <span>{customPhoto ? 'Ganti Foto Bukti' : 'Ambil / Unggah Foto'}</span>
              </button>
            </div>

            <div className="text-[11px] text-[#64748B] bg-[#F8FAF5] p-3 rounded-xl border border-[#EAEDFF] leading-relaxed">
              💡 <span className="font-semibold text-slate-800">Tips Kurir:</span> Pastikan botol jus terlihat jelas di depan pintu/hook pelanggan dengan pencahayaan yang cukup sebelum konfirmasi.
            </div>

            {/* Confirm Button */}
            <button
              onClick={() => onConfirm(order.id)}
              className="w-full py-3.5 rounded-2xl bg-[#5EAA2B] hover:bg-[#4B8C20] text-white font-extrabold text-xs shadow-botanical-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <CheckCircle2 size={16} />
              <span>Konfirmasi Pengantaran & Kredit Reward Points</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
