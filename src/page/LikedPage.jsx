import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

export default function LikedPage() {
  const { likedProducts, user, toggleLike, showNotification } = useContext(MyContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center p-8">
          <FaRegHeart className="text-6xl mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Sevimlilarni ko‘rish uchun tizimga kiring
          </h2>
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

  if (likedProducts.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center p-8">
          <FaRegHeart className="text-6xl mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Sevimli mangalar yo‘q
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Manga kartasidagi ❤️ tugmasini bosing va sevimlilaringizni qo‘shing
          </p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700"
          >
            Mangalarni ko‘rish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 pt-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <FaHeart className="text-3xl text-red-500" />
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Sevimli mangalar
          </h1>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
            {likedProducts.length} ta
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {likedProducts.map(product => (
            <div
              key={product.id}
              className="relative group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition border border-slate-200 dark:border-slate-700 cursor-pointer"
              onClick={() => navigate(`/manga/${product.id}`)}
            >
              <div className="relative aspect-3/4 overflow-hidden">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!user) {
                      showNotification('Sevimlilarga qo‘shish uchun tizimga kiring!', 'error');
                      setTimeout(() => navigate('/login'), 1500);
                      return;
                    }
                    toggleLike(product);
                  }}
                  className="absolute top-3 right-3 w-10 h-10 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg z-20 transition hover:scale-110"
                >
                  {likedProducts.some(item => item.id === product.id) ? (
                    <FaHeart className="text-red-500 text-xl" />
                  ) : (
                    <FaRegHeart className="text-slate-600 dark:text-slate-300 text-xl" />
                  )}
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2 line-clamp-1">
                  {product.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                  {product.author || 'Noma‘lum muallif'}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-pink-600">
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