import React from 'react';
import { FiX, FiPlus, FiImage, FiUpload } from 'react-icons/fi';

export default function AddProductModal({
  show,
  onClose,
  newProduct,
  setNewProduct,
  imagePreview,
  setImagePreview,
  uploading,
  setUploading,
  onAddProduct
}) {
  if (!show) return null;

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Rasm hajmini tekshirish (5MB dan oshmasligi kerak)
      if (file.size > 5 * 1024 * 1024) {
        alert('Rasm hajmi 5MB dan oshmasligi kerak!');
        return;
      }
      
      setUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setNewProduct({ ...newProduct, thumbnail: reader.result });
        setUploading(false);
      };
      reader.onerror = () => {
        alert('Rasm yuklashda xatolik yuz berdi');
        setUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-yellow-600 rounded-3xl blur-xl opacity-30"></div>
        <div className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-2xl">
          
          <div className="sticky top-0 bg-gradient-to-r from-green-600 to-yellow-600 text-white p-6 rounded-t-3xl z-10">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <FiPlus /> Yangi maxsulot qo'shish
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl transition">
                <FiX className="text-2xl" />
              </button>
            </div>
          </div>

          <form onSubmit={onAddProduct} className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="md:col-span-1">
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-4">
                  Maxsulot muqovasi *
                </label>
                <div className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-yellow-600 rounded-2xl blur opacity-0 group-hover:opacity-30 transition"></div>
                  <div className="relative border-4 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl p-6 text-center hover:border-green-500 transition-all">
                    {imagePreview ? (
                      <div className="relative">
                        <img 
                          src={imagePreview} 
                          alt="Preview" 
                          className="w-full h-48 object-cover rounded-xl shadow-lg"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setImagePreview(null);
                            setNewProduct({ ...newProduct, thumbnail: '' });
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
                        >
                          <FiX />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <FiImage className="mx-auto text-5xl text-slate-400 mb-4" />
                        <p className="text-slate-500 mb-4">Rasm yuklash uchun bosing</p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="image-upload"
                          disabled={uploading}
                        />
                        <label
                          htmlFor="image-upload"
                          className="inline-block px-6 py-3 bg-gradient-to-r from-green-600 to-yellow-600 text-white rounded-xl cursor-pointer hover:from-green-700 hover:to-yellow-700 font-bold transition transform hover:scale-105"
                        >
                          {uploading ? 'Yuklanmoqda...' : 'Rasm tanlash'}
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="md:col-span-2 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">Maxsulot nomi *</label>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-yellow-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                      <input
                        type="text"
                        name="title"
                        value={newProduct.title}
                        onChange={handleInputChange}
                        className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-slate-700 dark:text-white"
                        placeholder="Masalan: Naruto"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">Narxi ($) *</label>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-yellow-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                      <input
                        type="number"
                        step="0.01"
                        name="price"
                        value={newProduct.price}
                        onChange={handleInputChange}
                        className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-slate-700 dark:text-white"
                        placeholder="9.99"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">Chegirma (%)</label>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-yellow-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        name="discountPercentage"
                        value={newProduct.discountPercentage}
                        onChange={handleInputChange}
                        className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-slate-700 dark:text-white"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">Kategoriya *</label>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-yellow-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                      <select
                        name="category"
                        value={newProduct.category}
                        onChange={handleInputChange}
                        className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-slate-700 dark:text-white"
                        required
                      >
                        <option value="">Tanlang</option>
                        <option value="Shonen">Shonen</option>
                        <option value="Shojo">Shojo</option>
                        <option value="Seinen">Seinen</option>
                        <option value="Isekai">Isekai</option>
                        <option value="Romance">Romance</option>
                        <option value="Action">Action</option>
                        <option value="Fantasy">Fantasy</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">Muallif</label>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-yellow-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                      <input
                        type="text"
                        name="author"
                        value={newProduct.author}
                        onChange={handleInputChange}
                        className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-slate-700 dark:text-white"
                        placeholder="Masashi Kishimoto"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">Chapterlar</label>
                    <div className="relative group">
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-yellow-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                      <input
                        type="number"
                        name="chapters"
                        value={newProduct.chapters}
                        onChange={handleInputChange}
                        className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-slate-700 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">Status</label>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-yellow-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                    <select
                      name="status"
                      value={newProduct.status}
                      onChange={handleInputChange}
                      className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-slate-700 dark:text-white"
                    >
                      <option value="ongoing">Davom etmoqda</option>
                      <option value="completed">Tugallangan</option>
                      <option value="hiatus">Tanaffusda</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-2">Tavsif *</label>
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-yellow-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                <textarea
                  name="description"
                  value={newProduct.description}
                  onChange={handleInputChange}
                  rows="5"
                  className="relative w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-purple-600 focus:outline-none dark:bg-slate-700 dark:text-white"
                  placeholder="Maxsulotlar haqida to'liq ma'lumot..."
                  required
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={!newProduct.thumbnail || !newProduct.title || !newProduct.price || !newProduct.category || !newProduct.description}
                className={`flex-1 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-green-700 transition transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg ${
                  (!newProduct.thumbnail || !newProduct.title || !newProduct.price || !newProduct.category || !newProduct.description) 
                    ? 'opacity-50 cursor-not-allowed hover:scale-100' 
                    : ''
                }`}
              >
                <FiUpload />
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