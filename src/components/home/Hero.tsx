import { motion } from 'motion/react';
import { ShoppingBag, ArrowRight, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-brand-charcoal pt-20">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-orange rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-brand-gold rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 w-full grid lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6">
            <span className="flex h-2 w-2 rounded-full bg-brand-gold animate-pulse"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">
              {t('hero.badge')}
            </span>
          </div>

          <h2 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8 font-montserrat">
            {t('hero.title_1')} <br />
            <span className="text-transparent bg-clip-text gold-gradient italic">{t('hero.title_2')}</span> <br />
            {t('hero.title_3')}
          </h2>

          <p className="text-lg text-white/60 max-w-md mb-10 font-light leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-brand-orange text-white font-bold rounded-full flex items-center gap-2 hover:shadow-premium transition-shadow group"
            >
              {t('hero.shop_now')} <ShoppingBag size={20} className="group-hover:rotate-12 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 text-white/80 border border-white/10 font-bold rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              {t('hero.learn_more')} <ArrowRight size={18} />
            </motion.button>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-8">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-charcoal overflow-hidden ring-1 ring-white/10">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="User" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-xs text-white/40 uppercase tracking-widest font-bold">{t('hero.trusted_by')}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
           animate={{ opacity: 1, scale: 1, rotate: 0 }}
           transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
           className="relative"
        >
          <div className="relative aspect-square w-full max-w-lg mx-auto">
            <div className="absolute inset-0 bg-brand-orange/20 rounded-full blur-3xl animate-pulse"></div>
            <img 
              src="https://picsum.photos/seed/rice/800/800" 
              alt="Premium Rice" 
              className="relative w-full h-full object-cover rounded-3xl shadow-2xl animate-float border-4 border-white/5"
              referrerPolicy="no-referrer"
            />
            {/* Floating Badges */}
            <motion.div 
               animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="absolute -top-6 -right-6 glass-dark p-4 rounded-2xl shadow-premium z-20"
            >
              <p className="text-[10px] font-black uppercase text-brand-gold tracking-widest mb-1">{t('hero.authentic')}</p>
              <p className="text-white font-bold">{t('hero.aged_24')}</p>
            </motion.div>

            <motion.div 
               animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
               transition={{ duration: 5, repeat: Infinity }}
               className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-premium z-20"
            >
              <div className="flex items-center gap-2 mb-1">
                 <div className="w-2 h-2 bg-brand-orange rounded-full animate-ping"></div>
                 <p className="text-[10px] font-black uppercase text-brand-orange tracking-widest">{t('hero.fast_delivery')}</p>
              </div>
              <p className="font-bold text-brand-charcoal">{t('hero.within_6_hours')}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
