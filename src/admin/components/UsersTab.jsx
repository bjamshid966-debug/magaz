// components/UsersTab.jsx
import React from 'react';
import { FiEye, FiUserX, FiTrash2, FiMail, FiCalendar, FiShield, FiCheckCircle, FiXCircle } from 'react-icons/fi';

export default function UsersTab({ users, onViewUser, onToggleBan, onDeleteUser }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">
            Foydalanuvchilar
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Jami: {users.length} ta foydalanuvchi
          </p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Qidirish..."
              className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-500 focus:outline-none"
            />
            <FiEye className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          </div>
        </div>
      </div>

      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-700/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-100 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">Foydalanuvchi</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">Ro'yxatdan o'tgan</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 dark:text-slate-300">Role</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-600 dark:text-slate-300">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {users.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-2">
                      <FiUserX className="text-4xl opacity-30" />
                      <p>Hech qanday foydalanuvchi topilmadi</p>
                    </div>
                  </td>
                </tr>
              ) : (
                users.map(user => (
                  <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                          {user.name?.charAt(0).toUpperCase() || user.displayName?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div>
                          <p className="font-medium text-slate-800 dark:text-white">
                            {user.name || user.displayName || 'No name'}
                          </p>
                          <p className="text-xs text-slate-500">ID: {user.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FiMail className="text-slate-400" />
                        <span className="text-sm text-slate-600 dark:text-slate-300">
                          {user.email || 'No email'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FiCalendar className="text-slate-400" />
                        <span className="text-sm text-slate-600 dark:text-slate-300">
                          {user.createdAt ? new Date(user.createdAt).toLocaleDateString('uz-UZ') : 'Noma\'lum'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === 'banned'
                          ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                          : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {user.status === 'banned' ? <FiXCircle /> : <FiCheckCircle />}
                        {user.status === 'banned' ? 'Bloklangan' : 'Aktiv'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                        user.role === 'admin'
                          ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-700/50 dark:text-slate-300'
                      }`}>
                        <FiShield />
                        {user.role === 'admin' ? 'Admin' : 'Foydalanuvchi'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onViewUser(user)}
                          className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition"
                          title="Ko'rish"
                        >
                          <FiEye />
                        </button>
                        <button
                          onClick={() => onToggleBan(user.id)}
                          className={`p-2 rounded-lg transition ${
                            user.status === 'banned'
                              ? 'text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20'
                              : 'text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/20'
                          }`}
                          title={user.status === 'banned' ? "Blokni ochish" : "Bloklash"}
                        >
                          <FiUserX />
                        </button>
                        <button
                          onClick={() => onDeleteUser(user.id, user.name || user.displayName)}
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
                          title="O'chirish"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statistikalar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Aktiv foydalanuvchilar</h3>
            <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
              <FiCheckCircle className="text-green-500 text-xl" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">
            {users.filter(u => u.status !== 'banned').length}
          </p>
          <p className="text-sm text-slate-500 mt-2">Jami foydalanuvchilarning {users.length ? ((users.filter(u => u.status !== 'banned').length / users.length) * 100).toFixed(0) : 0}%</p>
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Bloklanganlar</h3>
            <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
              <FiXCircle className="text-red-500 text-xl" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">
            {users.filter(u => u.status === 'banned').length}
          </p>
          <p className="text-sm text-slate-500 mt-2">Jami foydalanuvchilarning {users.length ? ((users.filter(u => u.status === 'banned').length / users.length) * 100).toFixed(0) : 0}%</p>
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Adminlar</h3>
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <FiShield className="text-purple-500 text-xl" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">
            {users.filter(u => u.role === 'admin').length}
          </p>
          <p className="text-sm text-slate-500 mt-2">Jami foydalanuvchilarning {users.length ? ((users.filter(u => u.role === 'admin').length / users.length) * 100).toFixed(0) : 0}%</p>
        </div>
      </div>
    </div>
  );
}