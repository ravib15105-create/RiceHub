import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function Brands() {
  const { t } = useTranslation();
  
  const brands = [
    { name: 'Heritage Rice', logo: '🌾' },
    { name: 'Pure Grain', logo: '🍚' },
    { name: 'Nature Choice', logo: '🌿' },
    { name: 'Royal Fields', logo: '👑' },
    { name: 'Golden Harvest', logo: '🌞' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-3xl font-black text-brand-charcoal tracking-tight uppercase">{t('home.featured_brands')}</h3>
          <div className="w-20 h-1 bg-brand-orange mx-auto mt-4"></div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-12 items-center opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
          {brands.map((brand, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-3"
            >
              <span className="text-4xl">{brand.logo}</span>
              <span className="text-xl font-black text-brand-charcoal uppercase tracking-tighter">{brand.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
