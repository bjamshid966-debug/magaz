import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { FiMail, FiLock, FiUser, FiPhone } from 'react-icons/fi';

export default function Login() {
  const navigate = useNavigate();
  const { loginUser, registerUser, showNotification } = useContext(MyContext);
  
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setServerError('');

    if (isLogin) {
      const result = await loginUser(formData.email, formData.password);
      if (result.success) {
        if (result.isAdmin) {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setServerError(result.message);
      }
    } else {
      const result = await registerUser({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        loginMethod: 'email'
      });
      if (result.success) {
        navigate('/');
      } else {
        setServerError(result.message);
      }
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-8">
      <div className="relative w-full max-w-sm">
        <div className="absolute inset-0 bg-linear-to-r from-purple-600 to-pink-600 rounded-2xl blur-2xl opacity-20"></div>
        
        <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-2xl animate-bounce">
            </div>
            <h2 className="text-xl font-bold text-white mb-1">
              {isLogin ? 'Kirish' : 'Ro\'yxatdan o\'tish'}
            </h2>
          </div>

          {serverError && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-xs animate-shake">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-xs font-medium text-white/80 mb-1">Ism</label>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-linear-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                    <div className="relative">
                      <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 text-sm" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 text-sm focus:outline-none"
                        placeholder="Ismingiz"
                        required
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/80 mb-1">Telefon</label>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-linear-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                    <div className="relative">
                      <FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 text-sm" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 text-sm focus:outline-none"
                        placeholder="+998 90 123 45 67"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-white/80 mb-1">Email yoki Login</label>
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-linear-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 text-sm" />
                  <input
                    type="text"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 text-sm focus:outline-none"
                    placeholder={isLogin ? "admin yoki email" : "email@example.com"}
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/80 mb-1">Parol</label>
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-linear-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-0 group-focus-within:opacity-30 transition"></div>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 text-sm" />
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 text-sm focus:outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold text-sm transition transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Yuklanmoqda...
                </div>
              ) : (isLogin ? 'Kirish' : 'Ro\'yxatdan o\'tish')}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setServerError('');
              }}
              className="text-white/60 text-xs hover:text-white transition"
            >
              {isLogin ? 'Hisobingiz yo\'qmi? Ro\'yxatdan o\'tish' : 'Hisobingiz bormi? Kirish'}
            </button>
          </div>

          {isLogin && (
            <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
              <p className="text-xs text-center text-white/60">
                <span className="font-bold text-purple-400">Admin:</span> admin / 1
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}