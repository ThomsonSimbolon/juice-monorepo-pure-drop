'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Camera, CheckCircle2, UploadCloud, RotateCcw, MapPin, Clock, X } from 'lucide-react';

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
  const [mounted, setMounted] = useState(false);
  const [customPhoto, setCustomPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock background body scroll when modal is active
  useEffect(() => {
    if (order) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [order]);

  if (!mounted || !order) return null;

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

  const modalContent = (
    <div
      className="fixed inset-0 w-screen h-screen min-h-dvh z-[9999] bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto transition-all duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl border border-slate-100 my-auto transform transition-all duration-200">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#E1F2D7] text-[#306C00] flex items-center justify-center shrink-0 shadow-sm">
              <Camera size={20} />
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
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            title="Tutup Modal"
          >
            <X size={18} />
          </button>
        </div>

        {proofSubmitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#E1F2D7] text-[#306C00] flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <CheckCircle2 size={36} />
            </div>
            <h4 className="text-lg font-black text-[#131B2E]">Pengantaran Sukses!</h4>
            <p className="text-xs text-[#64748B] max-w-xs mx-auto">
              Status pesanan telah diperbarui menjadi <span className="font-bold text-[#306C00]">Delivered</span> dan poin reward otomatis dikreditkan ke akun pelanggan.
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
              <div className="absolute top-2 left-2 bg-black/75 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 border border-white/10 shadow-sm">
                <MapPin size={11} className="text-[#5EAA2B]" />
                <span>Beverly Hills Hub • GPS Verified</span>
              </div>

              <div className="absolute bottom-2 right-2 bg-black/75 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 border border-white/10 shadow-sm">
                <Clock size={11} className="text-[#E1F2D7]" />
                <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} Live Stamp</span>
              </div>

              {customPhoto && (
                <button
                  onClick={() => setCustomPhoto(null)}
                  title="Reset ke foto bawaan"
                  className="absolute bottom-2 left-2 bg-black/75 text-white hover:bg-black/90 px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all border border-white/10"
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
                className="flex-1 min-h-[40px] py-2 px-3 rounded-xl bg-[#F8FAF5] hover:bg-[#E1F2D7] text-[#306C00] border border-[#EAEDFF] hover:border-[#5EAA2B]/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-sm"
              >
                <UploadCloud size={15} />
                <span>{customPhoto ? 'Ganti Foto Bukti' : 'Ambil / Unggah Foto Kamera'}</span>
              </button>
            </div>

            <div className="text-[11px] text-[#64748B] bg-[#F8FAF5] p-3 rounded-xl border border-[#EAEDFF] leading-relaxed">
              💡 <span className="font-semibold text-slate-800">Tips Kurir:</span> Pastikan botol jus terlihat jelas di hook pintu pelanggan dengan pencahayaan yang cukup sebelum konfirmasi.
            </div>

            {/* Confirm Button */}
            <button
              onClick={() => onConfirm(order.id)}
              className="w-full min-h-[46px] py-3 rounded-2xl bg-[#5EAA2B] hover:bg-[#4B8C20] text-white font-black text-xs shadow-botanical-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <CheckCircle2 size={16} />
              <span>Konfirmasi Pengantaran & Kredit Reward Points</span>
            </button>
          </>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
