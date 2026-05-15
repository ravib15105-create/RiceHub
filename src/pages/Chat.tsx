import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Send, Mic, Image, Phone, MoreVertical, ChevronLeft, Check, CheckCheck, MapPin, Tag, ShoppingCart, IndianRupee, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { cn } from '../lib/utils';

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'negotiation' | 'media';
}

const MOCK_CHATS = [
  { id: '1', name: 'Royal Rice Exporters', lastMsg: 'I can offer ₹4100 if you buy 10 tonnes.', time: '2m ago', unread: 2, online: true, avatar: 's1' },
  { id: '2', name: 'Krishna Murthy (Farmer)', lastMsg: 'The stock is ready for dispatch.', time: '1h ago', unread: 0, online: false, avatar: 's2' },
  { id: '3', name: 'Annapurna Wholesalers', lastMsg: 'Please send the GST details.', time: '3h ago', unread: 0, online: true, avatar: 's3' },
];

const MOCK_MESSAGES: Message[] = [
  { id: 'm1', senderId: 'user', text: 'Hello, I am interested in the Aged Basmati stock.', timestamp: '10:05 AM', status: 'read', type: 'text' },
  { id: 'm2', senderId: 's1', text: 'Namaste! It is premium quality. How much quantity do you need?', timestamp: '10:06 AM', status: 'read', type: 'text' },
  { id: 'm3', senderId: 'user', text: 'Looking for around 5 tonnes. What is your best price?', timestamp: '10:07 AM', status: 'read', type: 'text' },
  { id: 'm4', senderId: 's1', text: 'For 5 tonnes, we can do ₹4200/quintal.', timestamp: '10:08 AM', status: 'read', type: 'text' },
];

export default function Chat() {
  const navigate = useNavigate();
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [input, setInput] = useState('');

  const chatInfo = MOCK_CHATS.find(c => c.id === selectedChat);

  return (
    <Layout>
      <div className="bg-gray-50 h-[calc(100vh-64px-80px)] flex flex-col md:flex-row overflow-hidden">
        {/* Chat List */}
        <div className={cn(
          "w-full md:w-80 lg:w-96 bg-white border-r border-gray-100 flex flex-col transition-all",
          selectedChat ? "hidden md:flex" : "flex"
        )}>
          <div className="p-6 border-b border-gray-50 space-y-4">
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Messages</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                className="w-full bg-gray-100 rounded-xl py-2.5 pl-10 pr-4 outline-none text-sm font-medium focus:ring-2 focus:ring-green-600/10 transition-all font-bold"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar">
            {MOCK_CHATS.map((chat) => (
              <div 
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={cn(
                  "p-4 flex items-center gap-4 cursor-pointer hover:bg-gray-50 transition-all border-b border-gray-50/50",
                  selectedChat === chat.id && "bg-green-50/50 border-r-4 border-r-green-600"
                )}
              >
                <div className="relative">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${chat.avatar}`} className="w-14 h-14 rounded-2xl bg-gray-100 border border-gray-200" alt="Avatar" />
                  {chat.online && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-4 border-white" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-gray-900 truncate">{chat.name}</h3>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{chat.time}</span>
                  </div>
                  <p className={cn(
                    "text-xs truncate",
                    chat.unread > 0 ? "text-gray-900 font-bold" : "text-gray-500 font-medium"
                  )}>
                    {chat.lastMsg}
                  </p>
                </div>
                {chat.unread > 0 && (
                  <div className="w-5 h-5 bg-green-600 text-white rounded-full flex items-center justify-center text-[10px] font-black">
                    {chat.unread}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Thread */}
        <div className={cn(
          "flex-1 bg-white flex flex-col relative",
          !selectedChat ? "hidden md:flex items-center justify-center bg-gray-50" : "flex"
        )}>
          {!selectedChat ? (
            <div className="text-center p-8">
              <div className="bg-white p-8 rounded-full shadow-2xl shadow-gray-200/50 mb-6 inline-block">
                <MessageCircle size={60} className="text-green-600 animate-bounce" />
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">Private Negotiation</h2>
              <p className="text-gray-400 max-w-xs mx-auto font-medium">Select a buyer or seller to start negotiating your rice deal securely.</p>
            </div>
          ) : (
            <>
              {/* Thread Header */}
              <div className="p-4 border-b border-gray-50 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-4">
                  <button onClick={() => setSelectedChat(null)} className="md:hidden p-2 hover:bg-gray-100 rounded-full text-gray-900">
                    <ChevronLeft size={24} />
                  </button>
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${chatInfo?.avatar}`} className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200" alt="Avatar" />
                  <div>
                    <h2 className="font-bold text-gray-900 leading-tight">{chatInfo?.name}</h2>
                    <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                      Active Now
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                   <button className="p-2.5 text-gray-400 hover:bg-gray-100 rounded-xl transition-all"><Phone size={20} /></button>
                   <button className="p-2.5 text-gray-400 hover:bg-gray-100 rounded-xl transition-all"><MoreVertical size={20} /></button>
                </div>
              </div>

              {/* Messages Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar bg-[url('https://www.transparenttextures.com/patterns/rice-paper.png')]">
                {MOCK_MESSAGES.map((msg, i) => {
                  const isMe = msg.senderId === 'user';
                  return (
                    <motion.div 
                      key={msg.id}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className={cn(
                        "flex flex-col max-w-[85%] md:max-w-[70%]",
                        isMe ? "ml-auto items-end" : "mr-auto items-start"
                      )}
                    >
                      <div className={cn(
                        "p-4 rounded-3xl shadow-sm text-sm font-medium leading-relaxed transition-all",
                        isMe 
                          ? "bg-green-600 text-white rounded-br-none shadow-green-600/20" 
                          : "bg-white text-gray-800 rounded-bl-none border border-gray-100 hover:shadow-md"
                      )}>
                        {msg.text}
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5 px-2">
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">{msg.timestamp}</span>
                        {isMe && (
                          msg.status === 'read' 
                            ? <CheckCheck size={12} className="text-green-600" /> 
                            : <Check size={12} className="text-gray-300" />
                        )}
                      </div>
                    </motion.div>
                  );
                })}

                {/* Negotiation Card Mockup */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-xs mx-auto bg-white border-2 border-green-600/20 rounded-3xl p-5 shadow-2xl shadow-green-600/10 relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-green-600" />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-green-50 p-2 rounded-xl">
                      <Tag size={20} className="text-green-600" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-gray-900 uppercase">Offer Update</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Transaction ID: #42069</p>
                    </div>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400 font-bold tracking-tight">Proposed Price:</span>
                      <span className="text-green-600 font-black">₹4,100/q</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400 font-bold tracking-tight">Quantity:</span>
                      <span className="text-gray-900 font-black">10 Tonnes</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="bg-gray-100 text-gray-900 py-3 rounded-2xl text-[10px] font-black uppercase hover:bg-gray-200 active:scale-95 transition-all">Decline</button>
                    <button className="bg-green-600 text-white py-3 rounded-2xl text-[10px] font-black uppercase shadow-lg shadow-green-600/30 hover:bg-green-700 active:scale-95 transition-all">Accept Offer</button>
                  </div>
                </motion.div>
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t border-gray-100 sticky bottom-0">
                {/* Chat Quick Actions */}
                <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4">
                  <button className="px-5 py-2 bg-green-50 text-green-700 rounded-full text-[10px] font-black border border-green-100 whitespace-nowrap flex items-center gap-1.5 shadow-sm">
                    <Tag size={12} /> NEGOTIATE PRICE
                  </button>
                  <button className="px-5 py-2 bg-blue-50 text-blue-700 rounded-full text-[10px] font-black border border-blue-100 whitespace-nowrap flex items-center gap-1.5 shadow-sm">
                    <MapPin size={12} /> SHARE LOCATION
                  </button>
                  <button className="px-5 py-2 bg-yellow-50 text-yellow-700 rounded-full text-[10px] font-black border border-yellow-100 whitespace-nowrap flex items-center gap-1.5 shadow-sm">
                    <ShoppingCart size={12} /> PLACE BULK ORDER
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-100 rounded-2xl flex items-center px-4 py-1.5 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-600/10 focus-within:shadow-md transition-all">
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors"><Image size={20} /></button>
                    <input 
                      type="text" 
                      placeholder="Type your message..." 
                      className="flex-1 bg-transparent border-none py-3 px-3 outline-none text-sm font-medium text-gray-900"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                    />
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors"><Mic size={20} /></button>
                  </div>
                  <button className="bg-green-600 text-white p-4 rounded-2xl shadow-xl shadow-green-600/30 hover:bg-green-700 active:scale-90 transition-all flex items-center justify-center">
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
