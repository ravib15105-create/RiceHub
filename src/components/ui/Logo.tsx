import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const textClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-5xl'
  };

  return (
    <div className={cn("flex items-center gap-3 group cursor-pointer", className)}>
      <motion.div 
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "bg-brand-orange rounded-[30%] flex items-center justify-center shadow-premium relative overflow-hidden",
          sizeClasses[size]
        )}
      >
        {/* Abstract Rice Grain SVG */}
        <svg 
          viewBox="0 0 24 24" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-[60%] h-[60%] text-white relative z-10"
        >
          <path 
            d="M12 3C12 3 6 8 6 13C6 18 10 21 12 21C14 21 18 18 18 13C18 8 12 3 12 3Z" 
            fill="currentColor" 
            fillOpacity="0.2"
          />
          <path 
            d="M12 4C12 4 7 9 7 13.5C7 18 10.5 20.5 12 20.5C13.5 20.5 17 18 17 13.5C17 9 12 4 12 4Z" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round"
          />
          <path 
            d="M12 7V17" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            strokeDasharray="1 3"
          />
        </svg>
        
        {/* Decorative Gold Accent */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-brand-gold/20 blur-xl rounded-full" />
      </motion.div>

      {showText && (
        <h1 className={cn(
          "font-black tracking-tighter text-brand-charcoal font-montserrat transition-colors group-hover:text-brand-orange",
          textClasses[size]
        )}>
          Rice<span className="text-brand-orange">Hub</span>
        </h1>
      )}
    </div>
  );
}
