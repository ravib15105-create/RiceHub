import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: t('home.q1'), a: t('home.a1') },
    { q: t('home.q2'), a: t('home.a2') },
    { q: t('home.q3'), a: t('home.a3') },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-black text-brand-charcoal tracking-tight uppercase mb-4">{t('home.faq')}</h3>
          <p className="text-sm font-bold text-brand-charcoal/40 uppercase tracking-widest leading-loose">{t('home.faq_sub')}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-brand-charcoal/5 rounded-3xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-brand-bg transition-colors"
              >
                <span className="font-black text-brand-charcoal uppercase tracking-widest text-sm">{faq.q}</span>
                {openIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-brand-charcoal/60 leading-relaxed font-medium">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
