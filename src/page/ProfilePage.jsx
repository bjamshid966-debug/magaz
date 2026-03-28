import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { FiUser, FiHeart, FiBookOpen, FiShoppingCart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';

export default function ProfilePage() {
  const { user, likedProducts, orders, showNotification } = useContext(MyContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center p-8">
          <FiUser className="text-6xl mx-auto mb-4 text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Profilni ko‘rish uchun tizimga kiring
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

  const userOrders = orders.filter(order => order.userId === user.id);
  const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0).toFixed(2);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 py-12 pt-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 rounded-2xl bg-linear-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white text-4xl font-bold">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800 dark:text-white">{user.name}</h1>
              <p className="text-slate-500 dark:text-slate-400">{user.email}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                A'zo bo'lgan: {new Date(user.createdAt).toLocaleDateString('uz-UZ')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-100 dark:bg-slate-700/50 rounded-2xl p-6 text-center">
              <FaHeart className="mx-auto text-3xl text-red-500 mb-2" />
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{likedProducts.length}</p>
              <p className="text-sm text-slate-500">Sevimli mangalar</p>
            </div>
            <div className="bg-slate-100 dark:bg-slate-700/50 rounded-2xl p-6 text-center">
              <FiShoppingCart className="mx-auto text-3xl text-purple-600 mb-2" />
              <p className="text-2xl font-bold text-slate-800 dark:text-white">{userOrders.length}</p>
              <p className="text-sm text-slate-500">Buyurtmalar</p>
            </div>
            <div className="bg-slate-100 dark:bg-slate-700/50 rounded-2xl p-6 text-center">
              <FiBookOpen className="mx-auto text-3xl text-green-600 mb-2" />
              <p className="text-2xl font-bold text-slate-800 dark:text-white">${totalSpent}</p>
              <p className="text-sm text-slate-500">Umumiy xarid</p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <FaHeart className="text-red-500" /> Sevimli mangalar
            </h2>
            {likedProducts.length === 0 ? (
              <p className="text-slate-500 text-center py-8">Hozircha sevimli mangalar yo‘q</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {likedProducts.slice(0, 8).map(product => (
                  <div
                    key={product.id}
                    onClick={() => navigate(`/manga/${product.id}`)}
                    className="group cursor-pointer bg-white dark:bg-slate-700 rounded-xl overflow-hidden shadow hover:shadow-lg transition"
                  >
                    <img src={product.thumbnail} alt={product.title} className="w-full h-32 object-cover" />
                    <div className="p-3">
                      <p className="font-medium text-sm line-clamp-1 text-slate-800 dark:text-white">{product.title}</p>
                      <p className="text-xs text-slate-500">${product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}