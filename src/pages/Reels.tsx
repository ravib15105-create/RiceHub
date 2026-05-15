import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Volume2, VolumeX, Grid } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ReelPlayer from '../components/ReelPlayer';
import { MOCK_PRODUCTS } from '../lib/mockData';

export default function Reels() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const index = Math.round(scrollRef.current.scrollTop / scrollRef.current.clientHeight);
      setActiveIndex(index);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-50 overflow-hidden flex flex-col">
      {/* Header Overlays */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-40">
        <button 
          onClick={() => navigate('/home')}
          className="text-white hover:bg-white/10 p-2 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex gap-6">
          <button className="text-gray-400 font-bold text-lg hover:text-white transition-colors">Following</button>
          <button className="text-white font-extrabold text-lg border-b-2 border-white pb-1">Rice Feed</button>
        </div>
        <button className="text-white hover:bg-white/10 p-2 rounded-full">
          <Grid size={24} />
        </button>
      </div>

      {/* Vertical Snap Container */}
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto snap-y snap-mandatory h-full no-scrollbar"
      >
        {/* Repeating mock products for infinite scroll effect */}
        {[...MOCK_PRODUCTS, ...MOCK_PRODUCTS, ...MOCK_PRODUCTS].map((product, i) => (
          <ReelPlayer 
            key={`${product.id}-${i}`} 
            product={product} 
            isActive={i === activeIndex} 
          />
        ))}
      </div>
    </div>
  );
}
