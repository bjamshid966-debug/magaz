import React from 'react';
import { FiX, FiUser, FiMail, FiPhone, FiCalendar, FiShield, FiMapPin } from 'react-icons/fi';

export default function UserDetailsModal({ show, onClose, user }) {
  if (!show || !user) return null;

  const formatDate = (date) => {
    if (!date) return 'Noma\'lum';
    try {
      return new Date(date).toLocaleString('uz-UZ', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return date;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-xl opacity-30"></div>
        <div className="relative bg-white d   ark:bg-slate-800 rounded-3xl shadow-2xl">
          <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 rounded-t-3xl">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <FiUser /> Foydalanuvchi ma'lumotlari
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl transition">
                <FiX className="text-2xl" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl">
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                {user.name?.charAt(0).toUpperCase() || user.displayName?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
                  {user.name || user.displayName || 'Noma\'lum'}
                </h3>
                <p className="text-slate-500 flex items-center gap-2 mt-1">
                  <FiMail className="text-sm" /> {user.email || 'Email mavjud emas'}
                </p>
                {user.phone && (
                  <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                    <FiPhone className="text-sm" /> {user.phone}
                  </p>
                )}
              </div>
            </div>   

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500 flex items-center gap-2">
                  <FiShield className="text-[#FFD700]" /> Roli
                </p>
                <p className="text-lg font-bold text-slate-800 dark:text-white capitalize">
                  {user.role === 'admin' ? 'Administrator' : 'Foydalanuvchi'}
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500">Holati</p>
                <p className={`text-lg font-bold ${user.status === 'banned' ? 'text-red-600' : 'text-green-600'}`}>
                  {user.status === 'banned' ? 'Bloklangan' : 'Faol'}
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500 flex items-center gap-2">
                  <FiCalendar className="text-[#FFD700]" /> Qo'shilgan sana
                </p>
                <p className="text-lg font-bold text-slate-800 dark:text-white">
                  {formatDate(user.createdAt)}
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500">ID</p>
                <p className="text-lg font-bold text-slate-800 dark:text-white">#{user.id}</p>
              </div>
            </div>

            {user.address && (
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500 flex items-center gap-2">
                  <FiMapPin className="text-[#FFD700]" /> Manzil
                </p>
                <p className="text-slate-800 dark:text-white">{user.address}</p>
              </div>
            )}

            {user.orders && user.orders.length > 0 && (
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500 mb-2">Buyurtmalar soni</p>
                <p className="text-lg font-bold text-slate-800 dark:text-white">{user.orders.length} ta</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}