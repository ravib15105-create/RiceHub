import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function Categories() {
  const { t } = useTranslation();

  const categories = [
    { name: t('categories.premium_aged'), icon: '🏺', color: '#B8860B' },
    { name: t('categories.basmati'), icon: '🌾', color: '#D4AF37' },
    { name: t('categories.diabetic'), icon: '🥗', color: '#4682B4' },
    { name: t('categories.diet'), icon: '⚖️', color: '#9ACD32' },
    { name: t('categories.jsr'), icon: '🌾', color: '#D4AF37' },
    { name: t('categories.sona_masoori'), icon: '🥘', color: '#5A5A40' },
    { name: t('categories.rnr'), icon: '💎', color: '#4B0082' },
    { name: t('categories.hmt'), icon: '🍚', color: '#1E4D2B' },
    { name: t('categories.brown'), icon: '🟤', color: '#8B4513' },
    { name: t('categories.organic'), icon: '🌿', color: '#2E8B57' },
    { name: t('categories.steam'), icon: '💨', color: '#708090' },
    { name: t('categories.single_polish'), icon: '✨', color: '#FFD700' },
    { name: t('categories.jsr_kolam'), icon: '🌟', color: '#DAA520' },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-[1px] bg-brand-gold"></span>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-gold">{t('categories.discover')}</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-brand-charcoal tracking-tight">{t('categories.shop_by')}</h3>
          </div>
          <button className="text-sm font-black uppercase tracking-widest text-brand-orange border-b-2 border-brand-orange/20 hover:border-brand-orange transition-all pb-1">
            {t('categories.view_all')}
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="flex flex-col items-center p-6 rounded-3xl bg-brand-cream border border-gray-100 hover:shadow-premium transition-all cursor-pointer group"
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${cat.color}15`, color: cat.color }}
              >
                {cat.icon}
              </div>
              <span className="text-[11px] font-black uppercase tracking-widest text-center text-brand-charcoal/60 group-hover:text-brand-orange transition-colors">
                {cat.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
