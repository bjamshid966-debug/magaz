// src/components/CartDrawer.jsx
import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiShoppingCart, FiX, FiBookOpen, FiHeart, FiTrash2, FiTruck, FiPlus, FiMinus } from 'react-icons/fi';
import { MyContext } from '../context/MyContext';
import CartCheckout from './CartCheckout';

export default function CartDrawer({ isOpen, onClose }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity, user, showNotification } = useContext(MyContext);
  const [showCheckout, setShowCheckout] = useState(false);

  if (!isOpen) return null;

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0).toFixed(2);
  };

  const calculateTotalUzs = () => {
    const usdToUzs = 12700;
    return (parseFloat(calculateTotal()) * usdToUzs).toLocaleString();
  };

  const handleCheckout = () => {
    if (!user) {
      showNotification(t('loginToCheckout'), 'error');
      onClose();
      navigate('/login');
      return;
    }

    if (cart.length === 0) {
      showNotification(t('cartEmpty'), 'error');
      return;
    }

    onClose();
    setShowCheckout(true);
  };

  if (showCheckout) {
    return <CartCheckout isOpen={true} onClose={() => setShowCheckout(false)} />;
  }

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-transform duration-500 ease-out">
        <div className="flex flex-col h-full">
          
          <div className="relative p-6 bg-gray-800 text-white">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <FiShoppingCart /> 
                {t('cart')}
                {cart.length > 0 && (
                  <span className="px-2 py-1 bg-white/20 rounded-lg text-sm">
                    {cart.length} ta
                  </span>
                )}
              </h2>
              <button 
                onClick={onClose} 
                className="p-2 hover:bg-gray-700 rounded-xl transition"
              >
                <FiX className="text-2xl" />
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-6 relative">
                  <div className="relative w-full h-full bg-gray-800 rounded-full flex items-center justify-center">
                    <FiShoppingCart className="text-4xl text-white" />
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                  {t('cartEmpty')}
                </p>
                <button 
                  onClick={onClose}
                  className="px-6 py-3 bg-gray-800 text-white rounded-xl font-semibold hover:bg-gray-700 transition transform hover:scale-105 shadow-lg"
                >
                  {t('continueShopping')}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="group relative bg-gray-50 dark:bg-gray-700 rounded-2xl p-4 shadow-lg hover:shadow-xl transition">
                    <div className="flex gap-4">
                      <img 
                        src={item.thumbnail} 
                        alt={item.title} 
                        className="w-20 h-20 object-cover rounded-xl shadow-md"
                        loading="lazy"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm line-clamp-2 text-gray-800 dark:text-white mb-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                          {item.category}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateCartQuantity(item.id, (item.quantity || 1) - 1, item.title)}
                              className="w-7 h-7 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-500 transition"
                            >
                              <FiMinus className="text-xs" />
                            </button>
                            <span className="font-medium w-8 text-center">{item.quantity || 1}</span>
                            <button
                              onClick={() => updateCartQuantity(item.id, (item.quantity || 1) + 1, item.title)}
                              className="w-7 h-7 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-500 transition"
                            >
                              <FiPlus className="text-xs" />
                            </button>
                          </div>
                          <span className="font-bold text-gray-800 dark:text-gray-200">
                            ${(item.price * (item.quantity || 1)).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => removeFromCart(item.id, item.title)} 
                      className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow-lg hover:bg-red-600"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {cart.length > 0 && (
            <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-800">
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t('subtotal')}:</span>
                  <span className="font-medium text-gray-800 dark:text-white">${calculateTotal()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t('delivery')}:</span>
                  <span className="font-medium text-green-600">{t('free')}</span>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                  <div className="flex justify-between">
                    <span className="font-bold text-gray-800 dark:text-white">{t('total')}:</span>
                    <div className="text-right">
                      <span className="text-xl font-bold text-gray-800 dark:text-white">
                        ${calculateTotal()}
                      </span>
                      <p className="text-xs text-gray-500">{calculateTotalUzs()} so'm</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={handleCheckout}
                className="w-full py-3 bg-gray-800 text-white rounded-xl font-semibold hover:bg-gray-700 transition transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
              >
                <FiTruck />
                {t('checkout')}
              </button>
              
              <p className="text-xs text-center text-gray-500 mt-3">
                {t('deliveryInfo')}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );  
}