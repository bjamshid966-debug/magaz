import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MyContext } from '../context/MyContext';
import { 
  FiX, FiTruck, FiMapPin, FiCreditCard, FiDollarSign, 
  FiCheckCircle, FiArrowLeft, FiPackage, FiHome,
  FiUser, FiPhone, FiMail, FiShoppingBag, FiMap,
  FiAlertCircle, FiClock
} from 'react-icons/fi';

export default function CartCheckout({ isOpen, onClose }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { cart, clearCart, placeOrder, user, cartTotal, showNotification } = useContext(MyContext);

  const [deliveryMethod, setDeliveryMethod] = useState('delivery');
  const [region, setRegion] = useState('');
  const [district, setDistrict] = useState('');
  const [address, setAddress] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [showCardForm, setShowCardForm] = useState(false);
  const [errors, setErrors] = useState({});
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: ''
  });
  const [customerInfo, setCustomerInfo] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const DELIVERY_PRICE = 30000;
  const USD_TO_UZS = 12700;

  const subtotalUSD = cartTotal || cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const subtotalUZS = subtotalUSD * USD_TO_UZS;
  const deliveryPrice = deliveryMethod === 'delivery' ? DELIVERY_PRICE : 0;
  const totalUZS = subtotalUZS + deliveryPrice;
  const totalUSD = (totalUZS / USD_TO_UZS).toFixed(2);

  const regions = [
    { id: 1, name: 'Toshkent shahri' },
    { id: 2, name: 'Toshkent viloyati' },
    { id: 3, name: 'Samarqand viloyati' },
    { id: 4, name: 'Buxoro viloyati' },
    { id: 5, name: 'Andijon viloyati' },
    { id: 6, name: 'Farg‘ona viloyati' },
    { id: 7, name: 'Namangan viloyati' },
    { id: 8, name: 'Qashqadaryo viloyati' },
    { id: 9, name: 'Surxondaryo viloyati' },
    { id: 10, name: 'Jizzax viloyati' },
    { id: 11, name: 'Sirdaryo viloyati' },
    { id: 12, name: 'Navoiy viloyati' },
    { id: 13, name: 'Xorazm viloyati' },
    { id: 14, name: 'Qoraqalpog‘iston Respublikasi' }
  ];

  const pickupLocations = [
    { id: 1, regionId: 1, name: 'Toshkent shahri, Chilonzor tumani, Bunyodkor ko‘chasi 15', address: 'Bunyodkor ko‘chasi 15' },
    { id: 2, regionId: 1, name: 'Toshkent shahri, Yunusobod tumani, Amir Temur ko‘chasi 45', address: 'Amir Temur ko‘chasi 45' },
    { id: 3, regionId: 2, name: 'Toshkent viloyati, Chirchiq shahri, Navoiy ko‘chasi 12', address: 'Navoiy ko‘chasi 12' },
    { id: 4, regionId: 2, name: 'Toshkent viloyati, Olmaliq shahri, Mustaqillik ko‘chasi 34', address: 'Mustaqillik ko‘chasi 34' },
    { id: 5, regionId: 3, name: 'Samarqand shahri, Registon ko‘chasi 1', address: 'Registon ko‘chasi 1' },
    { id: 6, regionId: 3, name: 'Samarqand viloyati, Kattaqo‘rg‘on shahri, Navoiy ko‘chasi 78', address: 'Navoiy ko‘chasi 78' },
    { id: 7, regionId: 4, name: 'Buxoro shahri, Nodir Devonbegi ko‘chasi 23', address: 'Nodir Devonbegi ko‘chasi 23' },
    { id: 8, regionId: 4, name: 'Buxoro viloyati, Kogon shahri, Alisher Navoiy ko‘chasi 45', address: 'Alisher Navoiy ko‘chasi 45' },
    { id: 9, regionId: 5, name: 'Andijon shahri, Bobur ko‘chasi 56', address: 'Bobur ko‘chasi 56' },
    { id: 10, regionId: 5, name: 'Andijon viloyati, Asaka shahri, Navoiy ko‘chasi 78', address: 'Navoiy ko‘chasi 78' },
    { id: 11, regionId: 6, name: 'Farg‘ona shahri, Alisher Navoiy ko‘chasi 90', address: 'Alisher Navoiy ko‘chasi 90' },
    { id: 12, regionId: 6, name: 'Farg‘ona viloyati, Qo‘qon shahri, Istiqlol ko‘chasi 12', address: 'Istiqlol ko‘chasi 12' },
    { id: 13, regionId: 7, name: 'Namangan shahri, Islom Karimov ko‘chasi 34', address: 'Islom Karimov ko‘chasi 34' },
    { id: 14, regionId: 7, name: 'Namangan viloyati, Chust shahri, O‘zbekiston ko‘chasi 56', address: 'O‘zbekiston ko‘chasi 56' },
    { id: 15, regionId: 8, name: 'Qarshi shahri, Mustaqillik ko‘chasi 78', address: 'Mustaqillik ko‘chasi 78' },
    { id: 16, regionId: 8, name: 'Qashqadaryo viloyati, Shahrisabz shahri, Amir Temur ko‘chasi 90', address: 'Amir Temur ko‘chasi 90' },
    { id: 17, regionId: 9, name: 'Termiz shahri, Alpomish ko‘chasi 12', address: 'Alpomish ko‘chasi 12' },
    { id: 18, regionId: 9, name: 'Surxondaryo viloyati, Denov shahri, Ipak Yuli ko‘chasi 34', address: 'Ipak Yuli ko‘chasi 34' },
    { id: 19, regionId: 10, name: 'Jizzax shahri, Sharof Rashidov ko‘chasi 56', address: 'Sharof Rashidov ko‘chasi 56' },
    { id: 20, regionId: 10, name: 'Jizzax viloyati, Zomin shahri, Yangiobod ko‘chasi 78', address: 'Yangiobod ko‘chasi 78' },
    { id: 21, regionId: 11, name: 'Guliston shahri, Mustaqillik ko‘chasi 90', address: 'Mustaqillik ko‘chasi 90' },
    { id: 22, regionId: 11, name: 'Sirdaryo viloyati, Boyovut shahri, Navoiy ko‘chasi 12', address: 'Navoiy ko‘chasi 12' },
    { id: 23, regionId: 12, name: 'Navoiy shahri, Alisher Navoiy ko‘chasi 34', address: 'Alisher Navoiy ko‘chasi 34' },
    { id: 24, regionId: 12, name: 'Navoiy viloyati, Zarafshon shahri, Oltinko‘l ko‘chasi 56', address: 'Oltinko‘l ko‘chasi 56' },
    { id: 25, regionId: 13, name: 'Urganch shahri, Al-Xorazmiy ko‘chasi 78', address: 'Al-Xorazmiy ko‘chasi 78' },
    { id: 26, regionId: 13, name: 'Xorazm viloyati, Xiva shahri, Ichan Qalʼa ko‘chasi 90', address: 'Ichan Qalʼa ko‘chasi 90' },
    { id: 27, regionId: 14, name: 'Nukus shahri, A.Tinishbayev ko‘chasi 12', address: 'A.Tinishbayev ko‘chasi 12' },
    { id: 28, regionId: 14, name: 'Qoraqalpog‘iston, Moynaq shahri, Dengiz ko‘chasi 34', address: 'Dengiz ko‘chasi 34' }
  ];

  const filteredPickupLocations = pickupLocations.filter(loc => loc.regionId === regions.find(r => r.name === region)?.id);

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      if (formattedValue.length > 19) formattedValue = formattedValue.slice(0, 19);
    }
    if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d{0,2})/, '$1/$2');
      if (formattedValue.length > 5) formattedValue = formattedValue.slice(0, 5);
    }
    if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setCardDetails({ ...cardDetails, [name]: formattedValue });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    if (!customerInfo.fullName.trim()) {
      newErrors.fullName = t('enterFullName');
      isValid = false;
    }
    if (!customerInfo.phone.trim()) {
      newErrors.phone = t('enterPhone');
      isValid = false;
    } else if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[(]?[0-9]{2,3}[)]?[-\s\.]?[0-9]{3,4}[-\s\.]?[0-9]{4}$/im.test(customerInfo.phone) && !/^\+998[0-9]{9}$/.test(customerInfo.phone.replace(/\s/g, ''))) {
      newErrors.phone = t('invalidPhone');
      isValid = false;
    }

    if (deliveryMethod === 'delivery') {
      if (!region) {
        newErrors.region = t('selectRegion');
        isValid = false;
      }
      if (!address.trim()) {
        newErrors.address = t('enterAddress');
        isValid = false;
      }
    } else {
      if (!region) {
        newErrors.region = t('selectRegion');
        isValid = false;
      }
      if (!pickupLocation) {
        newErrors.pickupLocation = t('selectPickupLocation');
        isValid = false;
      }
    }

    if (paymentMethod === 'card') {
      if (cardDetails.cardNumber.replace(/\s/g, '').length !== 16) {
        newErrors.cardNumber = t('invalidCardNumber');
        isValid = false;
      }
      if (cardDetails.expiryDate.length !== 5) {
        newErrors.expiryDate = t('invalidExpiryDate');
        isValid = false;
      }
      if (cardDetails.cvv.length < 3) {
        newErrors.cvv = t('invalidCvv');
        isValid = false;
      }
      if (!cardDetails.cardHolder.trim()) {
        newErrors.cardHolder = t('enterCardHolder');
        isValid = false;
      }
    }

    setErrors(newErrors);
    
    if (!isValid) {
      const firstError = Object.values(newErrors)[0];
      if (firstError) {
        showNotification(firstError, 'error');
      }
    }
    
    return isValid;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;
    
    setIsProcessing(true);

    // Calculate delivery time (2 days from now)
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 2);
    deliveryDate.setHours(10, 0, 0, 0);

    setTimeout(() => {
      const orderData = {
        id: Date.now(),
        userId: user?.id || 'guest',
        userName: customerInfo.fullName,
        userEmail: customerInfo.email,
        userPhone: customerInfo.phone,
        userLoginMethod: user?.loginMethod || 'email',
        items: cart,
        subtotal: subtotalUSD,
        subtotalUZS: subtotalUZS,
        deliveryMethod: deliveryMethod,
        deliveryPrice: deliveryPrice,
        region: deliveryMethod === 'delivery' ? region : null,
        district: district || null,
        address: deliveryMethod === 'delivery' ? address : null,
        pickupLocation: deliveryMethod === 'pickup' ? pickupLocation : null,
        paymentMethod: paymentMethod,
        total: totalUSD,
        totalUZS: totalUZS,
        date: new Date().toISOString(),
        deliveryDate: deliveryDate.toISOString(),
        estimatedDelivery: '2 kun ichida',
        timeRemaining: 172800000, // 48 hours in milliseconds
        status: 'pending'
      };

      placeOrder(orderData);
      clearCart();
      setIsProcessing(false);
      setOrderPlaced(true);
      
      showNotification('✅ Buyurtmangiz muvaffaqiyatli qabul qilindi! 2 kun ichida yetkazib beriladi.', 'success');
    }, 500);
  };

  if (!isOpen) return null;

  if (orderPlaced) {
    return (
      <>
        <div className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm" onClick={onClose} />
        <div className="fixed inset-y-0 right-0 w-full md:w-[500px] lg:w-[600px] bg-white dark:bg-gray-800 shadow-2xl z-50 overflow-y-auto">
          <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-[#FFD700] to-emerald-500/20 rounded-full flex items-center justify-center mb-6">
              <FiCheckCircle className="text-5xl text-[#FFD700]" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Buyurtma qabul qilindi!
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              2 kun ichida yetkazib beriladi
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mb-6">
              <FiClock className="text-[#FFD700]" />
              <span>Yetkazib berish vaqti: 48 soat</span>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 rounded-xl font-semibold hover:from-[#FDB931] hover:to-emerald-600 transition"
            >
              Bosh sahifaga qaytish
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="fixed inset-y-0 right-0 w-full md:w-[500px] lg:w-[600px] bg-white dark:bg-gray-800 shadow-2xl z-50 overflow-y-auto">
        <div className="sticky top-0 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-xl transition">
                <FiArrowLeft className="text-2xl" />
              </button>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <FiShoppingBag />
                {t('checkout')}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-5">
            <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FiUser className="text-[#FFD700]" />
              {t('customerInfo')}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('fullName')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={customerInfo.fullName}
                  onChange={(e) => {
                    setCustomerInfo({ ...customerInfo, fullName: e.target.value });
                    if (errors.fullName) setErrors({ ...errors, fullName: '' });
                  }}
                  className={`w-full px-4 py-3 border rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white ${
                    errors.fullName ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'
                  }`}
                  placeholder={t('enterFullName')}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <FiAlertCircle size={12} /> {errors.fullName}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('phone')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => {
                    setCustomerInfo({ ...customerInfo, phone: e.target.value });
                    if (errors.phone) setErrors({ ...errors, phone: '' });
                  }}
                  className={`w-full px-4 py-3 border rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white ${
                    errors.phone ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'
                  }`}
                  placeholder="+998 90 123 45 67"
                />
                {errors.phone && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <FiAlertCircle size={12} /> {errors.phone}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('email')}
                </label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white"
                  placeholder="email@example.com"
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-5">
            <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FiTruck className="text-[#FFD700]" />
              {t('deliveryMethod')}
            </h3>
            
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                onClick={() => {
                  setDeliveryMethod('delivery');
                  setErrors({ ...errors, region: '', address: '', pickupLocation: '' });
                }}
                className={`p-4 rounded-xl border-2 transition ${deliveryMethod === 'delivery'
                  ? 'border-[#FFD700] bg-[#FFD700]/10'
                  : 'border-gray-200 dark:border-gray-600'
                }`}
              >
                <FiTruck className="mx-auto text-2xl mb-2 text-[#FFD700]" />
                <p className="font-medium text-sm">{t('delivery')}</p>
                <p className="text-xs text-gray-500">{DELIVERY_PRICE.toLocaleString()} so‘m</p>
              </button>
              <button
                onClick={() => {
                  setDeliveryMethod('pickup');
                  setErrors({ ...errors, address: '', pickupLocation: '' });
                }}
                className={`p-4 rounded-xl border-2 transition ${deliveryMethod === 'pickup'
                  ? 'border-[#FFD700] bg-[#FFD700]/10'
                  : 'border-gray-200 dark:border-gray-600'
                }`}
              >
                <FiHome className="mx-auto text-2xl mb-2 text-[#FFD700]" />
                <p className="font-medium text-sm">{t('pickup')}</p>
                <p className="text-xs text-gray-500">{t('free')}</p>
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {t('region')} <span className="text-red-500">*</span>
                </label>
                <select
                  value={region}
                  onChange={(e) => {
                    setRegion(e.target.value);
                    setPickupLocation('');
                    if (errors.region) setErrors({ ...errors, region: '' });
                  }}
                  className={`w-full px-4 py-3 border rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white ${
                    errors.region ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'
                  }`}
                >
                  <option value="">{t('selectRegion')}</option>
                  {regions.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
                </select>
                {errors.region && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <FiAlertCircle size={12} /> {errors.region}
                  </p>
                )}
              </div>

              {deliveryMethod === 'delivery' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('district')}
                    </label>
                    <input
                      type="text"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white"
                      placeholder={t('enterDistrict')}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('address')} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows="2"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address) setErrors({ ...errors, address: '' });
                      }}
                      className={`w-full px-4 py-3 border rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white ${
                        errors.address ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'
                      }`}
                      placeholder={t('enterAddress')}
                    />
                    {errors.address && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <FiAlertCircle size={12} /> {errors.address}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {!region ? (
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                      <p className="text-sm text-yellow-700 dark:text-yellow-400 flex items-center gap-2">
                        <FiMapPin /> {t('selectRegionFirst')}
                      </p>
                    </div>
                  ) : filteredPickupLocations.length === 0 ? (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border border-red-200 dark:border-red-800">
                      <p className="text-sm text-red-700 dark:text-red-400">{t('noPickupLocations')}</p>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        {t('pickupLocation')} <span className="text-red-500">*</span>
                      </label>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {filteredPickupLocations.map(loc => (
                          <button
                            key={loc.id}
                            onClick={() => {
                              setPickupLocation(loc.name);
                              if (errors.pickupLocation) setErrors({ ...errors, pickupLocation: '' });
                            }}
                            className={`w-full p-4 text-left rounded-xl border-2 transition ${
                              pickupLocation === loc.name
                                ? 'border-[#FFD700] bg-[#FFD700]/10'
                                : 'border-gray-200 dark:border-gray-600 hover:border-gray-400'
                            } ${errors.pickupLocation && !pickupLocation ? 'border-red-500' : ''}`}
                          >
                            <div className="flex items-start gap-3">
                              <FiMapPin className="text-[#FFD700] mt-1 flex-shrink-0" />
                              <div>
                                <p className="font-medium text-sm text-gray-800 dark:text-white">{loc.name}</p>
                                <p className="text-xs text-gray-500 mt-1">{loc.address}</p>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                      {errors.pickupLocation && (
                        <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                          <FiAlertCircle size={12} /> {errors.pickupLocation}
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-5">
            <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FiCreditCard className="text-[#FFD700]" />
              {t('paymentMethod')}
            </h3>
            
            <div className="grid grid-cols-2 gap-3 mb-5">
              <button
                onClick={() => { 
                  setPaymentMethod('cash'); 
                  setShowCardForm(false);
                  setErrors({ ...errors, cardNumber: '', expiryDate: '', cvv: '', cardHolder: '' });
                }}
                className={`p-4 rounded-xl border-2 transition ${paymentMethod === 'cash'
                  ? 'border-[#FFD700] bg-[#FFD700]/10'
                  : 'border-gray-200 dark:border-gray-600'
                }`}
              >
                <FiDollarSign className="mx-auto text-2xl mb-2 text-[#FFD700]" />
                <p className="font-medium text-sm">{t('cash')}</p>
              </button>
              <button
                onClick={() => { 
                  setPaymentMethod('card'); 
                  setShowCardForm(true);
                }}
                className={`p-4 rounded-xl border-2 transition ${paymentMethod === 'card'
                  ? 'border-[#FFD700] bg-[#FFD700]/10'
                  : 'border-gray-200 dark:border-gray-600'
                }`}
              >
                <FiCreditCard className="mx-auto text-2xl mb-2 text-[#FFD700]" />
                <p className="font-medium text-sm">{t('card')}</p>
              </button>
            </div>

            {showCardForm && (
              <div className="space-y-3 mt-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="relative">
                  <FiCreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="cardNumber"
                    value={cardDetails.cardNumber}
                    onChange={handleCardInputChange}
                    placeholder="1234 5678 9012 3456"
                    className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white ${
                      errors.cardNumber ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'
                    }`}
                    maxLength="19"
                  />
                  {errors.cardNumber && (
                    <p className="text-xs text-red-500 mt-1">{errors.cardNumber}</p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      name="expiryDate"
                      value={cardDetails.expiryDate}
                      onChange={handleCardInputChange}
                      placeholder="MM/YY"
                      className={`w-full px-4 py-3 border rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white ${
                        errors.expiryDate ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'
                      }`}
                      maxLength="5"
                    />
                    {errors.expiryDate && (
                      <p className="text-xs text-red-500 mt-1">{errors.expiryDate}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="text"
                      name="cvv"
                      value={cardDetails.cvv}
                      onChange={handleCardInputChange}
                      placeholder="CVV"
                      className={`w-full px-4 py-3 border rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white ${
                        errors.cvv ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'
                      }`}
                      maxLength="4"
                    />
                    {errors.cvv && (
                      <p className="text-xs text-red-500 mt-1">{errors.cvv}</p>
                    )}
                  </div>
                </div>
                <input
                  type="text"
                  name="cardHolder"
                  value={cardDetails.cardHolder}
                  onChange={handleCardInputChange}
                  placeholder={t('cardHolderName')}
                  className={`w-full px-4 py-3 border rounded-xl focus:border-[#FFD700] focus:outline-none dark:bg-gray-700 dark:text-white ${
                    errors.cardHolder ? 'border-red-500 bg-red-50 dark:bg-red-900/20' : 'border-gray-200 dark:border-gray-600'
                  }`}
                />
                {errors.cardHolder && (
                  <p className="text-xs text-red-500 mt-1">{errors.cardHolder}</p>
                )}
                <div className="flex gap-2 mt-2">
                  <img src="https://logos-world.net/wp-content/uploads/2020/06/Visa-Logo-2006.png" alt="Visa" className="h-8 object-contain" />
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPMEm-efiVHsW0NsLe3lZ7lixMo3vJhGhO0w&s" alt="Mastercard" className="h-8 object-contain" />
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvS5QSp5CipQu15N6qDsYFV14RgJVZ1qQ1gA&s" alt="Uzcard" className="h-8 object-contain" />
                  <img src="https://kdb.uz/storage/cards/October2021/jMrl5N5B9FAwoIwfSNtC.jpg" alt="Humo" className="h-8 object-contain" />
                </div>
              </div>
            )}
          </div>

          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-5">
            <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <FiPackage className="text-[#FFD700]" />
              {t('orderSummary')}
            </h3>
            
            <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm py-2 border-b border-gray-200 dark:border-gray-600">
                  <span className="text-gray-600 dark:text-gray-400">
                    {item.title} x {item.quantity || 1}
                  </span>
                  <span className="font-medium">${(item.price * (item.quantity || 1)).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-600 pt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">{t('subtotal')}</span>
                <span>${subtotalUSD.toFixed(2)} ({subtotalUZS.toLocaleString()} so‘m)</span>
              </div>
              {deliveryMethod === 'delivery' && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">{t('deliveryPrice')}</span>
                  <span>{DELIVERY_PRICE.toLocaleString()} so‘m</span>
                </div>
              )}
              <div className="border-t border-gray-200 dark:border-gray-600 pt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>{t('total')}</span>
                  <div className="text-right">
                    <span className="text-gray-800 dark:text-white">
                      ${totalUSD}
                    </span>
                    <p className="text-xs text-gray-500">{totalUZS.toLocaleString()} so‘m</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-[#FFD700]/10 rounded-xl border border-[#FFD700]/30">
              <div className="flex items-center gap-2 text-sm">
                <FiClock className="text-[#FFD700]" />
                <span className="text-gray-700 dark:text-gray-300">Yetkazib berish vaqti: <strong className="text-[#FFD700]">2 kun (48 soat)</strong></span>
              </div>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={isProcessing}
            className="w-full py-4 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 rounded-xl font-bold hover:from-[#FDB931] hover:to-emerald-600 transition transform hover:scale-105 flex items-center justify-center gap-2 shadow-xl disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin" />
                {t('processing')}
              </>
            ) : (
              <>
                <FiCheckCircle />
                {t('confirmOrder')}
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}