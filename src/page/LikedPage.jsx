import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

export default function LikedPage() {
  // ==================== 1-QISM: KERAKLI MA'LUMOTLARNI OLISH ====================
  const { likedProducts, user, toggleLike, showNotification } = useContext(MyContext);
  const navigate = useNavigate();

  // ==================== 2-QISM: FOYDALANUVCHI KIRMAGAN HOLAT ====================
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center p-8">
          {/* Yurakcha ikonkasi */}
          <FaRegHeart className="text-6xl mx-auto mb-4 text-gray-400" />
          
          {/* Sarlavha */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Sevimlilarni ko‘rish uchun tizimga kiring
          </h2>
          
          {/* Kirish tugmasi */}
          <button 
            onClick={() => navigate('/login')} 
            className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700"
          >
            Kirish
          </button>
        </div>
      </div>
    );
  }

  // ==================== 3-QISM: SEVIMLILAR BO'SH HOLAT ====================
  if (likedProducts.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center p-8">
          {/* Yurakcha ikonkasi */}
          <FaRegHeart className="text-6xl mx-auto mb-4 text-gray-400" />
          
          {/* Sarlavha */}
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Sevimli mahsulotlar yo‘q
          </h2>
          
          {/* Qo'llanma matni */}
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Mahsulot kartasidagi ❤️ tugmasini bosing va sevimlilaringizni qo‘shing
          </p>
          
          {/* Mahsulotlarni ko'rish tugmasi */}
          <button 
            onClick={() => navigate('/')} 
            className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700"
          >
            Mahsulotlarni ko‘rish
          </button>
        </div>
      </div>
    );
  }

  // ==================== 4-QISM: ASOSIY SEVIMLILAR RO'YXATI ====================
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 pt-24">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* ===== 4.1: Sarlavha qismi ===== */}
        <div className="flex items-center gap-3 mb-8">
          <FaHeart className="text-3xl text-red-500" />
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Sevimli mahsulotlar
          </h1>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
            {likedProducts.length} ta
          </span>
        </div>

        {/* ===== 4.2: Mahsulotlar grid tarmog'i ===== */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          
          {/* Har bir mahsulot uchun karta */}
          {likedProducts.map(product => (
            <div 
              key={product.id} 
              className="relative group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition border border-slate-200 dark:border-slate-700 cursor-pointer" 
              onClick={() => navigate(`/produkt/${product.id}`)}
            >
              
              {/* ===== 4.2.1: Rasm qismi ===== */}
              <div className="relative aspect-3/4 overflow-hidden">
                <img 
                  src={product.thumbnail} 
                  alt={product.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
                />
                
                {/* ===== 4.2.2: LIKE tugmasi ===== */}
                <button 
                  onClick={(e) => { 
                    e.stopPropagation();  // Karta bosilishini to'xtatadi
                    if (!user) { 
                      showNotification('Sevimlilarga qo‘shish uchun tizimga kiring!', 'error'); 
                      return; 
                    } 
                    toggleLike(product); 
                  }} 
                  className="absolute top-3 right-3 w-10 h-10 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg z-20 transition hover:scale-110"
                >
                  {/* Yurakcha holatiga qarab icon o'zgaradi */}
                  {likedProducts.some(item => item.id === product.id) ? 
                    <FaHeart className="text-red-500 text-xl" /> : 
                    <FaRegHeart className="text-slate-600 dark:text-slate-300 text-xl" />
                  }
                </button>
              </div>
              
              {/* ===== 4.2.3: Mahsulot ma'lumotlari ===== */}
              <div className="p-4">
                {/* Nomi */}
                <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2 line-clamp-1">
                  {product.title}
                </h3>
                
                {/* Muallifi */}
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                  {product.author || 'Noma‘lum muallif'}
                </p>
                
                {/* Narxi va reytingi */}
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                    ${product.price}
                  </span>
                  <span className="text-sm text-yellow-500 flex items-center gap-1">
                    ⭐ {product.rating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}