import { ReactNode } from 'react';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import AIChatbot from '../AIChatbot';
import Logo from '../ui/Logo';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <div className="flex flex-col min-h-screen bg-brand-cream selection:bg-brand-orange selection:text-white">
      {!isDashboard && <Navbar />}
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {!isDashboard && <BottomNav />}
      <AIChatbot />
      
      {/* Footer */}
      {!isDashboard && (
        <footer className="bg-brand-charcoal text-white/40 py-20 px-4 border-t border-white/5 pb-32 sm:pb-20">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="col-span-2 lg:col-span-1">
              <div className="mb-6">
                <Logo className="brightness-0 invert opacity-80" size="sm" />
              </div>
              <p className="text-xs leading-relaxed max-w-sm mb-6 font-inter">
                Revolutionizing the Indian rice marketplace with AI-driven insights, premium quality assurance, and direct farmer-to-consumer delivery.
              </p>
              <div className="flex gap-4">
                {/* Social Icons would go here */}
              </div>
            </div>
            <div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-gold mb-6 font-poppins">Resources</h4>
               <ul className="text-xs space-y-4 font-bold uppercase tracking-widest text-white/50">
                  <li onClick={() => navigate('/shop')} className="hover:text-white transition-colors cursor-pointer">Daily Price Index</li>
                  <li onClick={() => navigate('/membership')} className="hover:text-white transition-colors cursor-pointer">Farmer Education</li>
                  <li onClick={() => navigate('/shop')} className="hover:text-white transition-colors cursor-pointer">Market Analysis</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Recipe Blog</li>
               </ul>
            </div>
            <div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-gold mb-6 font-poppins">Support</h4>
               <ul className="text-xs space-y-4 font-bold uppercase tracking-widest text-white/50">
                  <li onClick={() => navigate('/orders')} className="hover:text-white transition-colors cursor-pointer">Track Delivery</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Seller Support</li>
                  <li onClick={() => navigate('/upload')} className="hover:text-white transition-colors cursor-pointer">Quality Checks</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Bulk Logistics</li>
               </ul>
            </div>
            <div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-gold mb-6 font-poppins">Join Elite</h4>
               <p className="text-xs mb-6">Subscribe to get real-time price drop alerts.</p>
               <div className="flex gap-2">
                  <input type="text" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 outline-none text-xs flex-1" />
                  <button className="bg-brand-orange text-white px-4 py-2 rounded-xl text-xs font-black uppercase">Join</button>
               </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-[10px] font-black uppercase tracking-widest">
             <p>© 2024 RiceHub Technologies Private Limited</p>
             <div className="flex gap-8 mt-4 md:mt-0">
                <span>Privacy</span>
                <span>Terms</span>
                <span>Ethics</span>
             </div>
          </div>
        </footer>
      )}
    </div>
  );
}
