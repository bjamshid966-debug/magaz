import { useState, useContext, useEffect, useRef } from 'react';
import { MyContext } from '../context/MyContext';
import ProductCard from '../components/ProductCard';
import HeroBanner from '../components/HeroBanner';
import FeaturesSection from '../components/FeaturesSection';
import MarqueePromo from '../components/MarqueePromo';
import {
  FiSearch, FiFilter, FiChevronLeft, FiChevronRight,
  FiTrendingUp, FiStar, FiSliders, FiX, FiCheck,
  FiMinus, FiPlus, FiRefreshCw, FiChevronDown, FiChevronUp
} from 'react-icons/fi';

export default function Home() {
  const {
    products,
    loading,
    currentPage,
    itemsPerPage,
    setCurrentPage,
    filters,
    setFilters,
    filteredProducts,
    resetFilters
  } = useContext(MyContext);

  const [showFilters, setShowFilters] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [tempCategories, setTempCategories] = useState([]);
  const [activeFilterSection, setActiveFilterSection] = useState(null);
  const filterRef = useRef(null);

  const categories = ['Shonen', 'Shojo', 'Seinen', 'Isekai', 'Romance', 'Action', 'Fantasy'];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target) && showFilters && !isMobile) {
        setShowFilters(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showFilters, isMobile]);

  useEffect(() => {
    setTempCategories(filters.categories);
  }, [filters.categories]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPageCount = Math.ceil(filteredProducts.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyFilters = () => {
    setFilters({ ...filters, categories: tempCategories });
    if (isMobile) setShowFilters(false);
  };

  const toggleFilterSection = (section) => {
    setActiveFilterSection(activeFilterSection === section ? null : section);
  };

  const getPopularProducts = () => {
    return [...products].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 8);
  };

  const getNewProducts = () => {
    return [...products].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 8);
  };

  const statusOptions = [
    { value: 'all', label: 'Barchasi' },
    { value: 'inStock', label: 'Sotuvda bor' },
    { value: 'new', label: 'Yangi kelgan' },
    { value: 'discount', label: 'Chegirmadagi' }
  ];

  const ratingOptions = [
    { value: 'all', label: 'Barchasi' },
    { value: '4', label: '4+ yulduz' },
    { value: '3', label: '3+ yulduz' }
  ];

  const sortOptions = [
    { value: 'popularity', label: 'Eng mashhur' },
    { value: 'rating', label: 'Eng yuqori reyting' },
    { value: 'newest', label: 'Eng yangi' },
    { value: 'priceLow', label: 'Narxi o‘sish' },
    { value: 'priceHigh', label: 'Narxi kamayish' }
  ];

  const filterSections = [
    {
      id: 'categories',
      title: 'Kategoriyalar',
      icon: FiStar,
      color: 'text-[#FFD700]',
      content: (
        <div className="grid grid-cols-2 gap-2">
          {categories.map(cat => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${tempCategories.includes(cat) ? 'bg-[#FFD700] border-[#FFD700]' : 'border-gray-300 dark:border-gray-600'}`}>
                {tempCategories.includes(cat) && <FiCheck className="text-gray-900 text-xs" />}
              </div>
              <span className="text-sm text-gray-700 dark:text-gray-300">{cat}</span>
            </label>
          ))}
        </div>
      )
    },
    {
      id: 'price',
      title: 'Narx oralig\'i',
      icon: FiMinus,
      color: 'text-emerald-500',
      content: (
        <div className="px-2">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>${filters.minPrice}</span>
            <span>${filters.maxPrice}</span>
          </div>
          <input type="range" min="0" max="200" value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: parseInt(e.target.value) })}
            className="w-full accent-[#FFD700] mb-2" />
          <input type="range" min="0" max="200" value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
            className="w-full accent-[#FFD700]" />
        </div>
      )
    },
    {
      id: 'rating',
      title: 'Reyting',
      icon: FiStar,
      color: 'text-[#FFD700]',
      content: (
        <div className="space-y-2">
          {ratingOptions.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="rating" value={opt.value} checked={filters.rating === opt.value}
                onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                className="w-4 h-4 accent-[#FFD700]" />
              <span className="text-sm text-gray-700 dark:text-gray-300">{opt.label}</span>
            </label>
          ))}
        </div>
      )
    },
    {
      id: 'status',
      title: 'Mahsulot holati',
      icon: FiTrendingUp,
      color: 'text-emerald-500',
      content: (
        <div className="space-y-2">
          {statusOptions.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" value={opt.value} checked={filters.status === opt.value}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="w-4 h-4 accent-[#FFD700]" />
              <span className="text-sm text-gray-700 dark:text-gray-300">{opt.label}</span>
            </label>
          ))}
        </div>
      )
    },
    {
      id: 'sort',
      title: 'Saralash',
      icon: FiSliders,
      color: 'text-[#FFD700]',
      content: (
        <select value={filters.sortBy} onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
          className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl">
          {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
      )
    }
  ];

  const activeFiltersCount = () => {
    let count = 0;
    if (filters.categories.length > 0) count++;
    if (filters.minPrice > 0 || filters.maxPrice < 200) count++;
    if (filters.rating !== 'all') count++;
    if (filters.status !== 'all') count++;
    return count;
  };

  const handleResetFilters = () => {
    resetFilters();
    setTempCategories([]);
    if (isMobile) setShowFilters(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0F172A] to-[#1E293B] px-4 pt-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="bg-white/5 rounded-xl overflow-hidden animate-pulse">
              <div className="h-48 bg-white/10"></div>
              <div className="p-3 space-y-2">
                <div className="h-4 bg-white/10 rounded w-3/4"></div>
                <div className="h-3 bg-white/10 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9] dark:bg-gradient-to-b dark:from-[#0F172A] dark:via-[#1E293B] dark:to-[#0F172A]">
      <MarqueePromo />
      <HeroBanner />
      <FeaturesSection />

      <section id="popular" className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-emerald-500 bg-clip-text text-transparent flex items-center gap-2">
              <FiTrendingUp className="text-[#FFD700]" /> Mashhur mahsulotlar
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {getPopularProducts().map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section id="new" className="py-12 px-4 bg-white/50 dark:bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FFD700] to-emerald-500 bg-clip-text text-transparent flex items-center gap-2">
              <FiStar className="text-[#FFD700]" /> Yangi qo'shilganlar
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {getNewProducts().map(product => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                Barcha mahsulotlar
                <span className="text-sm ml-2 text-gray-500 dark:text-gray-400">({filteredProducts.length})</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Qidirish..." value={filters.searchTerm}
                  onChange={(e) => setFilters({ ...filters, searchTerm: e.target.value })}
                  className="w-48 md:w-64 pl-10 pr-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl" />
              </div>
              <button onClick={() => { if (isMobile) setTempCategories(filters.categories); setShowFilters(!showFilters); }}
                className="px-4 py-2.5 rounded-xl flex items-center gap-2 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900">
                <FiSliders /> Filtr {activeFiltersCount() > 0 && <span className="ml-1 w-5 h-5 bg-gray-900 text-[#FFD700] rounded-full text-xs flex items-center justify-center">{activeFiltersCount()}</span>}
                {showFilters ? <FiChevronUp /> : <FiChevronDown />}
              </button>
            </div>
          </div>

          {showFilters && (
            <div ref={filterRef} className={`mb-8 bg-white dark:bg-gray-800/95 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden ${isMobile && showFilters ? 'fixed inset-0 z-50 m-0 rounded-none overflow-y-auto' : ''}`}>
              {isMobile && showFilters && (
                <div className="sticky top-0 bg-white dark:bg-gray-800 border-b p-4 flex justify-between">
                  <h3 className="text-xl font-bold">Filtrlash</h3>
                  <button onClick={() => setShowFilters(false)} className="p-2 hover:bg-gray-100 rounded-lg"><FiX /></button>
                </div>
              )}
              <div className="p-6">
                <div className="space-y-4">
                  {filterSections.map(section => (
                    <div key={section.id} className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                      <button onClick={() => toggleFilterSection(section.id)} className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800">
                        <div className="flex items-center gap-2">
                          <section.icon className={section.color} />
                          <span className="font-semibold">{section.title}</span>
                          {section.id === 'categories' && tempCategories.length > 0 && <span className="ml-2 px-2 py-0.5 bg-[#FFD700]/20 text-[#FFD700] rounded-full text-xs">{tempCategories.length}</span>}
                        </div>
                        {activeFilterSection === section.id ? <FiChevronUp /> : <FiChevronDown />}
                      </button>
                      {activeFilterSection === section.id && <div className="p-4 border-t border-gray-200 dark:border-gray-700">{section.content}</div>}
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-6 pt-4 border-t">
                  <button onClick={handleResetFilters} className="flex-1 py-3 bg-gray-200 dark:bg-gray-700 rounded-xl font-semibold flex items-center justify-center gap-2">
                    <FiRefreshCw /> Filtrlarni tozalash
                  </button>
                  {isMobile && <button onClick={applyFilters} className="flex-1 py-3 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-xl font-semibold">Qo'llash</button>}
                </div>
              </div>
            </div>
          )}

          {currentProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                <FiSearch className="text-4xl text-gray-400" />
              </div>
              <p className="text-gray-500 text-lg">Hech qanday mahsulot topilmadi</p>
              <button onClick={handleResetFilters} className="mt-4 px-6 py-3 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-xl font-semibold">Filtrlarni tozalash</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {currentProducts.map(product => <ProductCard key={product.id} product={product} />)}
              </div>
              {totalPageCount > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${currentPage === 1 ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed' : 'bg-white dark:bg-gray-800 hover:bg-[#FFD700] hover:text-gray-900'}`}>
                    <FiChevronLeft />
                  </button>
                  {[...Array(Math.min(5, totalPageCount))].map((_, i) => {
                    let pageNum = currentPage <= 3 ? i + 1 : currentPage >= totalPageCount - 2 ? totalPageCount - 4 + i : currentPage - 2 + i;
                    return (
                      <button key={pageNum} onClick={() => handlePageChange(pageNum)}
                        className={`w-10 h-10 rounded-lg font-bold transition ${currentPage === pageNum ? 'bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900' : 'bg-white dark:bg-gray-800 hover:bg-[#FFD700]/20'}`}>
                        {pageNum}
                      </button>
                    );
                  })}
                  <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPageCount}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${currentPage === totalPageCount ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed' : 'bg-white dark:bg-gray-800 hover:bg-[#FFD700] hover:text-gray-900'}`}>
                    <FiChevronRight />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {isMobile && showFilters && <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setShowFilters(false)} />}
    </div>
  );
}