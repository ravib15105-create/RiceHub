import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Ticket, Copy } from 'lucide-react';

export default function Offers() {
  const { t } = useTranslation();
  
  const offers = [
    { code: 'RICEHUB50', discount: '50% OFF', desc: 'On your first order above ₹500' },
    { code: 'AGED20', discount: '20% OFF', desc: 'Exclusive on Premium Aged Rice' },
    { code: 'FREESHIP', discount: 'FREE SHIPPING', desc: 'On all orders above ₹2500' },
  ];

  return (
    <section className="py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-12 h-[1px] bg-brand-orange"></span>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-brand-orange">Special Deals</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-brand-charcoal tracking-tight uppercase">{t('home.offers_coupons')}</h3>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] border-2 border-dashed border-brand-orange/20 relative overflow-hidden group hover:border-brand-orange transition-colors"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Ticket size={80} className="-rotate-12" />
              </div>
              
              <span className="text-brand-orange font-black text-3xl mb-2 block">{offer.discount}</span>
              <p className="text-brand-charcoal/60 font-bold text-sm mb-8 uppercase tracking-widest leading-snug">{offer.desc}</p>
              
              <div className="flex items-center justify-between bg-brand-bg px-4 py-3 rounded-2xl border border-brand-charcoal/5">
                <span className="font-black text-brand-charcoal tracking-[0.2em]">{offer.code}</span>
                <button 
                  className="text-brand-orange hover:scale-110 transition-transform"
                  onClick={() => navigator.clipboard.writeText(offer.code)}
                >
                  <Copy size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
