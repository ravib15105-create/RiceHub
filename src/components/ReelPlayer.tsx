import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, ShoppingBag, Verified, MoreVertical } from 'lucide-react';
import { RiceProduct } from '../types';

interface ReelPlayerProps {
  product: RiceProduct;
  isActive: boolean;
  key?: string;
}

export default function ReelPlayer({ product, isActive }: ReelPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [liked, setLiked] = useState(false);
  const [showHeartAnim, setShowHeartAnim] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      if (isActive) {
        videoRef.current.play().catch(e => console.log('Video play blocked', e));
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isActive]);

  const handleDoubleTap = () => {
    setLiked(true);
    setShowHeartAnim(true);
    setTimeout(() => setShowHeartAnim(false), 1000);
  };

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center snap-start" onDoubleClick={handleDoubleTap}>
      <video
        ref={videoRef}
        src={product.videoUrl || 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'}
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      {/* Interactions Sidebar */}
      <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6 z-20">
        <div className="flex flex-col items-center gap-1">
          <button 
            onClick={() => setLiked(!liked)}
            className="bg-white/10 backdrop-blur-md p-3 rounded-full hover:scale-110 transition-transform"
          >
            <Heart className={liked ? "text-red-500 fill-current" : "text-white"} size={26} />
          </button>
          <span className="text-white text-xs font-bold shadow-sm">1.2k</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="bg-white/10 backdrop-blur-md p-3 rounded-full hover:scale-110 transition-transform">
            <MessageCircle className="text-white" size={26} />
          </button>
          <span className="text-white text-xs font-bold shadow-sm">84</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <button className="bg-white/10 backdrop-blur-md p-3 rounded-full hover:scale-110 transition-transform">
            <Share2 className="text-white" size={26} />
          </button>
          <span className="text-white text-xs font-bold shadow-sm">Share</span>
        </div>

        <button className="bg-white/10 backdrop-blur-md p-3 rounded-full">
          <MoreVertical className="text-white" size={26} />
        </button>
      </div>

      {/* Info Bottom Bar */}
      <div className="absolute bottom-6 left-4 right-20 z-20">
        <div className="flex items-center gap-2 mb-3">
          <img 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${product.vendorId}`} 
            className="w-10 h-10 rounded-full border-2 border-green-600 bg-white"
            alt="Seller"
          />
          <div>
            <h3 className="text-white font-bold text-sm flex items-center gap-1">
              {product.brand} <Verified size={14} className="text-blue-400" />
            </h3>
            <p className="text-gray-300 text-xs font-medium tracking-wide italic">@{product.brand.toLowerCase().replace(/\s/g, '_')}</p>
          </div>
          <button className="ml-2 bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-green-700 transition-colors shadow-lg shadow-green-600/40">
            Follow
          </button>
        </div>

        <p className="text-white text-sm line-clamp-2 leading-relaxed mb-4">
          Experience the finest {product.category} directly from the fields of South India. 
          Bulk orders available for next-day dispatch! #RiceHub #PremiumFood
        </p>

        {/* Buy Now Floating Card */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-white/10 backdrop-blur-xl border border-white/20 p-3 rounded-2xl flex items-center gap-4 group cursor-pointer"
        >
          <div className="bg-white rounded-xl overflow-hidden w-12 h-12 flex-shrink-0">
            <img src={product.images[0]} className="w-full h-full object-cover" alt="Product" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-bold truncate">{product.name}</p>
            <p className="text-green-400 text-xs font-bold">₹{product.variants[0]?.price}/q</p>
          </div>
          <button className="bg-white text-black p-2 rounded-xl group-hover:bg-green-600 group-hover:text-white transition-all shadow-lg">
            <ShoppingBag size={18} />
          </button>
        </motion.div>
      </div>

      {/* Heart Pop Animation */}
      <AnimatePresence>
        {showHeartAnim && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute z-50 pointer-events-none"
          >
            <Heart className="text-red-500 fill-current" size={100} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
