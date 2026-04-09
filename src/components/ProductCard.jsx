import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { FaHeart, FaStar, FaRegHeart } from 'react-icons/fa';
import { FiEye, FiClock, FiShoppingCart, FiBookOpen, FiZap, FiGift, FiTrendingUp } from 'react-icons/fi';

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [likeAnim, setLikeAnim] = useState(false);
  const [currentImage, setCurrentImage] = useState(product.thumbnail);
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
      showNotification('Savatga qo\'shish uchun tizimga kiring!', 'error');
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
      showNotification('Sevimlilarga qo\'shish uchun tizimga kiring!', 'error');
      return;
    }
    setLikeAnim(true);
    setTimeout(() => setLikeAnim(false), 400);
    toggleLike(product);
  };

  const handleCardClick = () => {
    navigate(`/produkt/${product.id}`);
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

  const isTop = () => (product.views || 0) > 5000;
  const secondImage = product.images?.[1] || product.thumbnail;

  return (
    <div className="group relative cursor-pointer transition-all duration-500 transform hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => { setIsHovered(false); setCurrentImage(product.thumbnail); }}
      onClick={handleCardClick}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] via-emerald-500 to-[#FFD700] rounded-2xl blur opacity-0 group-hover:opacity-60 transition duration-500"></div>
      <div className="relative bg-white dark:bg-[#1E293B] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-700 group-hover:border-[#FFD700]/50">
        <div className="relative h-56 sm:h-64 overflow-hidden bg-gray-100 dark:bg-gray-800">
          <img src={currentImage} className={`w-full h-full object-cover transition-all duration-500 ${isHovered ? 'scale-105' : 'scale-100'}`} alt={product.title}
            onMouseEnter={() => isHovered && setCurrentImage(secondImage)} onMouseLeave={() => setCurrentImage(product.thumbnail)} />
          <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
          <button onClick={handleLike}
            className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all z-20 shadow-lg transform hover:scale-110 ${isLiked ? 'bg-gradient-to-br from-red-500 to-pink-500' : 'bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border border-gray-200'} ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'} ${likeAnim ? 'scale-125' : ''}`}>
            {isLiked ? <FaHeart className="text-white text-lg" /> : <FaRegHeart className="text-gray-600 dark:text-gray-300 text-lg" />}
          </button>
          {product.discountPercentage > 0 && <div className="absolute top-3 left-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1"><FiGift /> -{Math.round(product.discountPercentage)}%</div>}
          {isNew() && !product.discountPercentage && <div className="absolute top-3 left-3 bg-gradient-to-r from-[#FFD700] to-[#FDB931] text-gray-900 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1"><FiZap /> Yangi</div>}
          {isTop() && !product.discountPercentage && !isNew() && <div className="absolute top-3 left-3 bg-gradient-to-r from-[#FFD700] to-[#FDB931] text-gray-900 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1"><FiTrendingUp /> Top</div>}
          <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md text-[#FFD700] px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1"><FaStar className="fill-current" /> {product.rating?.toFixed(1) || '0'}</div>
          <div className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent transform transition-all duration-500 z-20 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
            <button onClick={(e) => { e.stopPropagation(); navigate(`/produkt/${product.id}`); }} className="w-full py-2.5 bg-white/20 backdrop-blur-md text-white rounded-xl font-semibold text-sm flex items-center justify-center gap-2">
              <FiEye /> Tezkor ko'rish
            </button>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-gray-800 dark:text-white text-base mb-1 line-clamp-1 group-hover:text-[#FFD700] transition">{product.title}</h3>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-[#FFD700]/10 text-[#FFD700] rounded-full text-xs font-medium">{product.category}</span>
            <span className="text-xs text-gray-500 flex items-center gap-1"><FiBookOpen className="text-emerald-500" /> {product.chapters || 50} ch</span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-1">{product.author || 'Noma\'lum muallif'}</p>
          <div className="flex items-center justify-between mt-2">
            <div>
              {product.discountPercentage > 0 ? (
                <div><span className="text-xs line-through text-gray-400">${product.price}</span><br />
                  <span className="text-lg font-black bg-gradient-to-r from-[#FFD700] to-emerald-500 bg-clip-text text-transparent">${getDiscountedPrice()}</span>
                </div>
              ) : <span className="text-lg font-black bg-gradient-to-r from-[#FFD700] to-emerald-500 bg-clip-text text-transparent">${product.price}</span>}
            </div>
            <button onClick={handleAddToCart} className={`px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-emerald-700 transition transform hover:scale-105 shadow-lg flex items-center gap-2 text-sm ${isAnimating ? 'animate-bounce' : ''}`}>
              <FiShoppingCart /> Savatga
            </button>
          </div>
          <div className="flex items-center gap-3 mt-3 pt-2 border-t border-gray-100 dark:border-gray-700 text-xs text-gray-500">
            <span className="flex items-center gap-1"><FiEye className="text-[#FFD700]" /> {product.views || 0}</span>
            <span className="flex items-center gap-1"><FaHeart className={`${isLiked ? 'text-red-500' : 'text-gray-400'}`} /> {product.likes || 0}</span>
            <span className="flex items-center gap-1"><FiClock className="text-emerald-500" /> {product.createdAt ? new Date(product.createdAt).toLocaleDateString('uz-UZ') : 'N/A'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}