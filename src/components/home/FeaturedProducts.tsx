import { motion } from 'motion/react';
import { ShoppingCart, Heart, Star, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const products = [
  {
    id: '1',
    name: 'Royal Heritage Aged Basmati',
    brand: 'RiceHub Premium',
    price: 499,
    discountPrice: 399,
    weight: '5 KG',
    rating: 4.9,
    reviews: 1240,
    image: 'https://picsum.photos/seed/rice1/400/500',
    category: 'Basmati',
    isNew: true,
  },
  {
    id: '2',
    name: 'Signature Sona Masoori',
    brand: 'Stone Mill',
    price: 320,
    weight: '5 KG',
    rating: 4.7,
    reviews: 856,
    image: 'https://picsum.photos/seed/rice2/400/500',
    category: 'Sonamasoori',
    isNew: false,
  },
  {
    id: '3',
    name: 'Organic Brown Health Rice',
    brand: 'Earth Harvest',
    price: 280,
    discountPrice: 245,
    weight: '1 KG',
    rating: 4.8,
    reviews: 420,
    image: 'https://picsum.photos/seed/rice3/400/500',
    category: 'Brown Rice',
    isNew: false,
  },
  {
    id: '4',
    name: 'Low GI Diabetic Friendly',
    brand: 'NutriChoice',
    price: 180,
    weight: '1 KG',
    rating: 4.6,
    reviews: 156,
    image: 'https://picsum.photos/seed/rice4/400/500',
    category: 'Diabetic Rice',
    isNew: true,
  },
];

export default function FeaturedProducts() {
  const { t } = useTranslation();
  return (
    <section className="py-20 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h3 className="text-4xl font-black tracking-tighter text-brand-charcoal mb-2 uppercase">{t('home.best_selling')}</h3>
            <p className="text-sm text-brand-charcoal/50 uppercase tracking-widest font-bold">{t('home.best_selling_sub')}</p>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full border border-brand-charcoal/10 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors">
              &larr;
            </button>
            <button className="w-10 h-10 rounded-full border border-brand-charcoal/10 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors">
              &rarr;
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-white shadow-sm border border-brand-charcoal/5 mb-6 transition-all hover:shadow-premium">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {product.isNew && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-brand-orange text-white text-[9px] font-black uppercase tracking-widest rounded-full">
                    New Arrival
                  </div>
                )}
                
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-brand-charcoal hover:bg-brand-gold hover:text-white transition-colors"
                  >
                    <Heart size={18} />
                  </motion.button>
                </div>

                <div className="absolute bottom-6 left-0 right-0 px-6 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                  <button className="w-full py-3 bg-brand-charcoal text-white rounded-full font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-brand-orange transition-colors">
                    <Plus size={16} /> Add to Cart
                  </button>
                </div>
              </div>

              <div className="px-2">
                <div className="flex items-center gap-1 mb-1">
                  <Star size={12} className="fill-brand-gold text-brand-gold" />
                  <span className="text-[10px] font-black tracking-widest text-brand-charcoal/40 uppercase">{product.rating} ({product.reviews} reviews)</span>
                </div>
                <h4 className="text-lg font-black text-brand-charcoal tracking-tight group-hover:text-brand-orange transition-colors leading-tight mb-1">{product.name}</h4>
                <p className="text-[11px] font-bold text-brand-charcoal/40 uppercase tracking-wider mb-4">{product.brand} • {product.weight}</p>
                
                <div className="flex items-center gap-4">
                  {product.discountPrice ? (
                    <>
                      <span className="text-xl font-black text-brand-orange tracking-tighter">₹{product.discountPrice}</span>
                      <span className="text-sm font-medium text-brand-charcoal/30 line-through">₹{product.price}</span>
                    </>
                  ) : (
                    <span className="text-xl font-black text-brand-charcoal tracking-tighter">₹{product.price}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
