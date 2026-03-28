import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from "react-icons/fa";
import { MyContext } from '../context/MyContext';

export default function Category({ category, currentId }) {
  const { products } = useContext(MyContext);

  const relatedProducts = products
    .filter(p => p.category === category && p.id !== currentId)
    .slice(0, 4);

  if (relatedProducts.length === 0) return null;

  const getDiscountedPrice = (product) => {
    if (product.discountPercentage) {
      return product.price * (1 - product.discountPercentage / 100);
    }
    return product.price;
  };

  return (
    <div className="mt-20">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="px-6 py-3 bg-[#1e293b] text-white font-bold rounded-full">
            O'xshash mahsulotlar
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {relatedProducts.map(p => (
          <Link to={`/${p.id}`} key={p.id} className="group bg-white border border-gray-200 rounded-2xl hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="p-5">
              <div className="relative h-48 mb-4 bg-gray-50 border border-gray-200 rounded-xl p-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                <img src={p.thumbnail} className="max-h-full max-w-full object-contain" alt={p.title} />
                <button onClick={(e) => toggleLike(p, e)} className="absolute top-2 right-2 w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:scale-110 transition z-10">
                  {likedProducts.some(item => item.id === p.id) ? (
                    <FaHeart className="text-red-500 text-sm" />
                  ) : (
                    <FaRegHeart className="text-gray-600 text-sm" />
                  )}
                </button>
                {p.discountPercentage > 0 && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    -{p.discountPercentage}%
                  </div>
                )}
              </div>
              <h4 className="font-semibold text-sm line-clamp-2 h-10 mb-2 text-[#1e293b]">{p.title}</h4>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-[#1e293b]">${getDiscountedPrice(p).toFixed(2)}</span>
                <span className="text-xs px-2 py-1 bg-[#1e293b] text-white rounded-lg flex items-center gap-1">
                  <FaStar className="w-3 h-3" />
                  {p.rating}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}