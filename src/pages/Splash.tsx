import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sprout } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();
  
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1.2, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
      >
        <div className="bg-green-600 p-8 rounded-full shadow-2xl shadow-green-200">
          <Sprout size={80} className="text-white" />
        </div>
        
        {/* Animated rice grain floating dots */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-4 bg-yellow-400 rounded-full"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 0], 
              scale: [0.5, 1, 0.5],
              y: [-20, -100 - (i * 20)],
              x: (i % 2 === 0 ? -40 : 40) * (Math.random() * 2)
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              delay: i * 0.3 
            }}
            style={{ 
              left: '50%', 
              top: '50%',
              transform: `rotate(${i * 60}deg)`
            }}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-center"
      >
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-2">
          Rice<span className="text-green-600">Hub</span>
        </h1>
        <p className="text-gray-500 font-medium tracking-wide">
          India’s Smart Rice Marketplace
        </p>
      </motion.div>

      <motion.div 
        className="mt-16 w-48 h-1.5 bg-gray-100 rounded-full overflow-hidden"
      >
        <motion.div 
          className="h-full bg-green-600"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.5, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}
