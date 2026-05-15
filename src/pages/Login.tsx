import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sprout, LogIn, Mail, Smartphone, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleLogin = () => {
    // In a real app, we'd trigger OTP here. 
    // Navigating directly for demo purposes.
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center p-6 sm:p-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[40px] shadow-premium p-10 pt-14 relative overflow-hidden"
      >
        {/* Background Accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-green to-brand-gold" />
        
        <div className="flex flex-col items-center mb-12">
          <div className="bg-brand-green p-4 rounded-2xl mb-6 shadow-lg shadow-brand-green/20">
            <Sprout size={42} className="text-white" />
          </div>
          <h2 className="text-4xl font-black text-brand-text text-center tracking-tighter">Growth Awaits.</h2>
          <p className="text-gray-400 text-xs mt-2 uppercase font-black tracking-widest">India's Smart Rice Marketplace</p>
        </div>

        {/* Role Selector - Theme Refined */}
        <div className="flex p-1.5 bg-brand-bg rounded-2xl mb-10 border border-brand-green/5">
          <button
            onClick={() => setRole('buyer')}
            className={cn(
              "flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all",
              role === 'buyer' ? "bg-white text-brand-green shadow-premium" : "text-gray-400 hover:text-gray-600"
            )}
          >
            Sourcing Hub
          </button>
          <button
            onClick={() => setRole('seller')}
            className={cn(
              "flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all",
              role === 'seller' ? "bg-white text-brand-green shadow-premium" : "text-gray-400 hover:text-gray-600"
            )}
          >
            Selling Hub
          </button>
        </div>

        <div className="space-y-6">
          <div className="relative group">
            <Smartphone size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-green transition-colors" />
            <input 
              type="tel"
              placeholder="Enter Mobile Number"
              className="w-full bg-brand-bg border border-gray-100 rounded-[20px] py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-brand-green/10 focus:border-brand-green transition-all font-bold text-sm tracking-wide text-brand-text"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
          </div>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogin}
            className="w-full bg-brand-green text-white font-black uppercase tracking-widest text-xs py-5 rounded-[20px] shadow-premium flex items-center justify-center gap-3 group transition-all"
          >
            Authenticate Access
            <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
          </motion.button>

          <div className="relative py-6 flex items-center">
            <div className="flex-grow border-t border-gray-100"></div>
            <span className="flex-shrink mx-6 text-gray-300 text-[10px] font-black uppercase tracking-[0.2em]">Partner Portals</span>
            <div className="flex-grow border-t border-gray-100"></div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button className="flex items-center justify-center gap-3 bg-white border-2 border-brand-green/10 py-4 rounded-[20px] hover:bg-brand-green/5 transition-all font-black text-xs uppercase tracking-widest text-brand-green">
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
              Corporate Single Sign-On
            </button>
          </div>
        </div>

        <p className="text-center text-[10px] text-gray-400 mt-12 font-bold uppercase tracking-widest text-balance leading-relaxed">
          By gaining access, you agree to our <span className="text-brand-green">Protocol Terms</span> & <span className="text-brand-green">Data Rights</span>
        </p>
      </motion.div>
    </div>
  );
}
