// src/page/Detail.jsx
import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MyContext } from '../context/MyContext';
import { FaRegHeart, FaHeart, FaStar } from 'react-icons/fa';
import {
  FiEye, FiClock, FiShoppingCart, FiStar, FiBookOpen,
  FiCalendar, FiChevronRight, FiMessageSquare, FiSend,
  FiUser, FiMinus, FiPlus, FiPackage, FiInfo,
  FiCheckCircle, FiTruck, FiShield, FiGrid
} from 'react-icons/fi';  // FiRuler o'rniga FiGrid ishlatildi

export default function Detail() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [manga, setManga] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);

  const {
    products, addToCart, addToRecentlyViewed, recentlyViewed,
    user, likedProducts, toggleLike, showNotification
  } = useContext(MyContext);

  useEffect(() => {
    if (!manga) return;
    
    const savedComments = localStorage.getItem(`comments_${manga.id}`);
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      const demoComments = [
        {
          id: 1,
          user: { name: 'Ali Valiyev', avatar: 'https://i.pravatar.cc/150?u=1' },
          text: 'Ajoyib manga! Juda zo\'r sifat.',
          date: new Date().toISOString(),
          likes: 5
        },
        {
          id: 2,
          user: { name: 'Zebo Karimova', avatar: 'https://i.pravatar.cc/150?u=2' },
          text: 'Tavsiya qilaman, hamma o\'qishi kerak.',
          date: new Date(Date.now() - 86400000).toISOString(),
          likes: 3
        }
      ];
      setComments(demoComments);
      localStorage.setItem(`comments_${manga.id}`, JSON.stringify(demoComments));
    }
  }, [manga]);

  useEffect(() => {
    const foundManga = products.find(m => String(m.id) === String(id));
    if (foundManga) {
      setManga(foundManga);
      addToRecentlyViewed(foundManga);
      setIsLiked(likedProducts?.some(item => item.id === foundManga.id) || false);
      setLoading(false);
    } else {
      setLoading(false);
    }
  }, [id, products, addToRecentlyViewed, likedProducts]);

  const handleLike = () => {
    if (!user) {
      showNotification('Sevimlilarga qo\'shish uchun tizimga kiring!', 'error');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    toggleLike(manga);
    setIsLiked(!isLiked);
    showNotification(isLiked ? 'Sevimlilardan olib tashlandi' : 'Sevimlilarga qo\'shildi', 'success');
  };

  const handleAddToCart = () => {
    if (!user) {
      showNotification('Savatga qo\'shish uchun tizimga kiring!', 'error');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart(manga);
    }
    showNotification(`${quantity} ta ${manga.title} savatga qo'shildi`, 'success');
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!user) {
      showNotification('Izoh qoldirish uchun tizimga kiring!', 'error');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }
    if (!newComment.trim()) return;

    setCommentLoading(true);
    const comment = {
      id: Date.now(),
      user: {
        name: user.name || user.displayName,
        avatar: user.avatar || `https://i.pravatar.cc/150?u=${user.id}`
      },
      text: newComment.trim(),
      date: new Date().toISOString(),
      likes: 0
    };
    const updatedComments = [comment, ...comments];
    setComments(updatedComments);
    localStorage.setItem(`comments_${manga.id}`, JSON.stringify(updatedComments));
    setNewComment('');
    setCommentLoading(false);
    showNotification('Izoh qo\'shildi!', 'success');
  };

  const relatedManga = products
    .filter(m => m.category === manga?.category && m.id !== manga?.id)
    .slice(0, 8);

  const discountedPrice = manga?.discountPercentage
    ? (manga.price * (1 - manga.discountPercentage / 100)).toFixed(2)
    : manga?.price;

  const totalPrice = (discountedPrice * quantity).toFixed(2);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F1F5F9] dark:bg-[#0F172A] pt-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-3xl"></div>
              </div>
              <div className="lg:col-span-2 space-y-4">
                <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!manga) {
    return (
      <div className="min-h-screen bg-[#F1F5F9] dark:bg-[#0F172A] pt-24 px-4">
        <div className="max-w-7xl mx-auto text-center py-20">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="relative text-9xl mb-8">
              <FiBookOpen className="mx-auto text-8xl text-[#8B5CF6]" />
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
            Manga topilmadi
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Siz qidirayotgan manga mavjud emas yoki o'chirilgan.</p>
          <button
            onClick={() => navigate('/')}
            className="px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white rounded-2xl font-semibold hover:from-[#7C3AED] hover:to-[#DB2777] transition transform hover:scale-105 shadow-xl"
          >
            Bosh sahifaga qaytish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9] dark:bg-[#0F172A] py-12 pt-24">
      <div className="max-w-7xl mx-auto px-4">

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-sm mb-8 text-gray-500 dark:text-gray-400 flex-wrap">
          <span onClick={() => navigate('/')} className="hover:text-[#8B5CF6] cursor-pointer transition flex items-center gap-1">
            <FiBookOpen /> Bosh sahifa
          </span>
          <FiChevronRight />
          <span className="hover:text-[#8B5CF6] cursor-pointer transition capitalize">{manga.category}</span>
          <FiChevronRight />
          <span className="font-medium text-gray-800 dark:text-white line-clamp-1">{manga.title}</span>
        </div>

        {/* Main Product Info */}
        <div className="bg-white dark:bg-[#1E293B] rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8">

            {/* Image */}
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition"></div>
                <div className="relative aspect-3/4 bg-gray-100 dark:bg-gray-700 rounded-2xl overflow-hidden border-2 border-gray-200 dark:border-gray-600">
                  <img
                    src={manga.thumbnail}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    alt={manga.title}
                  />

                  <button
                    onClick={handleLike}
                    className="absolute top-4 right-4 w-14 h-14 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition shadow-xl z-20"
                  >
                    {isLiked ? (
                      <FaHeart className="text-red-500 text-3xl" />
                    ) : (
                      <FaRegHeart className="text-gray-600 dark:text-gray-300 text-3xl" />
                    )}
                  </button>

                  {manga.discountPercentage > 0 && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-20">
                      -{manga.discountPercentage}% Chegirma
                    </div>
                  )}

                  <div className="absolute bottom-4 left-4 bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg z-20">
                    <FaStar /> {manga.rating}
                  </div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="px-4 py-2 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white rounded-full text-sm font-medium shadow-lg">
                    {manga.category}
                  </span>
                  <span className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1 ${
                    manga.status === 'ongoing'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : manga.status === 'completed'
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    <FiClock /> {manga.status === 'ongoing' ? 'Davom etmoqda' :
                      manga.status === 'completed' ? 'Tugallangan' : 'Tanaffusda'}
                  </span>
                </div>

                <h1 className="text-4xl lg:text-5xl font-black mb-4 text-gray-800 dark:text-white">
                  {manga.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <FaStar className="text-yellow-500 text-xl" />
                    <span className="text-gray-600 dark:text-gray-400">
                      Reyting: <span className="font-bold text-gray-800 dark:text-white">{manga.rating}/5</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FiEye className="text-[#8B5CF6] text-xl" />
                    <span className="text-gray-600 dark:text-gray-400">{manga.views || 0} ko'rish</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaHeart className="text-red-500 text-xl" />
                    <span className="text-gray-600 dark:text-gray-400">{manga.likes || 0} like</span>
                  </div>
                </div>
              </div>

              {/* Specifications Table */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gray-100 dark:bg-gray-700/50 rounded-2xl">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1">
                    <FiUser className="text-[#8B5CF6]" /> Muallif
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-white">{manga.author || 'Noma\'lum'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1">
                    <FiCalendar className="text-[#8B5CF6]" /> Yil
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-white">{manga.year || 2024}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1">
                    <FiBookOpen className="text-[#8B5CF6]" /> Chapterlar
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-white">{manga.chapters || 50}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 flex items-center gap-1">
                    <FiGrid className="text-[#8B5CF6]" /> O'lcham
                  </p>
                  <p className="font-semibold text-gray-800 dark:text-white">{manga.dimensions || '14x21 sm'}</p>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                  <FiInfo className="text-[#8B5CF6]" /> Tavsif
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {manga.description || 'Ma\'lumot mavjud emas.'}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="font-medium text-gray-700 dark:text-gray-300">Soni:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-[#8B5CF6] hover:text-white transition text-xl font-bold"
                  >
                    <FiMinus />
                  </button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-[#8B5CF6] hover:text-white transition text-xl font-bold"
                  >
                    <FiPlus />
                  </button>
                </div>
              </div>

              {/* Price and Add to Cart */}
              <div className="p-6 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] rounded-2xl text-white">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-white/80 text-sm mb-1">Narxi</p>
                    <div className="flex items-end gap-3">
                      {manga.discountPercentage > 0 && (
                        <span className="text-white/60 line-through text-lg">${manga.price}</span>
                      )}
                      <span className="text-4xl font-black">${discountedPrice}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white/80 text-sm mb-1">Jami</p>
                    <p className="text-3xl font-black">${totalPrice}</p>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 bg-white text-[#8B5CF6] rounded-xl font-bold hover:bg-gray-100 transition transform hover:scale-105 flex items-center justify-center gap-2 shadow-xl"
                >
                  <FiShoppingCart /> Savatga qo'shish
                </button>

                <div className="flex items-center justify-center gap-4 mt-4 text-xs text-white/70">
                  <span className="flex items-center gap-1"><FiTruck /> Bepul yetkazib berish</span>
                  <span className="flex items-center gap-1"><FiShield /> 1 yil kafolat</span>
                  <span className="flex items-center gap-1"><FiCheckCircle /> Zaxirada</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white dark:bg-[#1E293B] rounded-3xl p-8 shadow-2xl border border-gray-200 dark:border-gray-700 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
            <FiMessageSquare className="text-[#8B5CF6] text-2xl" />
            Izohlar ({comments.length})
          </h2>

          <form onSubmit={handleAddComment} className="mb-8">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <textarea
                  rows="3"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Izoh qoldiring..."
                  className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600 focus:border-[#8B5CF6] focus:outline-none resize-none"
                />
                <button
                  type="submit"
                  disabled={commentLoading || !newComment.trim()}
                  className="absolute bottom-3 right-3 p-2 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#7C3AED] transition disabled:opacity-50"
                >
                  <FiSend />
                </button>
              </div>
            </div>
          </form>

          <div className="space-y-4 max-h-96 overflow-y-auto custom-scrollbar">
            {comments.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <FiMessageSquare className="mx-auto text-4xl mb-2 opacity-30" />
                <p>Hali izohlar mavjud emas. Birinchi izoh qoldiring!</p>
              </div>
            ) : (
              comments.map(comment => (
                <div key={comment.id} className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
                  <div className="shrink-0">
                    <img
                      src={comment.user.avatar}
                      alt={comment.user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-800 dark:text-white">{comment.user.name}</span>
                      <span className="text-xs text-gray-500">
                        {new Date(comment.date).toLocaleDateString('uz-UZ', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">{comment.text}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <button className="text-xs text-gray-500 hover:text-red-500 transition flex items-center gap-1">
                        <FaHeart className="text-xs" /> {comment.likes}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedManga.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
              <FaHeart className="text-red-500 text-2xl" />
              Sizga ham yoqishi mumkin
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {relatedManga.map(m => (
                <div
                  key={m.id}
                  onClick={() => navigate(`/manga/${m.id}`)}
                  className="group bg-white dark:bg-[#1E293B] rounded-2xl p-4 hover:shadow-2xl cursor-pointer transition transform hover:-translate-y-1 border border-gray-200 dark:border-gray-700"
                >
                  <div className="relative aspect-3/4 mb-3 overflow-hidden rounded-xl">
                    <img
                      src={m.thumbnail}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      alt={m.title}
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!user) {
                          showNotification('Sevimlilarga qo\'shish uchun tizimga kiring!', 'error');
                          setTimeout(() => navigate('/login'), 1500);
                          return;
                        }
                        toggleLike(m);
                      }}
                      className="absolute top-2 right-2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-lg"
                    >
                      {likedProducts?.some(item => item.id === m.id) ? (
                        <FaHeart className="text-red-500 fill-current" />
                      ) : (
                        <FaRegHeart className="text-gray-600" />
                      )}
                    </button>
                  </div>
                  <h4 className="font-semibold text-lg line-clamp-1 text-gray-800 dark:text-white mb-2">{m.title}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-[#8B5CF6]">${m.price}</span>
                    <span className="flex items-center gap-1 text-yellow-500">
                      <FaStar /> {m.rating}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed */}
        {recentlyViewed?.length > 0 && (
          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
              <FiClock className="text-[#8B5CF6]" />
              Ko'rgan mangalaringiz
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-4 custom-scrollbar">
              {recentlyViewed.slice(0, 8).map(m => (
                <div
                  key={m.id}
                  onClick={() => navigate(`/manga/${m.id}`)}
                  className="shrink-0 w-24 group cursor-pointer"
                >
                  <div className="aspect-3/4 rounded-lg overflow-hidden mb-2 border-2 border-transparent group-hover:border-[#8B5CF6] transition">
                    <img src={m.thumbnail} className="w-full h-full object-cover" alt={m.title} />
                  </div>
                  <p className="text-xs font-medium text-center line-clamp-1 text-gray-700 dark:text-gray-300">{m.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to right, #8B5CF6, #EC4899);
          border-radius: 10px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-track {
          background: #1e293b;
        }
      `}</style>
    </div>
  );
}