import { Link, useLocation } from 'react-router-dom';
import { Home, PlayCircle, Search, MessageCircle, User, PlusSquare } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function BottomNav() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigateItems = [
    { icon: Home, label: t('bottom_nav.home'), path: '/' },
    { icon: PlayCircle, label: t('bottom_nav.reels'), path: '/reels' },
    { icon: PlusSquare, label: t('bottom_nav.post'), path: '/upload', center: true },
    { icon: MessageCircle, label: t('bottom_nav.chat'), path: '/chat' },
    { icon: User, label: t('bottom_nav.profile'), path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/90 backdrop-blur-xl border border-gray-100 rounded-[28px] shadow-premium z-50 px-4 py-2 flex items-center justify-between ring-1 ring-black/[0.03]">
      {navigateItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;
        
        return (
          <Link 
            key={item.path} 
            to={item.path}
            className="flex flex-col items-center justify-center p-2 relative group"
          >
            {item.center ? (
              <div className="bg-brand-gold p-3 rounded-2xl -mt-10 shadow-lg shadow-brand-gold/30 group-hover:bg-brand-gold/90 transition-all active:scale-95 border-4 border-white">
                <Icon size={24} className="text-white" />
              </div>
            ) : (
              <>
                <Icon 
                   size={22} 
                   className={cn(
                     "transition-all duration-300", 
                     isActive ? "text-brand-orange scale-110" : "text-gray-400 group-hover:text-gray-600"
                   )} 
                />
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute -top-1 w-1.5 h-1.5 bg-brand-orange rounded-full shadow-[0_0_8px_rgba(234,88,12,0.5)]"
                  />
                )}
              </>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
