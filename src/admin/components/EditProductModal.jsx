import React from 'react';
import { FiX, FiEdit2 } from 'react-icons/fi';

export default function EditProductModal({
  show,
  onClose,
  editingProduct,
  setEditingProduct,
  onUpdateProduct
}) {
  if (!show || !editingProduct) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateProduct(editingProduct.id, editingProduct);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl">
        <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl blur-xl opacity-30"></div>
        <div className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-2xl">
          
          <div className="sticky top-0 bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-6 rounded-t-3xl">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <FiEdit2 /> Maxsulotlarni tahrirlash
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl transition">
                <FiX className="text-2xl" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition"></div>
                  <img 
                    src={editingProduct.thumbnail} 
                    className="relative w-full rounded-xl shadow-lg border-2 border-slate-200 dark:border-slate-700"
                    alt={editingProduct.title}
                  />
                </div>
              </div>
              
              <div className="md:col-span-2 space-y-4">
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                  <input
                    type="text"
                    value={editingProduct.title}
                    onChange={(e) => setEditingProduct({ ...editingProduct, title: e.target.value })}
                    className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                    placeholder="Maxsulot nomi"
                  />
                </div>
                
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                  <input
                    type="number"
                    step="0.01"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) })}
                    className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                    placeholder="Narxi"
                  />
                </div>
                
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                  <select
                    value={editingProduct.status}
                    onChange={(e) => setEditingProduct({ ...editingProduct, status: e.target.value })}
                    className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                  >
                    <option value="ongoing">Davom etmoqda</option>
                    <option value="completed">Tugallangan</option>
                    <option value="hiatus">Tanaffusda</option>
                  </select>
                </div>
                
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                  <textarea
                    value={editingProduct.description}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                    rows="4"
                    className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-yellow-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                    placeholder="Tavsif"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-green-700 transition transform hover:scale-105"
              >
                Saqlash
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-4 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white rounded-xl font-bold hover:bg-slate-300 dark:hover:bg-slate-600 transition"
              >
                Bekor qilish
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}