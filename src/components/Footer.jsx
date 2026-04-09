import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-800 text-white mt-8 py-8">
      <div className="px-4">
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-sm font-bold mb-3 flex items-center gap-1">
              <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
              {t('company')}
            </h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-slate-400 text-xs hover:text-white">{t('about')}</Link></li>
              <li><Link to=   "/blog" className="text-slate-400 text-xs hover:text-white">{t('blog')}</Link></li>
              <li><Link to="/partners" className="text-slate-400 text-xs hover:text-white">{t('partners')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-3 flex items-center gap-1">
              <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
              {t('categories')}
            </h3>
            <ul className="space-y-2">
              <li><Link to="/category/shonen" className="text-slate-400 text-xs hover:text-white">Shonen</Link></li>
              <li><Link to="/category/shojo" className="text-slate-400 text-xs hover:text-white">Shojo</Link></li>
              <li><Link to="/category/seinen" className="text-slate-400 text-xs hover:text-white">Seinen</Link></li>
              <li><Link to="/category/isekai" className="text-slate-400 text-xs hover:text-white">Isekai</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-3 flex items-center gap-1">
              <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
              {t('help')}
            </h3>
            <ul className="space-y-2">
              <li><Link to="/help" className="text-slate-400 text-xs hover:text-white">{t('help')}</Link></li>
              <li><Link to="/faq" className="text-slate-400 text-xs hover:text-white">{t('faq')}</Link></li>
              <li><Link to="/privacy" className="text-slate-400 text-xs hover:text-white">{t('privacy')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold mb-3 flex items-center gap-1">
              <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
              {t('contact')}
            </h3>
            <ul className="space-y-2">
              <li className="text-slate-400 text-xs">{t('address')}</li>
              <li className="text-slate-400 text-xs">+998 90 123 45 67</li>
              <li className="text-slate-400 text-xs">info@salom.uz</li>
            </ul>
          </div>
        </div>

        <div className="text-center pt-4 border-t border-slate-800">
          <div className="flex items-center justify-center gap-2 mb-2">
            <img 
              src="https://e7.pngegg.com/pngimages/779/61/png-clipart-logo-idea-cute-eagle-leaf-logo-thumbnail.png" 
              alt="Logo" 
              className="w-6 h-6 object-contain"
            />
            <span className="text-sm font-medium text-slate-400">Salam Store</span>
          </div>
          <p className="text-slate-600 text-[10px] mt-1">
            by @dd_loz
          </p>
        </div>
      </div>
    </footer>
  );
}