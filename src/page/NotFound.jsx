import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHome, FaSearch } from 'react-icons/fa';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12 px-4">
      <div className="text-center max-w-md">
        <div className="text-9xl font-bold text-indigo-600 opacity-10 mb-4">404</div>
        
        <img 
          src="https://cdn.dummyjson.com/product-images/1/thumbnail.jpg" 
          alt="404"
          className="w-48 h-48 mx-auto object-contain mb-8 opacity-50"
        />
        
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
          Kechirasiz, sahifa topilmadi
        </h1>
        
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Siz qidirayotgan sahifa o'chirilgan yoki mavjud emas.
          Bosh sahifaga qaytib, xaridni davom ettiring.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
          >
            <FaHome /> Bosh sahifaga qaytish
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition flex items-center justify-center gap-2"
          >
            <FaSearch /> Mahsulot qidirish
          </button>
        </div>
      </div>
    </div>
  );
}