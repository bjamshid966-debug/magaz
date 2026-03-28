// src/components/FeaturesSection.jsx
import React from 'react';
import { 
  FiTruck, FiPercent, FiStar, FiShield, 
  FiClock, FiGift, FiAward, FiRefreshCw 
} from 'react-icons/fi';

export default function FeaturesSection() {
  const features = [
    { icon: FiTruck, title: 'Bepul yetkazib berish', desc: '500 000 so‘mdan ortiq', color: 'from-emerald-500 to-emerald-600' },
    { icon: FiPercent, title: 'Chegirmalar', desc: 'Kunlik maxsus takliflar', color: 'from-[#FFD700] to-[#FDB931]' },
    { icon: FiStar, title: 'Premium sifat', desc: 'Faqat original mahsulotlar', color: 'from-[#C0C0C0] to-[#E8E8E8]' },
    { icon: FiTruck, title: 'Tez yetkazib berish', desc: '1-3 kun ichida', color: 'from-emerald-500 to-emerald-600' },
    { icon: FiShield, title: '1 yil kafolat', desc: 'Barcha mahsulotlarga', color: 'from-[#FFD700] to-[#FDB931]' },
    { icon: FiStar, title: '500+ mahsulot', desc: 'Eng keng tanlov', color: 'from-[#C0C0C0] to-[#E8E8E8]' },
    { icon: FiAward, title: 'Top brendlar', desc: 'Mashhur nashriyotlar', color: 'from-emerald-500 to-emerald-600' },
    { icon: FiRefreshCw, title: '30 kun qaytarish', desc: 'To‘liq kafolat', color: 'from-[#FFD700] to-[#FDB931]' }
  ];

  return (
    <div className="py-12 bg-gradient-to-b from-[#0F172A] to-[#1E293B] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-[#C0C0C0] bg-clip-text text-transparent mb-2">
            Nega biz?
          </h2>
          <p className="text-white/60">
            Manga do‘konimizning afzalliklari
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-5 bg-white/5 backdrop-blur-sm rounded-2xl text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-white/10 hover:border-[#FFD700]/30"
            >
              <div className={`w-14 h-14 mx-auto mb-3 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white text-2xl shadow-lg group-hover:scale-110 transition shadow-glow-${feature.color.includes('emerald') ? 'green' : feature.color.includes('FFD700') ? 'gold' : 'silver'}`}>
                <feature.icon />
              </div>
              <h3 className="font-bold text-white text-sm mb-1">
                {feature.title}
              </h3>
              <p className="text-xs text-white/50">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}