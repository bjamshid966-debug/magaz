import React, { useState } from 'react';
import {
  FiTruck, FiPercent, FiStar, FiShield,
  FiClock, FiGift, FiAward, FiRefreshCw,
  FiX, FiCheck, FiChevronRight, FiArrowRight
} from 'react-icons/fi';

const features = [
  {
    icon: FiTruck,
    title: "Bepul yetkazib berish",
    desc: "500 000 so'mdan ortiq",
    color: "from-emerald-500 to-emerald-600",
    glow: "rgba(16,185,129,0.4)",
    details: [
      "Toshkent shahar ichida 1 kun",
      "Boshqa viloyatlar 2-3 kun",
      "500 000 so'mdan ortiq buyurtmalarga bepul",
      "Kuzatuv tizimi orqali kuzatish imkoniyati",
      "Kurer eshigingizgacha yetkazadi"
    ]
  },
  {
    icon: FiPercent,
    title: "Chegirmalar",
    desc: "Kunlik maxsus takliflar",
    color: "from-[#FFD700] to-[#FDB931]",
    glow: "rgba(255,215,0,0.4)",
    details: [
      "Har kuni yangi chegirmalar",
      "50% gacha maxsus takliflar",
      "Chegirma kodi bilan qo'shimcha 10%",
      "Doimiy mijozlar uchun loyallik bonuslari",
      "Haftalik Flash Sale aksiyalari"
    ]
  },
  {
    icon: FiStar,
    title: "Premium sifat",
    desc: "Faqat original mahsulotlar",
    color: "from-[#C0C0C0] to-[#E8E8E8]",
    glow: "rgba(192,192,192,0.4)",
    details: [
      "Barcha mahsulotlar sertifikatlangan",
      "Rasmiy distribyutorlardan keltirilgan",
      "Sifat nazorati 3 bosqichda",
      "Brend kafolati mavjud",
      "Originallik belgisi bilan ta'minlangan"
    ]
  },
  {
    icon: FiTruck,
    title: "Tez yetkazib berish",
    desc: "1-3 kun ichida",
    color: "from-emerald-500 to-emerald-600",
    glow: "rgba(16,185,129,0.4)",
    details: [
      "Toshkentga 8 soat ichida",
      "Express yetkazish xizmati mavjud",
      "Haftaning 7 kunida ishlaydi",
      "Kechki soatlarda ham qabul",
      "Real vaqt kuzatuv tizimi"
    ]
  },
  {
    icon: FiShield,
    title: "1 yil kafolat",
    desc: "Barcha mahsulotlarga",
    color: "from-[#FFD700] to-[#FDB931]",
    glow: "rgba(255,215,0,0.4)",
    details: [
      "Barcha mahsulotlarga 12 oy kafolat",
      "Zavod nuqsoni aniqlansa bepul almashtirish",
      "Kafolat xizmati bo'yicha bepul maslahat",
      "Hujjatsiz ham xizmat ko'rsatiladi",
      "Kafolat muddatini uzaytirish imkoniyati"
    ]
  },
  {
    icon: FiStar,
    title: "500+ mahsulot",
    desc: "Eng keng tanlov",
    color: "from-[#C0C0C0] to-[#E8E8E8]",
    glow: "rgba(192,192,192,0.4)",
    details: [
      "500 dan ortiq mahsulot katalogi",
      "Har hafta yangi mahsulotlar qo'shiladi",
      "Barcha kategoriyalar mavjud",
      "Narx solishtirish imkoniyati",
      "Wish list saqlash funksiyasi"
    ]
  },
  {
    icon: FiAward,
    title: "Top brendlar",
    desc: "Mashhur nashriyotlar",
    color: "from-emerald-500 to-emerald-600",
    glow: "rgba(16,185,129,0.4)",
    details: [
      "Dunyoning yetakchi brendlari",
      "Rasmiy hamkorlik bitimi mavjud",
      "Ekskluziv mahsulotlar faqat bizda",
      "50+ premium brend bilan ishlaydi",
      "Yangi brendlar doimiy qo'shilmoqda"
    ]
  },
  {
    icon: FiRefreshCw,
    title: "30 kun qaytarish",
    desc: "To'liq kafolat",
    color: "from-[#FFD700] to-[#FDB931]",
    glow: "rgba(255,215,0,0.4)",
    details: [
      "Sotib olgan kundan 30 kun ichida",
      "Hech qanday savol berilmaydi",
      "To'liq pul qaytariladi",
      "Qaytarish jarayoni 3 kun ichida",
      "Kurer orqali olib ketish xizmati"
    ]
  }
];

export default function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState(null);

  return (
    <div className="py-16 bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0F172A] border-y border-white/10 relative overflow-hidden">
      {/* Ambient background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFD700]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFD700]/10 border border-[#FFD700]/20 rounded-full mb-4">
            <FiAward className="text-[#FFD700] text-sm" />
            <span className="text-sm font-semibold text-[#FFD700]">Nega biz?</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-[#FFD700] via-emerald-400 to-[#FFD700] bg-clip-text text-transparent mb-3">
            Bizning afzalliklarimiz
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm">
            Har bir kartochkani bosib, batafsil ma'lumot oling
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={() => setActiveFeature(index)}
              className="group relative p-5 bg-white/5 backdrop-blur-sm rounded-2xl text-center hover:shadow-2xl transition-all duration-400 transform hover:-translate-y-2 border border-white/10 hover:border-white/30 cursor-pointer overflow-hidden"
              style={{ '--glow': feature.glow }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" style={{ background: `radial-gradient(circle at center, ${feature.glow} 0%, transparent 70%)` }} />

              <div className={`relative w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white text-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon />
              </div>

              <h3 className="font-bold text-white text-sm mb-1 group-hover:text-[#FFD700] transition-colors leading-tight">
                {feature.title}
              </h3>
              <p className="text-xs text-white/40 group-hover:text-white/60 transition-colors">
                {feature.desc}
              </p>

              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0">
                <FiChevronRight className="text-[#FFD700] text-sm" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeFeature !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setActiveFeature(null)}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
          <div
            className="relative bg-[#1E293B] border border-white/20 rounded-3xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => setActiveFeature(null)} className="absolute top-4 right-4 w-9 h-9 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition">
              <FiX />
            </button>

            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${features[activeFeature].color} flex items-center justify-center text-white text-2xl shadow-xl mb-5`}>
              {React.createElement(features[activeFeature].icon)}
            </div>

            <h3 className="text-2xl font-black text-white mb-1">{features[activeFeature].title}</h3>
            <p className="text-white/50 text-sm mb-6">{features[activeFeature].desc}</p>

            <ul className="space-y-3">
              {features[activeFeature].details.map((detail, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className={`shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${features[activeFeature].color} flex items-center justify-center mt-0.5`}>
                    <FiCheck className="text-white text-xs" />
                  </div>
                  <span className="text-white/80 text-sm">{detail}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => setActiveFeature(null)}
              className={`mt-6 w-full py-3 bg-gradient-to-r ${features[activeFeature].color} text-gray-900 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:scale-[1.02] transition`}
            >
              Tushunarli <FiArrowRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
