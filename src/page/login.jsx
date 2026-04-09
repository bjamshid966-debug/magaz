import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MyContext } from '../context/MyContext';
import { FiMail, FiLock, FiUser, FiPhone, FiCheckSquare, FiSquare } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

export default function Login() {
  const navigate = useNavigate();
  const { loginUser, registerUser, showNotification } = useContext(MyContext);
  const [isLogin, setIsLogin] = useState(true);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '', name: '', phone: '' });
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoaded, setGoogleLoaded] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem('remembered_email');
    const savedPassword = localStorage.getItem('remembered_password');
    if (savedEmail && savedPassword) {
      setFormData(prev => ({ ...prev, email: savedEmail, password: savedPassword }));
      setRememberMe(true);
    }
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => setGoogleLoaded(true);
    document.body.appendChild(script);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setServerError('');

    if (formData.email.toLowerCase().trim() === 'admin' && formData.password === '1234') {
      try {
        if (rememberMe) {
          localStorage.setItem('remembered_email', 'admin');
          localStorage.setItem('remembered_password', '1234');
          localStorage.setItem('remember_me', 'true');
        } else {
          localStorage.removeItem('remembered_email');
          localStorage.removeItem('remembered_password');
          localStorage.removeItem('remember_me');
        }
        const adminUser = {
          id: 'admin_001', name: 'Administrator', email: 'admin@salom.uz',
          role: 'admin', isAdmin: true, loginMethod: 'admin',
          avatar: 'https://i.pravatar.cc/150?u=admin',
          createdAt: new Date().toISOString(), status: 'active'
        };
        localStorage.setItem('user', JSON.stringify(adminUser));
        localStorage.setItem('isAdmin', 'true');
        await loginUser('admin', '1234', adminUser, rememberMe);
        showNotification('✅ Admin panelga xush kelibsiz!', 'success');
        setTimeout(() => navigate('/admin'), 500);
      } catch (error) {
        setServerError('Admin kirishda xatolik: ' + error.message);
      } finally {
        setLoading(false);
      }
      return;
    }

    if (isLogin) {
      const result = await loginUser(formData.email, formData.password, null, rememberMe);
      if (result.success) navigate(result.isAdmin ? '/admin' : '/');
      else setServerError(result.message || 'Login xatosi');
    } else {
      const result = await registerUser({ name: formData.name, email: formData.email, phone: formData.phone, password: formData.password, loginMethod: 'email' }, rememberMe);
      if (result.success) {
        showNotification('✅ Ro\'yxatdan o\'tdingiz! Endi tizimga kirishingiz mumkin.', 'success');
        setIsLogin(true);
        setFormData({ email: '', password: '', name: '', phone: '' });
      } else setServerError(result.message || 'Ro\'yxatdan o\'tishda xatolik');
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    if (!window.google || !googleLoaded) {
      showNotification('Google yuklanmoqda, qayta urinib ko\'ring', 'error');
      return;
    }
    const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'email profile',
      callback: async (response) => {
        if (response.error) { setServerError('Google bilan ulanishda xatolik'); return; }
        try {
          const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${response.access_token}` }
          });
          const userInfo = await userInfoRes.json();
          const googleUser = {
            name: userInfo.name, email: userInfo.email, picture: userInfo.picture,
            loginMethod: 'google', id: userInfo.sub, createdAt: new Date().toISOString(),
            status: 'active', role: 'user', isAdmin: false
          };
          const result = await loginUser('', '', googleUser, rememberMe);
          if (result.success) navigate('/');
          else setServerError(result.message);
        } catch (err) { setServerError('Google ma\'lumotlarini olishda xatolik'); }
      },
    });
    client.requestAccessToken();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] flex items-center justify-center px-4 py-8">
      <div className="relative w-full max-w-sm">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-2xl blur-2xl opacity-20"></div>
        <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-xl flex items-center justify-center text-2xl animate-bounce">
              <span className="text-gray-900 text-3xl">📚</span>
            </div>
            <h2 className="text-xl font-bold text-white mb-1">{isLogin ? 'Kirish' : "Ro'yxatdan o'tish"}</h2>
            <p className="text-xs text-white/50">{isLogin ? 'Hisobingizga kiring' : 'Yangi hisob yarating'}</p>
          </div>

          {serverError && <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-xs animate-shake">⚠️ {serverError}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div><label className="block text-xs font-medium text-white/80 mb-1">Ism</label>
                  <div className="relative group"><div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-xl blur opacity-0 group-focus-within:opacity-30"></div>
                    <div className="relative"><FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" />
                      <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#FFD700]" placeholder="Ismingiz" required />
                    </div>
                  </div>
                </div>
                <div><label className="block text-xs font-medium text-white/80 mb-1">Telefon</label>
                  <div className="relative group"><div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-xl blur opacity-0 group-focus-within:opacity-30"></div>
                    <div className="relative"><FiPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" />
                      <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#FFD700]" placeholder="+998 90 123 45 67" />
                    </div>
                  </div>
                </div>
              </>
            )}

            <div><label className="block text-xs font-medium text-white/80 mb-1">{isLogin ? 'Email yoki login' : 'Email'}</label>
              <div className="relative group"><div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-xl blur opacity-0 group-focus-within:opacity-30"></div>
                <div className="relative"><FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" />
                  <input type={isLogin ? "text" : "email"} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#FFD700]" placeholder={isLogin ? "admin yoki email@example.com" : "email@example.com"} required />
                </div>
              </div>
            </div>

            <div><label className="block text-xs font-medium text-white/80 mb-1">Parol</label>
              <div className="relative group"><div className="absolute -inset-0.5 bg-gradient-to-r from-[#FFD700] to-emerald-500 rounded-xl blur opacity-0 group-focus-within:opacity-30"></div>
                <div className="relative"><FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40" />
                  <input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 text-sm focus:outline-none focus:border-[#FFD700]" placeholder="••••••••" required />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <button type="button" onClick={() => setRememberMe(!rememberMe)}>
                  {rememberMe ? <FiCheckSquare className="text-[#FFD700] text-lg" /> : <FiSquare className="text-white/60 group-hover:text-[#FFD700] text-lg" />}
                </button>
                <span className="text-xs text-white/70">Eslab qolish</span>
              </label>
              {isLogin && <button type="button" className="text-xs text-[#FFD700]/70 hover:text-[#FFD700]" onClick={() => showNotification('Parolni tiklash xizmati tez kunda!', 'info')}>Parolni unutdingiz?</button>}
            </div>

            <button type="submit" disabled={loading} className="w-full py-3 bg-gradient-to-r from-[#FFD700] to-emerald-500 text-gray-900 rounded-lg font-semibold text-sm transition transform hover:scale-105 disabled:opacity-50 shadow-lg">
              {loading ? <div className="flex items-center justify-center gap-2"><div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>Yuklanmoqda...</div> : (isLogin ? 'Kirish' : "Ro'yxatdan o'tish")}
            </button>
          </form>

          <div className="relative my-5"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/20"></div></div>
            <div className="relative flex justify-center text-xs"><span className="px-2 bg-transparent text-white/40">yoki</span></div>
          </div>

          <button onClick={handleGoogleLogin} className="w-full py-2.5 bg-white/10 border border-white/20 rounded-lg text-white text-sm font-medium hover:bg-white/20 transition flex items-center justify-center gap-2 group">
            <FcGoogle className="text-xl group-hover:scale-110 transition" /> Google orqali kirish
          </button>

          <div className="mt-5 text-center">
            <button type="button" onClick={() => { setIsLogin(!isLogin); setServerError(''); }} className="text-xs text-white/50 hover:text-[#FFD700] transition">
              {isLogin ? "Hisobingiz yo'qmi? Ro'yxatdan o'ting" : "Hisobingiz bormi? Kirish"}
            </button>
          </div>

          <div className="mt-4 pt-4 border-t border-white/10 text-center text-[10px] text-white/30">
            <p>🔑 Demo Admin Credentials:</p>
            <p className="mt-1">Email: <span className="text-[#FFD700] font-semibold">admin</span></p>
            <p>Parol: <span className="text-[#FFD700] font-semibold">1234</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}