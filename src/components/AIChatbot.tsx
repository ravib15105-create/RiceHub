import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, X, MessageSquare, Sparkles, TrendingUp, HelpCircle, ShoppingCart, Truck, Wallet, FileText } from 'lucide-react';
import Markdown from 'react-markdown';
import { getMarketChatbotResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { cn } from '../lib/utils';

export default function AIChatbot() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      content: "Hello! I'm RiceHub's AI Market Analyst. Ask me about mandi rates, bulk buying strategies, or rice varieties.",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getMarketChatbotResponse(text);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        content: response,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getSuggestions = () => {
    const path = location.pathname;
    
    if (path.includes('/product/')) {
      return [
        { text: "Compare with others?", icon: TrendingUp },
        { text: "Check quality reports", icon: FileText },
        { text: "Negotiation tips?", icon: MessageSquare },
      ];
    }
    
    if (path === '/orders') {
      return [
        { text: "Shipping timelines?", icon: Truck },
        { text: "Refund protocol", icon: Wallet },
        { text: "Track current load", icon: Sparkles },
      ];
    }

    if (path === '/profile') {
      return [
        { text: "Boost my visibility?", icon: Sparkles },
        { text: "Verify my account", icon: HelpCircle },
        { text: "Sales analytics", icon: TrendingUp },
      ];
    }

    return [
      { text: "Current Basmati rates?", icon: TrendingUp },
      { text: "Best time to buy bulk?", icon: Sparkles },
      { text: "Rice quality guide", icon: HelpCircle },
    ];
  };

  const suggestions = getSuggestions();

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-24 right-6 z-50 p-4 bg-brand-orange text-white rounded-2xl shadow-premium border-2 border-white/20 transition-all",
          isOpen && "opacity-0 pointer-events-none"
        )}
      >
        <div className="relative">
          <Bot size={28} />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-brand-gold rounded-full ring-2 ring-white animate-pulse" />
        </div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[400px] h-[500px] bg-white rounded-[32px] shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brand-text p-5 flex items-center justify-between text-white relative overflow-hidden">
               <div className="absolute inset-0 bg-brand-orange/20 blur-2xl -mr-10 opacity-50" />
               <div className="flex items-center gap-3 relative z-10">
                 <div className="bg-white/10 p-2 rounded-xl backdrop-blur-md border border-white/10">
                   <Bot size={20} className="text-brand-gold" />
                 </div>
                 <div>
                   <h3 className="font-black text-xs uppercase tracking-widest">Market Intelligence</h3>
                   <div className="flex items-center gap-1.5 mt-0.5">
                     <div className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-pulse" />
                     <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest">Realtime Analysis</span>
                   </div>
                 </div>
               </div>
               <button 
                 onClick={() => setIsOpen(false)}
                 className="p-2 hover:bg-white/10 rounded-xl transition-all relative z-10"
               >
                 <X size={20} />
               </button>
            </div>

            {/* Messages Area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-5 space-y-4 bg-brand-bg/50 scroll-smooth"
            >
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={cn(
                    "flex flex-col max-w-[85%]",
                    msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div className={cn(
                    "p-4 rounded-[20px] text-sm leading-relaxed",
                    msg.role === 'user' 
                      ? "bg-brand-orange text-white rounded-tr-none shadow-lg shadow-brand-orange/10" 
                      : "bg-white text-brand-text border border-gray-100 rounded-tl-none shadow-premium markdown-body"
                  )}>
                    {msg.role === 'bot' ? (
                      <Markdown>{msg.content}</Markdown>
                    ) : (
                      msg.content
                    )}
                  </div>
                  <span className="text-[9px] font-black text-gray-300 uppercase mt-1 tracking-widest px-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
              {isLoading && (
                <div className="flex flex-col max-w-[85%] items-start">
                   <div className="bg-white p-4 rounded-[20px] rounded-tl-none border border-gray-100 flex gap-1.5">
                      <div className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <div className="w-1.5 h-1.5 bg-brand-orange rounded-full animate-bounce [animation-delay:-0.3s]" />
                   </div>
                </div>
              )}
            </div>

            {/* Footer with Input */}
            <div className="p-5 bg-white border-t border-gray-50">
               {messages.length === 1 && (
                 <div className="flex flex-wrap gap-2 mb-4">
                   {suggestions.map((s, i) => (
                     <button
                       key={i}
                       onClick={() => handleSend(s.text)}
                       className="flex items-center gap-1.5 bg-brand-bg hover:bg-brand-orange/5 text-brand-orange border border-brand-orange/10 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all"
                     >
                       <s.icon size={12} />
                       {s.text}
                     </button>
                   ))}
                 </div>
               )}
               <div className="relative group">
                 <input 
                   type="text"
                   value={input}
                   onChange={(e) => setInput(e.target.value)}
                   onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                   placeholder="Ask about market rates..."
                   className="w-full bg-brand-bg border border-gray-100 rounded-2xl py-3.5 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-brand-orange/10 focus:border-brand-orange transition-all font-bold text-xs tracking-wide"
                 />
                 <button 
                   onClick={() => handleSend()}
                   disabled={!input.trim() || isLoading}
                   className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-brand-orange text-white rounded-xl shadow-lg shadow-brand-orange/20 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all"
                 >
                   <Send size={16} />
                 </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
