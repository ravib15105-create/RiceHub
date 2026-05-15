import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Newsletter() {
  const { t } = useTranslation();

  return (
    <section className="py-24 bg-brand-charcoal overflow-hidden text-center">
      <div className="max-w-4xl mx-auto px-4 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-brand-orange/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10">
          <h3 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase mb-6">Join the RiceHub Inner Circle</h3>
          <p className="text-white/50 mb-10 max-w-xl mx-auto font-medium">
            Get exclusive farm-to-table updates, early access to premium harvests, and special subscriber-only offers.
          </p>

          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address"
              className="flex-1 bg-white/5 border border-white/10 rounded-full py-4 px-8 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all font-bold"
            />
            <button className="bg-brand-orange text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:scale-105 transition-transform active:scale-95">
              Subscribe <Send size={16} />
            </button>
          </form>
          
          <p className="mt-8 text-[10px] text-white/20 uppercase tracking-widest font-black">No spam. Only high-quality grains.</p>
        </div>
      </div>
    </section>
  );
}
