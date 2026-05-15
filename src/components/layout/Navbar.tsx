import { Link } from 'react-router-dom';
import { Search, Bell, MapPin, Grid, ShoppingCart, User, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import Logo from '../ui/Logo';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../ui/LanguageSwitcher';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 w-full z-50 transition-all duration-300">
      {/* Top Banner */}
      <div className="bg-brand-orange py-2 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-white/80">
          <div className="flex gap-6">
            <p>{t('nav.marketplace')}</p>
            <p className="text-brand-gold">{t('nav.free_delivery')}</p>
          </div>
          <div className="flex gap-4">
            <p className="cursor-pointer hover:text-white transition-colors">{t('nav.become_seller')}</p>
            <p className="cursor-pointer hover:text-white transition-colors">{t('nav.track_order')}</p>
          </div>
        </div>
      </div>

      <nav className="glass border-b border-brand-charcoal/5 px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
             <Link to="/">
                <Logo />
             </Link>

             {/* Location Selector */}
             <div className="hidden lg:flex items-center gap-2 bg-brand-charcoal/5 px-4 py-2 rounded-2xl border border-brand-charcoal/5 hover:bg-brand-charcoal/10 transition-colors cursor-pointer">
                <MapPin size={16} className="text-brand-orange" />
                <div className="text-left">
                   <p className="text-[8px] font-black text-brand-charcoal/40 uppercase tracking-widest leading-none">{t('nav.deliver_to')}</p>
                   <p className="text-[11px] font-bold text-brand-charcoal leading-none mt-1">{t('nav.hyderabad')}</p>
                </div>
             </div>
          </div>

          <div className="flex-1 max-w-xl mx-8 hidden lg:block">
             <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-charcoal/30 group-focus-within:text-brand-orange transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder={t('nav.search_placeholder')}
                  className="w-full bg-brand-charcoal/5 border-none rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-brand-orange/10 transition-all outline-none text-sm font-medium"
                />
             </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 text-brand-charcoal">
             <div className="hidden sm:block">
                <LanguageSwitcher />
             </div>

             <button className="p-3 hover:bg-brand-charcoal/5 rounded-2xl transition-colors hidden sm:block">
                <Search size={22} className="lg:hidden" />
                <div className="hidden lg:flex flex-col items-start">
                   <p className="text-[10px] font-black uppercase tracking-widest text-brand-charcoal/40">{t('nav.account')}</p>
                   <p className="text-xs font-black">{t('nav.login_signup')}</p>
                </div>
             </button>
             
             <div className="relative p-3 hover:bg-brand-charcoal/5 rounded-2xl transition-colors cursor-pointer">
                <ShoppingCart size={24} />
                <span className="absolute top-2 right-2 w-5 h-5 bg-black text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-white">2</span>
             </div>

             <button className="lg:hidden p-3 hover:bg-brand-charcoal/5 rounded-2xl transition-colors">
                <Menu size={24} />
             </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
