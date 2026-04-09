import { useParams, useNavigate } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { MyContext } from '../context/MyContext';
import { FaRegHeart, FaHeart, FaStar } from 'react-icons/fa';
import {
  FiEye, FiClock, FiShoppingCart, FiBookOpen, FiCalendar,
  FiChevronRight, FiMessageSquare, FiSend, FiUser,
  FiMinus, FiPlus, FiPackage, FiInfo, FiCheckCircle,
  FiTruck, FiShield, FiGrid, FiThumbsUp, FiHome
} from 'react-icons/fi';

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);

  const {
    products,
    addToCart,
    addToRecentlyViewed,
    recentlyViewed,
    user,
    likedProducts,
    toggleLike,
    showNotification
  } = useContext(MyContext);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  useEffect(() => {
    if (!product) return;
    const savedComments = localStorage.getItem(`comments_${product.id}`);
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      const demoComments = [
        {
          id: 1,
          user: { name: 'Ali Valiyev', avatar: 'https://i.pravatar.cc/150?u=1' },
          text: 'Ajoyib mahsulot! Juda zo\'r sifat.',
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
      localStorage.setItem(`comments_${product.id}`, JSON.stringify(demoComments));
    }
  }, [product]);

  useEffect(() => {
    const foundProduct = products.find(p => String(p.id) === String(id));
    if (foundProduct) {
      setProduct(foundProduct);
      addToRecentlyViewed(foundProduct);
      setIsLiked(likedProducts?.some(item => item.id === foundProduct.id) || false);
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
    toggleLike(product);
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
      addToCart(product);
    }
    showNotification(`${quantity} ta ${product.title} savatga qo'shildi`, 'success');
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
    localStorage.setItem(`comments_${product.id}`, JSON.stringify(updatedComments));
    setNewComment('');
    setCommentLoading(false);
    showNotification('Izoh qo\'shildi!', 'success');
  };

  const handleLikeComment = (commentId) => {
    const updatedComments = comments.map(comment =>
      comment.id === commentId
        ? { ...comment, likes: comment.likes + 1 }
        : comment
    );
    setComments(updatedComments);
    localStorage.setItem(`comments_${product.id}`, JSON.stringify(updatedComments));
  };

  const relatedProducts = products
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  const recentlyViewedItems = recentlyViewed
    .filter(p => p.id !== product?.id)
    .slice(0, 4);

  const discountedPrice = product?.discountPercentage
    ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
    : product?.price;

  const totalPrice = (discountedPrice * quantity).toFixed(2);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Bugun';
    if (diffDays === 1) return 'Kecha';
    if (diffDays < 7) return `${diffDays} kun oldin`;
    return date.toLocaleDateString('uz-UZ');
  };

  const goToHome = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFF8E1] pt-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-yellow-300 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="h-96 bg-yellow-300 rounded-3xl"></div>
              </div>
              <div className="lg:col-span-2 space-y-4">
                <div className="h-12 bg-yellow-300 rounded w-3/4"></div>
                <div className="h-6 bg-yellow-300 rounded w-1/2"></div>
                <div className="h-24 bg-yellow-300 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FFF8E1] pt-24 px-4">
        <div className="max-w-7xl mx-auto text-center py-20">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-green-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="relative text-9xl mb-8">
              <FiBookOpen className="mx-auto text-8xl text-yellow-500" />
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-green-400 bg-clip-text text-transparent">
            Mahsulot topilmadi
          </h2>
          <p className="text-gray-600 mb-8">Siz qidirayotgan mahsulot mavjud emas yoki o'chirilgan.</p>
          <button
            onClick={goToHome}
            className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-green-400 text-white rounded-2xl font-semibold hover:from-green-400 hover:to-yellow-400 transition transform hover:scale-105 shadow-xl"
          >
            Bosh sahifaga qaytish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8E1] py-12 pt-24">
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div onClick={goToHome} className="flex items-center gap-2 cursor-pointer group">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-green-500 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                <FiBookOpen className="text-white text-xl" />
              </div>
              <div>
                <span className="font-black text-xl bg-gradient-to-r from-yellow-500 to-green-500 bg-clip-text text-transparent">Salom</span>
                <span className="font-black text-xl text-gray-800">Store</span>
              </div>
            </div>
            <button onClick={goToHome} className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-400 to-green-500 text-white rounded-xl font-semibold hover:scale-105 transition-transform duration-300 shadow-md">
              <FiHome className="text-lg" />
              <span className="hidden sm:inline">Bosh sahifa</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 text-sm mb-8 text-gray-700 flex-wrap">
          <span onClick={goToHome} className="hover:text-yellow-500 cursor-pointer transition flex items-center gap-1">
            <FiHome /> Bosh sahifa
          </span>
          <FiChevronRight />
          <span className="hover:text-green-500 cursor-pointer transition capitalize">{product.category}</span>
          <FiChevronRight />
          <span className="font-medium text-gray-800 line-clamp-1">{product.title}</span>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-200 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8">
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-green-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition"></div>
                <div className="relative aspect-3/4 bg-gray-100 rounded-2xl overflow-hidden border-2 border-gray-200">
                  <img src={product.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={product.title} />
                  <button onClick={handleLike} className="absolute top-4 right-4 w-14 h-14 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition shadow-xl z-20">
                    {isLiked ? <FaHeart className="text-green-500 text-3xl" /> : <FaRegHeart className="text-yellow-500 text-3xl" />}
                  </button>
                  {product.discountPercentage > 0 && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-green-400 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg z-20">
                      -{product.discountPercentage}% Chegirma
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4 bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg z-20">
                    <FaStar /> {product.rating}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-green-400 text-white rounded-full text-sm font-medium shadow-lg">{product.category}</span>
                  <span className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-1 ${product.status === 'ongoing' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    <FiClock /> {product.status === 'ongoing' ? 'Davom etmoqda' : 'Tugallangan'}
                  </span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-black mb-4 text-gray-800">{product.title}</h1>
                <div className="flex flex-wrap items-center gap-6 mb-6">
                  <div className="flex items-center gap-2"><FaStar className="text-yellow-500 text-xl" /><span>Reyting: <span className="font-bold">{product.rating}/5</span></span></div>
                  <div className="flex items-center gap-2"><FiEye className="text-green-500 text-xl" /><span>{product.views || 0} ko'rish</span></div>
                  <div className="flex items-center gap-2"><FaHeart className="text-green-500 text-xl" /><span>{product.likes || 0} like</span></div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-yellow-50 rounded-2xl">
                <div><p className="text-xs text-gray-500 mb-1"><FiUser className="inline text-green-500" /> Muallif</p><p className="font-semibold">{product.author || 'Noma\'lum'}</p></div>
                <div><p className="text-xs text-gray-500 mb-1"><FiCalendar className="inline text-green-500" /> Yil</p><p className="font-semibold">{product.year || 2024}</p></div>
                <div><p className="text-xs text-gray-500 mb-1"><FiBookOpen className="inline text-green-500" /> Chapterlar</p><p className="font-semibold">{product.chapters || 50}</p></div>
                <div><p className="text-xs text-gray-500 mb-1"><FiGrid className="inline text-green-500" /> O'lcham</p><p className="font-semibold">{product.dimensions || '14x21 sm'}</p></div>
              </div>

              <div><h3 className="text-xl font-bold flex items-center gap-2"><FiInfo className="text-green-500" /> Tavsif</h3><p className="text-gray-700 leading-relaxed mt-2">{product.description || 'Ma\'lumot mavjud emas.'}</p></div>

              <div className="flex items-center gap-4"><span className="font-medium">Soni:</span>
                <div className="flex items-center gap-2">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 bg-yellow-200 rounded-lg flex items-center justify-center hover:bg-green-400 hover:text-white transition text-xl font-bold"><FiMinus /></button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 bg-yellow-200 rounded-lg flex items-center justify-center hover:bg-green-400 hover:text-white transition text-xl font-bold"><FiPlus /></button>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-yellow-400 to-green-400 rounded-2xl text-white">
                <div className="flex items-center justify-between mb-4">
                  <div><p className="text-white/80 text-sm mb-1">Narxi</p>{product.discountPercentage > 0 && <span className="text-white/60 line-through text-lg">${product.price}</span>}<span className="text-4xl font-black ml-2">${discountedPrice}</span></div>
                  <div className="text-right"><p className="text-white/80 text-sm mb-1">Jami</p><p className="text-3xl font-black">${totalPrice}</p></div>
                </div>
                <button onClick={handleAddToCart} className="w-full py-4 bg-white text-green-500 rounded-xl font-bold hover:bg-yellow-200 transition transform hover:scale-105 flex items-center justify-center gap-2"><FiShoppingCart /> Savatga qo'shish</button>
                <div className="flex items-center justify-center gap-4 mt-4 text-xs text-white/70">
                  <span className="flex items-center gap-1"><FiTruck /> Bepul yetkazib berish</span>
                  <span className="flex items-center gap-1"><FiShield /> 1 yil kafolat</span>
                  <span className="flex items-center gap-1"><FiCheckCircle /> Zaxirada</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-200 mb-8">
          <div className="p-8">
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-6"><FiMessageSquare className="text-green-500" /> Izohlar ({comments.length})</h2>
            <form onSubmit={handleAddComment} className="mb-8">
              <div className="flex gap-4">
                {user ? <img src={user.avatar || `https://i.pravatar.cc/150?u=${user.id}`} className="w-12 h-12 rounded-full object-cover" alt={user.name} />
                  : <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-green-400 flex items-center justify-center"><FiUser className="text-white" /></div>}
                <div className="flex-1">
                  <textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder={user ? "Izoh qoldiring..." : "Izoh qoldirish uchun tizimga kiring"} disabled={!user} className="w-full p-4 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-400 resize-none" rows="3" />
                  <div className="flex justify-end mt-2">
                    <button type="submit" disabled={!user || !newComment.trim() || commentLoading} className="px-6 py-2 bg-gradient-to-r from-yellow-400 to-green-400 text-white rounded-xl font-semibold flex items-center gap-2 disabled:opacity-50">
                      <FiSend /> {commentLoading ? 'Yuborilmoqda...' : 'Yuborish'}
                    </button>
                  </div>
                </div>
              </div>
            </form>
            <div className="space-y-6">
              {comments.length === 0 ? <div className="text-center py-12"><FiMessageSquare className="mx-auto text-6xl text-gray-300 mb-4" /><p className="text-gray-500">Hali hech qanday izoh qoldirilmagan</p></div>
                : comments.map(comment => (
                  <div key={comment.id} className="flex gap-4 p-4 bg-yellow-50 rounded-2xl">
                    <img src={comment.user.avatar} className="w-10 h-10 rounded-full object-cover" alt={comment.user.name} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div><span className="font-semibold">{comment.user.name}</span><span className="text-xs text-gray-500 ml-2">{formatDate(comment.date)}</span></div>
                        <button onClick={() => handleLikeComment(comment.id)} className="flex items-center gap-1 text-gray-500 hover:text-green-500"><FiThumbsUp /><span className="text-sm">{comment.likes}</span></button>
                      </div>
                      <p className="text-gray-700">{comment.text}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {recentlyViewedItems.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-6"><FiEye className="text-green-500" /> So'nggi ko'rilganlar</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {recentlyViewedItems.map(item => (
                <div key={item.id} onClick={() => navigate(`/produkt/${item.id}`)} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer border">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img src={item.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition" alt={item.title} />
                    {item.discountPercentage > 0 && <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-green-400 text-white px-2 py-1 rounded-full text-xs">-{item.discountPercentage}%</div>}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold line-clamp-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">{item.author || 'Noma\'lum'}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-green-500">${item.discountPercentage ? (item.price * (1 - item.discountPercentage / 100)).toFixed(2) : item.price}</span>
                      <div className="flex items-center gap-1 text-yellow-500"><FaStar /> {item.rating}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-6"><FiPackage className="text-green-500" /> O'xshash mahsulotlar</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map(item => (
                <div key={item.id} onClick={() => navigate(`/produkt/${item.id}`)} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition cursor-pointer border">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img src={item.thumbnail} className="w-full h-full object-cover group-hover:scale-110 transition" alt={item.title} />
                    {item.discountPercentage > 0 && <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-green-400 text-white px-2 py-1 rounded-full text-xs">-{item.discountPercentage}%</div>}
                    <button onClick={(e) => { e.stopPropagation(); if (!user) { showNotification('Sevimlilarga qo\'shish uchun tizimga kiring!', 'error'); return; } toggleLike(item); }} className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition">
                      {likedProducts?.some(liked => liked.id === item.id) ? <FaHeart className="text-green-500" /> : <FaRegHeart className="text-yellow-500" />}
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold line-clamp-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">{item.author || 'Noma\'lum'}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-green-500">${item.discountPercentage ? (item.price * (1 - item.discountPercentage / 100)).toFixed(2) : item.price}</span>
                      <div className="flex items-center gap-1 text-yellow-500"><FaStar /> {item.rating}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}