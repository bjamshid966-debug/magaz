// src/components/HeroBanner.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [autoplay, setAutoplay] = useState(true);

  const banners = [
    {
      id: 1,
      title: 'YANGI KOLLEKSIYA 2025',
      subtitle: 'Eng so‘nggi mahsulotlar endi bizda',
      description: 'Sevimli brendlarning yangi to‘plamlari',
      bgColor: 'from-black/80 to-black/60',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop',
      discount: 'YANGI',
      buttonText: 'Ko‘rish',
      buttonColor: 'from-[#FFD700] to-[#FDB931]',
      textColor: 'text-white'
    },
    {
      id: 2,
      title: 'CHEGIRMALAR HAFTASI',
      subtitle: 'Eng mashhur mahsulotlar',
      description: '7 kun davomida maxsus takliflar',
      bgColor: 'from-black/80 to-black/60',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2070&auto=format&fit=crop',
      discount: '-30%',
      buttonText: 'Sotib olish',
      buttonColor: 'from-emerald-500 to-emerald-600',
      textColor: 'text-white'
    },
    {
      id: 3,
      title: 'BEPUL YETKAZIB BERISH',
      subtitle: 'Barcha buyurtmalar uchun',
      description: '500 000 so‘mdan ortiq xaridlarga',
      bgColor: 'from-black/80 to-black/60',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop',
      discount: 'FREE',
      buttonText: 'Buyurtma berish',
      buttonColor: 'from-[#FFD700] to-[#FDB931]',
      textColor: 'text-white'
    },
    {
      id: 4,
      title: 'MAISHIY TEXNIKA',
      subtitle: 'Eng sifatli uy jihozlari',
      description: 'Chegirmalar 40% gacha',
      bgColor: 'from-black/80 to-black/60',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop',
      discount: '-40%',
      buttonText: 'Batafsil',
      buttonColor: 'from-emerald-500 to-emerald-600',
      textColor: 'text-white'
    },
    {
      id: 5,
      title: 'PREMIUM SIFAT',
      subtitle: 'Faqat original mahsulotlar',
      description: 'Eng yuqori sifat kafolati',
      bgColor: 'from-black/80 to-black/60',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop',
      discount: 'PREMIUM',
      buttonText: 'Batafsil',
      buttonColor: 'from-[#FFD700] to-[#FDB931]',
      textColor: 'text-white'
    },
    {
      id: 6,
      title: 'TEZ YETKAZIB BERISH',
      subtitle: '1-3 kun ichida yetkazib berish',
      description: 'Butun O‘zbekiston bo‘ylab',
      bgColor: 'from-black/80 to-black/60',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2069&auto=format&fit=crop',
      discount: 'EXPRESS',
      buttonText: 'Buyurtma berish',
      buttonColor: 'from-emerald-500 to-emerald-600',
      textColor: 'text-white'
    }
  ];

  // Har 3 sekundda avtomatik aylanish
  useEffect(() => {
    if (!autoplay) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    
    return () => clearInterval(interval);
  }, [currentSlide, autoplay]);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % banners.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, banners.length]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, banners.length]);

  const goToSlide = useCallback((index) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, currentSlide]);

  // Hoverda autoplayni to'xtatish
  const handleMouseEnter = useCallback(() => {
    setAutoplay(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setAutoplay(true);
  }, []);

  return (
    <div 
      className="relative overflow-hidden h-[500px] md:h-[550px] lg:h-[600px]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Barcha bannerlar */}
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${
            index === currentSlide
              ? 'opacity-100 translate-x-0 z-10'
              : 'opacity-0 translate-x-full z-0'
          }`}
        >
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${banner.bgColor}`}></div>
          
          {/* Background image */}
          <img
            src={banner.image}
            alt={banner.title}
            className="w-full h-full object-cover"
          />
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="max-w-2xl px-4">
              <div className="inline-block px-4 py-1 bg-gradient-to-r from-[#FFD700]/20 to-[#C0C0C0]/20 backdrop-blur-md rounded-full text-[#FFD700] text-sm mb-4 border border-white/20 animate-pulse">
                {banner.discount}
              </div>
              <h2 className={`text-4xl md:text-6xl font-black ${banner.textColor} mb-4 animate-fade-in-up tracking-tight drop-shadow-2xl`}>
                {banner.title}
              </h2>
              <p className={`text-xl md:text-2xl ${banner.textColor}/90 mb-2 animate-fade-in-up animation-delay-200 font-medium`}>
                {banner.subtitle}
              </p>
              <p className={`${banner.textColor}/70 mb-6 animate-fade-in-up animation-delay-400`}>
                {banner.description}
              </p>
              <button className={`px-8 py-3 bg-gradient-to-r ${banner.buttonColor} text-white rounded-full font-semibold hover:scale-105 transition transform shadow-glow-${banner.buttonColor.includes('FFD700') ? 'gold' : 'green'} animate-fade-in-up animation-delay-600`}>
                {banner.buttonText} →
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Controls - Chap */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition z-20 border border-white/20 hover:scale-110"
        aria-label="Previous slide"
      >
        <FiChevronLeft className="text-white text-xl md:text-2xl" />
      </button>
      
      {/* Slider Controls - O'ng */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition z-20 border border-white/20 hover:scale-110"
        aria-label="Next slide"
      >
        <FiChevronRight className="text-white text-xl md:text-2xl" />
      </button>

      {/* Slider Dots - 6 ta nuqta */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-6 h-2 bg-[#FFD700] shadow-glow-gold'
                : 'w-2 h-2 bg-white/50 hover:bg-white/80 hover:scale-125'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-6 right-6 z-20 bg-black/50 backdrop-blur-md rounded-full px-3 py-1 text-xs text-white/80">
        {currentSlide + 1} / {banners.length}
      </div>

      {/* Progress Bar - Qaysi sliderda ekanligini ko'rsatadi */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
        <div 
          className="h-full bg-gradient-to-r from-[#FFD700] to-emerald-500 transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / banners.length) * 100}%` }}
        />
      </div>
    </div>
  );
}