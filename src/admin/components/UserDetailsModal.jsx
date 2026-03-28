import React from 'react';
import { FiX, FiUser } from 'react-icons/fi';

export default function UserDetailsModal({ show, onClose, user }) {
  if (!show || !user) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl">
        <div className="absolute -inset-1 bg-linear-to-r from-purple-600 to-pink-600 rounded-3xl blur-xl opacity-30"></div>
        <div className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-2xl">
          <div className="sticky top-0 bg-linear-to-r from-purple-600 to-pink-600 text-white p-6 rounded-t-3xl">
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
            <div className="flex items-center gap-6 p-6 bg-linear-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl">
              <div className="w-20 h-20 rounded-xl bg-linear-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white text-3xl font-bold">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{user.name}</h3>
                <p className="text-slate-500">{user.email}</p>
                <p className="text-sm text-slate-500 mt-1">{user.phone || 'Telefon raqam mavjud emas'}</p>
              </div>
            </div>   

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500">Roli</p>
                <p className="text-lg font-bold text-slate-800 dark:text-white capitalize">{user.role}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500">Holati</p>
                <p className={`text-lg font-bold ${user.status === 'banned' ? 'text-red-600' : 'text-green-600'}`}>
                  {user.status === 'banned' ? 'Bloklangan' : 'Faol'}
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500">Qo'shilgan sana</p>
                <p className="text-lg font-bold text-slate-800 dark:text-white">
                  {new Date(user.createdAt).toLocaleDateString('uz-UZ')}
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
                <p className="text-sm text-slate-500">ID</p>
                <p className="text-lg font-bold text-slate-800 dark:text-white">#{user.id}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}