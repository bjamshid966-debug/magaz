import React, { useMemo } from 'react';
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiStar, FiEye, FiBookOpen, FiDownload, FiFilter } from 'react-icons/fi';

export default function ProductsTab({
  products,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedStatus,
  setSelectedStatus,
  categories,
  onAddClick,
  onEditClick,
  onDeleteClick
}) {
  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      (p.title?.toLowerCase() || '').includes((searchTerm || '').toLowerCase()) ||
      (p.author?.toLowerCase() || '').includes((searchTerm || '').toLowerCase()) ||
      (p.category?.toLowerCase() || '').includes((searchTerm || '').toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || p.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const formatPrice = (price, discount = 0) => {
    const finalPrice = discount > 0 ? price * (1 - discount / 100) : price;
    return `$${finalPrice.toFixed(2)}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black bg-gradient-to-r from-yellow-500 to-green-500 bg-clip-text text-transparent">
            Mahsulotlar
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Jami {products.length} ta manga</p>
        </div>
        <button onClick={onAddClick} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-green-500 rounded-xl blur opacity-0 group-hover:opacity-50 transition"></div>
          <div className="relative px-6 py-3 bg-gradient-to-r from-yellow-500 to-green-500 text-white rounded-xl font-semibold hover:from-yellow-600 hover:to-green-600 transition transform hover:scale-105 flex items-center gap-2 shadow-xl">
            <FiPlus />
            Yangi qo'shish
          </div>
        </button>
      </div>

      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-green-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition"></div>
        <div className="relative bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="maxsulot nomi, muallif yoki janr..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-green-500 dark:bg-slate-700 dark:text-white"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-green-500 dark:bg-slate-700 dark:text-white"
            >
              <option value="all">Barcha janrlar</option>
              {categories.filter(c => c !== 'all').map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-green-500 dark:bg-slate-700 dark:text-white"
            >
              <option value="all">Barcha statuslar</option>
              <option value="ongoing">Davom etmoqda</option>
              <option value="completed">Tugallangan</option>
              <option value="hiatus">Tanaffusda</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-green-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition"></div>
            <div className="relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition border border-slate-200 dark:border-slate-700">
              
              <div className="relative h-48 overflow-hidden">
                <img
                  src={product.thumbnail || product.images?.[0] || 'https://via.placeholder.com/300x200?text=No+Image'}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  alt={product.title}
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=No+Image'; }}
                />

                <div className="absolute top-3 right-3 flex gap-2">
                  <button
                    onClick={() => onEditClick(product)}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition shadow-lg"
                  >
                    <FiEdit2 size={16} />
                  </button>
                  <button
                    onClick={() => onDeleteClick(product.id, product.title)}
                    className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-red-600 hover:bg-red-600 hover:text-white transition shadow-lg"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>

                {product.discountPercentage > 0 && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    -{product.discountPercentage}%
                  </div>
                )}

                <div className="absolute bottom-3 left-3 bg-yellow-500 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-lg">
                  <FiStar className="fill-current" /> {product.rating || 0}
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2 line-clamp-1">
                  {product.title}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">
                  {product.author || 'Noma\'lum muallif'}
                </p>

                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-full text-xs font-medium">
                    {product.category}
                  </span>

                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    product.status === 'ongoing'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                      : product.status === 'completed'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  }`}>
                    {product.status === 'ongoing' ? 'Davom etmoqda' :
                      product.status === 'completed' ? 'Tugallangan' : 'Tanaffusda'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    {product.discountPercentage > 0 ? (
                      <div>
                        <span className="text-sm line-through text-slate-400">${product.price?.toFixed(2)}</span>
                        <br />
                        <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-green-500">
                          {formatPrice(product.price, product.discountPercentage)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-green-500">
                        ${product.price?.toFixed(2) || '0.00'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <FiEye /> {product.views || 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiBookOpen /> {product.chapters || 0}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Hech qanday mahsulot topilmadi</p>
        </div>
      )}
    </div>
  );
}