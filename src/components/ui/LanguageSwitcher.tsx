import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLng = i18n.language === 'en' ? 'te' : 'en';
    i18n.changeLanguage(nextLng);
  };

  return (
    <button 
      onClick={toggleLanguage}
      className={cn(
        "flex items-center gap-2 px-3 py-1.5 rounded-xl border-2 transition-all active:scale-95",
        i18n.language === 'te' 
          ? "border-brand-orange bg-brand-orange text-white" 
          : "border-brand-charcoal/10 bg-white text-brand-charcoal hover:border-brand-orange/30"
      )}
    >
      <Languages size={16} />
      <span className="text-[10px] font-black uppercase tracking-widest">
        {i18n.language === 'en' ? 'తెలుగు' : 'English'}
      </span>
    </button>
  );
}
