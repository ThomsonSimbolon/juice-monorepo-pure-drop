'use client';

import React, { useState, useEffect } from 'react';
import { Bike, MapPin, Store, Navigation, Gauge, ShieldCheck, Clock } from 'lucide-react';

interface LiveCourierMapProps {
  orderStatus: string;
  orderNumber?: string;
  onViewProof?: () => void;
}

export function LiveCourierMap({
  orderStatus,
  orderNumber = 'JS-8821',
  onViewProof
}: LiveCourierMapProps) {
  // Courier simulated/live GPS progress (0 to 100%)
  const [progress, setProgress] = useState<number>(orderStatus === 'delivered' ? 100 : 45);
  const [speed, setSpeed] = useState<number>(21);
  const [etaMins, setEtaMins] = useState<number>(orderStatus === 'delivered' ? 0 : 12);
  const [distanceMiles, setDistanceMiles] = useState<number>(orderStatus === 'delivered' ? 0 : 0.8);

  // Auto-progress animation when in transit
  useEffect(() => {
    if (orderStatus === 'delivered') {
      setProgress(100);
      setEtaMins(0);
      setDistanceMiles(0);
      setSpeed(0);
      return;
    }

    if (orderStatus !== 'out_for_delivery' && orderStatus !== 'ready_for_dispatch') {
      setProgress(15);
      setDistanceMiles(1.8);
      setEtaMins(22);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 95;
        const next = prev + 1.5;
        const remaining = Math.max(0.1, Math.round((1 - next / 100) * 1.8 * 10) / 10);
        setDistanceMiles(remaining);
        setEtaMins(Math.max(1, Math.ceil(remaining * 12)));
        setSpeed(Math.floor(18 + Math.random() * 6));
        return next;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [orderStatus]);

  // Interpolate bike coordinates along a stylized street path
  // SVG viewBox: 0 0 600 240
  // Path start: (60, 180) -> turn 1 (180, 180) -> turn 2 (180, 70) -> turn 3 (400, 70) -> turn 4 (400, 140) -> end (540, 140)
  const calculateBikePos = (pct: number) => {
    const t = Math.min(100, Math.max(0, pct)) / 100;
    // Simple piecewise linear interpolation
    if (t < 0.2) {
      const sub = t / 0.2;
      return { x: 60 + sub * 120, y: 180 };
    } else if (t < 0.45) {
      const sub = (t - 0.2) / 0.25;
      return { x: 180, y: 180 - sub * 110 };
    } else if (t < 0.75) {
      const sub = (t - 0.45) / 0.3;
      return { x: 180 + sub * 220, y: 70 };
    } else if (t < 0.9) {
      const sub = (t - 0.75) / 0.15;
      return { x: 400, y: 70 + sub * 70 };
    } else {
      const sub = (t - 0.9) / 0.1;
      return { x: 400 + sub * 140, y: 140 };
    }
  };

  const bikePos = calculateBikePos(progress);

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-[#EAEDFF] shadow-botanical-sm space-y-4 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#5EAA2B] animate-ping" />
          <h4 className="text-sm font-extrabold text-[#131B2E]">Live Eco-Cargo GPS Telemetry</h4>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-[#64748B] flex items-center gap-1 font-semibold">
            <Gauge size={13} className="text-[#5EAA2B]" />
            <span>{speed} km/h</span>
          </span>
          <span className="text-[#306C00] bg-[#E1F2D7] font-bold px-2.5 py-0.5 rounded-full">
            {distanceMiles > 0 ? `${distanceMiles} mi away` : 'Arrived at door'}
          </span>
        </div>
      </div>

      {/* Stylized Street Route SVG Map */}
      <div className="relative h-64 sm:h-72 w-full rounded-2xl bg-[#F8FAF5] border border-[#E2E8DC] overflow-hidden">
        <svg
          viewBox="0 0 600 240"
          className="w-full h-full object-cover select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background Street Grid */}
          <line x1="0" y1="70" x2="600" y2="70" stroke="#E2E8DC" strokeWidth="18" />
          <line x1="0" y1="140" x2="600" y2="140" stroke="#E2E8DC" strokeWidth="16" />
          <line x1="0" y1="180" x2="600" y2="180" stroke="#E2E8DC" strokeWidth="20" />
          <line x1="180" y1="0" x2="180" y2="240" stroke="#E2E8DC" strokeWidth="20" />
          <line x1="400" y1="0" x2="400" y2="240" stroke="#E2E8DC" strokeWidth="18" />

          {/* Street Names */}
          <text x="30" y="64" fill="#94A3B8" fontSize="9" fontWeight="bold">WILSHIRE BLVD</text>
          <text x="210" y="64" fill="#94A3B8" fontSize="9" fontWeight="bold">SANTA MONICA BLVD</text>
          <text x="70" y="205" fill="#94A3B8" fontSize="9" fontWeight="bold">RODEO DRIVE</text>
          <text x="186" y="230" fill="#94A3B8" fontSize="8" fontWeight="bold" transform="rotate(90, 186, 230)">CANON DR</text>
          <text x="406" y="230" fill="#94A3B8" fontSize="8" fontWeight="bold" transform="rotate(90, 406, 230)">BEVERLY DR</text>

          {/* Planned Delivery Path Highlight */}
          <path
            d="M 60 180 L 180 180 L 180 70 L 400 70 L 400 140 L 540 140"
            fill="none"
            stroke="#D7E8CD"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Traveled Path (Green) */}
          <path
            d="M 60 180 L 180 180 L 180 70 L 400 70 L 400 140 L 540 140"
            fill="none"
            stroke="#5EAA2B"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="600"
            strokeDashoffset={600 - (progress / 100) * 600}
            className="transition-all duration-1000 ease-linear"
          />

          {/* Store Origin Point (Store #01) */}
          <g transform="translate(60, 180)">
            <circle r="12" fill="#306C00" />
            <circle r="16" fill="#306C00" opacity="0.25" />
          </g>

          {/* Customer Destination Point */}
          <g transform="translate(540, 140)">
            <circle r="12" fill="#E11D48" />
            <circle r="18" fill="#E11D48" opacity="0.2" />
          </g>

          {/* Live Courier Cargo Bike Marker */}
          <g
            transform={`translate(${bikePos.x}, ${bikePos.y})`}
            className="transition-all duration-1000 ease-linear"
          >
            <circle r="16" fill="#5EAA2B" />
            <circle r="22" fill="#5EAA2B" opacity="0.3" className="animate-ping" />
          </g>
        </svg>

        {/* Floating Store Badge */}
        <div className="absolute left-6 bottom-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-xl border border-[#EAEDFF] shadow-sm flex items-center gap-1.5 text-[10px] font-extrabold text-[#306C00]">
          <Store size={12} />
          <span>PureDrop Store #01</span>
        </div>

        {/* Floating Customer Badge */}
        <div className="absolute right-6 top-6 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-xl border border-[#EAEDFF] shadow-sm flex items-center gap-1.5 text-[10px] font-extrabold text-rose-600">
          <MapPin size={12} />
          <span>742 Evergreen Terr.</span>
        </div>

        {/* Floating Live Courier Avatar Pill */}
        <div
          className="absolute pointer-events-none transition-all duration-1000 ease-linear transform -translate-x-1/2 -translate-y-12"
          style={{
            left: `${(bikePos.x / 600) * 100}%`,
            top: `${(bikePos.y / 240) * 100}%`
          }}
        >
          <div className="bg-[#131B2E] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold flex items-center gap-1 shadow-lg shadow-black/20">
            <Bike size={12} className="text-[#5EAA2B]" />
            <span>Alex R. ({speed} km/h)</span>
          </div>
        </div>
      </div>

      {/* ETA & Proof Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2 text-xs text-[#64748B]">
          <Clock size={14} className="text-[#5EAA2B]" />
          <span>
            {orderStatus === 'delivered' ? (
              <strong className="text-emerald-700">Paket telah tiba di depan pintu</strong>
            ) : (
              <>
                Estimasi tiba dalam <strong className="text-[#131B2E]">{etaMins} Menit</strong> via E-Cargo Bike #04
              </>
            )}
          </span>
        </div>

        {orderStatus === 'delivered' && onViewProof && (
          <button
            onClick={onViewProof}
            className="w-full sm:w-auto px-4 py-2 rounded-xl bg-[#306C00] hover:bg-[#163800] text-white font-bold text-xs shadow-sm transition-all active:scale-95"
          >
            Lihat Foto Bukti Serah Terima
          </button>
        )}
      </div>
    </div>
  );
}
