// src/components/ProductCard.jsx
import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { FaRegHeart, FaHeart, FaStar } from 'react-icons/fa';
import { FiEye, FiClock, FiShoppingCart, FiBookOpen, FiZap, FiGift } from 'react-icons/fi';

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();
  const { addToCart, user, toggleLike, likedProducts, showNotification } = useContext(MyContext);

  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    setIsLiked(likedProducts ? likedProducts.some(item => item.id === product.id) : false);
  }, [likedProducts, product.id]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      showNotification('Savatga qo‘shish uchun tizimga kiring!', 'error');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    setIsAnimating(true);
    addToCart(product);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      showNotification('Sevimlilarga qo‘shish uchun tizimga kiring!', 'error');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    toggleLike(product);
  };

  const handleCardClick = () => {
    navigate(`/manga/${product.id}`);
  };

  const getDiscountedPrice = () => {
    if (product.discountPercentage) {
      return (product.price * (1 - product.discountPercentage / 100)).toFixed(2);
    }
    return product.price;
  };

  const isNew = () => {
    if (!product.createdAt) return false;
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return new Date(product.createdAt) > sevenDaysAgo;
  };

  const isTop = () => {
    return (product.views || 0) > 5000;
  };

  return (
    <div 
      className="group relative cursor-pointer transition-all duration-300 transform hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Glassmorphism background effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700]/30 to-[#C0C0C0]/30 rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition duration-500"></div>
      
      <div className="relative bg-white/10 dark:bg-[#1E293B]/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border border-white/20 dark:border-gray-700/50">
        
        <div className="relative h-64 overflow-hidden bg-gray-100/50 dark:bg-gray-700/50">
          <img 
            src={product.thumbnail} 
            className={`w-full h-full object-cover transition-all duration-700 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
            alt={product.title}
            loading="lazy"
          />
          
          <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}></div>
          
          <button
            onClick={handleLike}
            className={`absolute top-3 right-3 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transition-all z-20 shadow-lg transform hover:scale-110 hover:shadow-gold-glow ${
              isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
            }`}
          >
            {isLiked ? (
              <FaHeart className="text-red-500 text-2xl" />
            ) : (
              <FaRegHeart className="text-white text-2xl" />
            )}
          </button>

          {product.discountPercentage > 0 && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg z-20 flex items-center gap-1">
              <FiGift /> -{product.discountPercentage}%
            </div>
          )}

          {isNew() && !product.discountPercentage && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-[#C0C0C0] to-[#E8E8E8] text-gray-800 px-3 py-1.5 rounded-full text-sm font-bold shadow-lg z-20 flex items-center gap-1">
              <FiZap /> Yangi
            </div>
          )}

          {isTop() && !product.discountPercentage && !isNew() && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-[#FFD700] to-[#FDB931] text-gray-900 px-3 py-1.5 rounded-full text-sm font-bold shadow-lg z-20 flex items-center gap-1">
              <FaStar className="text-yellow-600" /> Top
            </div>
          )}

          <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-[#FFD700] px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg z-20">
            <FaStar className="fill-current text-[#FFD700]" /> {product.rating.toFixed(1)}
          </div>
          
          <div className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent transform transition-all duration-500 z-20 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}>
            <button
              onClick={handleAddToCart}
              className={`w-full py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white rounded-xl font-semibold hover:from-emerald-700 hover:to-emerald-600 transition transform hover:scale-105 shadow-glow-green flex items-center justify-center gap-2 ${
                isAnimating ? 'animate-bounce' : ''
              }`}
            >
              <FiShoppingCart /> Savatga qo'shish
            </button>
          </div>
        </div>
        
        <div className="p-5 backdrop-blur-sm">
          <h3 className="font-black text-xl text-white dark:text-white mb-2 line-clamp-1 group-hover:text-[#FFD700] transition">
            {product.title}
          </h3>
          
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white/80 rounded-full text-xs font-medium border border-white/20">
              {product.category}
            </span>
            <span className="text-xs text-white/60 flex items-center gap-1">
              <FiBookOpen /> {product.chapters || 50} ch
            </span>
          </div>
          
          <p className="text-sm text-white/60 mb-3 line-clamp-1">
            {product.author || 'Noma\'lum muallif'}
          </p>
          
          <div className="flex items-center justify-between">
            <div>
              {product.discountPercentage > 0 ? (
                <div>
                  <span className="text-sm line-through text-white/40">${product.price}</span>
                  <br />
                  <span className="text-2xl font-black text-[#FFD700]">
                    ${getDiscountedPrice()}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-black text-[#FFD700]">
                  ${product.price}
                </span>
              )}
            </div>
            
            <button 
              onClick={handleAddToCart}
              className="p-3 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white rounded-xl hover:from-emerald-700 hover:to-emerald-600 transition transform hover:scale-110 shadow-glow-green"
              title="Savatga qo'shish"
            >
              <FiShoppingCart />
            </button>
          </div>

          <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/20 text-xs text-white/50">
            <span className="flex items-center gap-1">
              <FiEye /> {product.views || 0}
            </span>
            <span className="flex items-center gap-1">
              <FaHeart className={isLiked ? 'text-red-500 fill-current' : 'text-white/50'} size={12} /> {product.likes || 0}
            </span>
            <span className="flex items-center gap-1">
              <FiClock /> {product.createdAt ? new Date(product.createdAt).toLocaleDateString() : 'N/A'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}