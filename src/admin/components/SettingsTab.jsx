// src/components/SettingsTab.jsx
import React, { useState, useContext } from 'react';
import { 
  FiSettings, FiMoon, FiSun, FiGlobe, FiBell, FiMail, 
  FiLock, FiUser, FiSave, FiRefreshCw, FiDatabase,
  FiShield, FiAlertTriangle, FiCheckCircle
} from 'react-icons/fi';
import { MyContext } from '../../context/MyContext';

export default function SettingsTab({ darkMode, setDarkMode, user }) {
  const { showNotification, clearCart, orders, products } = useContext(MyContext);
  const [loading, setLoading] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [language, setLanguage] = useState('uz');
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);

  const handleClearCache = () => {
    if (window.confirm('Barcha kesh va localStorage ma\'lumotlarini tozalashni xohlaysizmi?')) {
      localStorage.clear();
      showNotification('Kesh muvaffaqiyatli tozalandi! Sahifa qayta yuklanadi.', 'success');
      setTimeout(() => window.location.reload(), 1500);
    }
  };

  const handleResetData = () => {
    if (window.confirm('OGOHLANTIRISH: Barcha ma\'lumotlar (buyurtmalar, savat, sozlamalar) o\'chiriladi. Bu amalni qaytarib bo\'lmaydi. Davom etasizmi?')) {
      localStorage.removeItem('orders');
      localStorage.removeItem('cart');
      localStorage.removeItem('user');
      localStorage.removeItem('likedProducts');
      showNotification('Barcha ma\'lumotlar tozalandi!', 'warning');
      setTimeout(() => window.location.reload(), 1500);
    }
  };

  const handleExportData = () => {
    const data = {
      products,
      orders,
      user,
      exportDate: new Date().toISOString()
    };
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `manga_export_${new Date().toISOString().slice(0, 19)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification('Ma\'lumotlar eksport qilindi!', 'success');
  };

  const handleSaveSettings = () => {
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('emailNotifications', JSON.stringify(emailNotifications));
      localStorage.setItem('pushNotifications', JSON.stringify(pushNotifications));
      localStorage.setItem('language', language);
      localStorage.setItem('twoFactorAuth', JSON.stringify(twoFactorAuth));
      setLoading(false);
      showNotification('Sozlamalar saqlandi!', 'success');
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
            Sozlamalar
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Tizim sozlamalarini boshqaring</p>
        </div>
        <button
          onClick={handleSaveSettings}
          disabled={loading}
          className="px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white rounded-xl font-semibold hover:from-[#7C3AED] hover:to-[#DB2777] transition flex items-center gap-2 shadow-lg"
        >
          {loading ? <FiRefreshCw className="animate-spin" /> : <FiSave />}
          Saqlash
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ko'rinish sozlamalari */}
        <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <FiSettings className="text-[#8B5CF6]" /> Ko'rinish sozlamalari
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3">
                {darkMode ? <FiMoon className="text-[#8B5CF6] text-xl" /> : <FiSun className="text-yellow-500 text-xl" />}
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Qorong'u rejim</p>
                  <p className="text-xs text-gray-500">Interfeys ranglarini o'zgartirish</p>
                </div>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full transition ${darkMode ? 'bg-[#8B5CF6]' : 'bg-gray-300'} relative`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${darkMode ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3">
                <FiGlobe className="text-[#8B5CF6] text-xl" />
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Til</p>
                  <p className="text-xs text-gray-500">Interfeys tili</p>
                </div>
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm"
              >
                <option value="uz">O'zbekcha</option>
                <option value="ru">Русский</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bildirishnoma sozlamalari */}
        <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <FiBell className="text-[#8B5CF6]" /> Bildirishnomalar
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3">
                <FiMail className="text-[#8B5CF6] text-xl" />
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Email bildirishnomalar</p>
                  <p className="text-xs text-gray-500">Yangi buyurtmalar haqida email xabar</p>
                </div>
              </div>
              <button
                onClick={() => setEmailNotifications(!emailNotifications)}
                className={`w-12 h-6 rounded-full transition ${emailNotifications ? 'bg-[#8B5CF6]' : 'bg-gray-300'} relative`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${emailNotifications ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3">
                <FiBell className="text-[#8B5CF6] text-xl" />
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Push bildirishnomalar</p>
                  <p className="text-xs text-gray-500">Saytda yangilanishlar haqida</p>
                </div>
              </div>
              <button
                onClick={() => setPushNotifications(!pushNotifications)}
                className={`w-12 h-6 rounded-full transition ${pushNotifications ? 'bg-[#8B5CF6]' : 'bg-gray-300'} relative`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${pushNotifications ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Xavfsizlik sozlamalari */}
        <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <FiShield className="text-[#8B5CF6]" /> Xavfsizlik
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3">
                <FiLock className="text-[#8B5CF6] text-xl" />
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Ikki faktorli autentifikatsiya</p>
                  <p className="text-xs text-gray-500">Qo'shimcha xavfsizlik qatlami</p>
                </div>
              </div>
              <button
                onClick={() => setTwoFactorAuth(!twoFactorAuth)}
                className={`w-12 h-6 rounded-full transition ${twoFactorAuth ? 'bg-[#8B5CF6]' : 'bg-gray-300'} relative`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${twoFactorAuth ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>

            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <FiUser className="text-[#8B5CF6] text-xl" />
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Parolni o'zgartirish</p>
                  <p className="text-xs text-gray-500">Hisobingiz xavfsizligi uchun</p>
                </div>
              </div>
              <button className="w-full py-2 border border-[#8B5CF6] text-[#8B5CF6] rounded-lg hover:bg-[#8B5CF6] hover:text-white transition">
                Parolni o'zgartirish
              </button>
            </div>
          </div>
        </div>

        {/* Ma'lumotlar boshqaruvi */}
        <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <FiDatabase className="text-[#8B5CF6]" /> Ma'lumotlar boshqaruvi
          </h3>
          <div className="space-y-4">
            <button
              onClick={handleExportData}
              className="w-full p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <FiDatabase className="text-green-500 text-xl" />
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Ma'lumotlarni eksport qilish</p>
                  <p className="text-xs text-gray-500">JSON formatda saqlash</p>
                </div>
              </div>
              <FiSave className="opacity-0 group-hover:opacity-100 transition text-gray-400" />
            </button>

            <button
              onClick={handleClearCache}
              className="w-full p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <FiRefreshCw className="text-yellow-500 text-xl" />
                <div>
                  <p className="font-medium text-gray-800 dark:text-white">Keshni tozalash</p>
                  <p className="text-xs text-gray-500">LocalStorage va kesh ma'lumotlari</p>
                </div>
              </div>
              <FiCheckCircle className="opacity-0 group-hover:opacity-100 transition text-yellow-500" />
            </button>

            <button
              onClick={handleResetData}
              className="w-full p-4 bg-red-50 dark:bg-red-900/20 rounded-xl text-left hover:bg-red-100 dark:hover:bg-red-900/30 transition flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <FiAlertTriangle className="text-red-500 text-xl" />
                <div>
                  <p className="font-medium text-red-600 dark:text-red-400">Barcha ma'lumotlarni tozalash</p>
                  <p className="text-xs text-red-500">Ogohlantirish: Bu amalni qaytarib bo'lmaydi!</p>
                </div>
              </div>
              <FiAlertTriangle className="opacity-0 group-hover:opacity-100 transition text-red-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Tizim ma'lumotlari */}
      <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <FiSettings className="text-[#8B5CF6]" /> Tizim ma'lumotlari
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <p className="text-sm text-gray-500">Versiya</p>
            <p className="text-xl font-bold text-gray-800 dark:text-white">v2.0.0</p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <p className="text-sm text-gray-500">Admin</p>
            <p className="text-xl font-bold text-gray-800 dark:text-white">{user?.name || 'Administrator'}</p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <p className="text-sm text-gray-500">Jami mahsulotlar</p>
            <p className="text-xl font-bold text-gray-800 dark:text-white">{products?.length || 0}</p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
            <p className="text-sm text-gray-500">Jami buyurtmalar</p>
            <p className="text-xl font-bold text-gray-800 dark:text-white">{orders?.length || 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
}