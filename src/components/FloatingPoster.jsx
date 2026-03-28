import React, { useEffect, useState } from 'react';
export default function FloatingPoster() {
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [direction, setDirection] = useState({ x: 1, y: 1 });
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => {
        let newX = prev.x + direction.x * 0.8;
        let newY = prev.y + direction.y * 0.8;
        let newDirX = direction.x;
        let newDirY = direction.y;

        if (newX >= window.innerWidth - 250 || newX <= 0) {
          newDirX = -direction.x;
        }
        if (newY >= window.innerHeight - 300 || newY <= 0) {
          newDirY = -direction.y;
        }

        setDirection({ x: newDirX, y: newDirY });
        return { x: newX, y: newY };
      });

      setRotation(prev => prev + 0.5);
    }, 50);

    return () => clearInterval(interval);
  }, [direction]);

  const posterImages = [
    'https://cdn.dummyjson.com/product-images/1/thumbnail.jpg',
    'https://cdn.dummyjson.com/product-images/2/thumbnail.jpg',
    'https://cdn.dummyjson.com/product-images/3/thumbnail.jpg',
    'https://cdn.dummyjson.com/product-images/4/thumbnail.jpg',
    'https://cdn.dummyjson.com/product-images/5/thumbnail.jpg',
  ];

  const randomImage = posterImages[Math.floor(Math.random() * posterImages.length)];

  return (
    <div 
      className="fixed pointer-events-none z-0"
      style={{ 
        left: `${position.x}px`, 
        top: `${position.y}px`,
        transform: `rotate(${rotation}deg)`,
        transition: 'all 0.1s linear',
        opacity: 0.2,
      }}
    >
      <div className="relative w-48 h-64 rounded-2xl overflow-hidden border-4 border-[#1e293b]/30 shadow-2xl">
        <img src={randomImage} alt="Product" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b]/70 via-transparent to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white font-bold text-xl">SALE</div>
      </div>
    </div>
  );
}