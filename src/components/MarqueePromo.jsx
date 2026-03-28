// src/components/MarqueePromo.jsx
import React, { useState, useEffect } from 'react';
import { FiGift, FiTruck, FiPercent, FiStar, FiShield, FiClock, FiZap } from 'react-icons/fi';

export default function MarqueePromo() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const promos = [
    { icon: FiGift, text: 'Yangi mahsulotlar 50% chegirma!', color: 'from-[#FFD700] to-[#FDB931]' },
    { icon: FiTruck, text: 'Bepul yetkazib berish 500 000 so‘mdan ortiq!', color: 'from-emerald-500 to-emerald-600' },
    { icon: FiPercent, text: 'Chegirmalar haftasi - 7 kun davomida maxsus takliflar!', color: 'from-[#FFD700] to-[#FDB931]' },
    { icon: FiStar, text: 'Premium sifat - faqat original mahsulotlar!', color: 'from-emerald-500 to-emerald-600' },
    { icon: FiShield, text: '1 yil kafolat - barcha mahsulotlarga!', color: 'from-[#FFD700] to-[#FDB931]' },
    { icon: FiClock, text: '30 kun ichida bepul qaytarish imkoniyati!', color: 'from-emerald-500 to-emerald-600' },
    { icon: FiZap, text: 'Tez yetkazib berish - 1-3 kun ichida!', color: 'from-[#FFD700] to-[#FDB931]' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % promos.length);
        setIsAnimating(false);
      }, 500);
    }, 3000);
    return () => clearInterval(interval);
  }, [promos.length]);

  const currentPromo = promos[currentIndex];

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-black/80 to-[#1E293B] py-4 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className={`flex items-center justify-center gap-4 transition-all duration-500 transform ${isAnimating ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}`}>
          <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${currentPromo.color} flex items-center justify-center text-white text-xl shadow-glow-gold`}>
            <currentPromo.icon />
          </div>
          <div className="text-center">
            <p className="text-white font-medium text-lg md:text-xl">
              {currentPromo.text}
            </p>
            <p className="text-white/50 text-xs md:text-sm mt-1">
              Faqat cheklangan vaqt uchun!
            </p>
          </div>
          <button className="px-4 py-2 bg-gradient-to-r from-[#FFD700] to-[#FDB931] text-gray-900 rounded-full text-sm font-semibold hover:scale-105 transition shadow-glow-gold">
            Batafsil
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/20">
        <div className="h-full bg-gradient-to-r from-[#FFD700] to-emerald-500 animate-progress-bar"></div>
      </div>
    </div>
  );
}