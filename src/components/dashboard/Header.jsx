import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Search, Bell, Grid, Moon, Sun, CheckCircle2, AlertCircle, Film, Bed, ShieldAlert, Sparkles } from 'lucide-react';

function Header({ onBack }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showModes, setShowModes] = useState(false);
  const [currentMode, setCurrentMode] = useState('Normal');

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Backyard Unlocked', time: '2m ago', type: 'alert', read: false },
    { id: 2, title: 'Garden Irrigation Completed', time: '1h ago', type: 'success', read: false },
    { id: 3, title: 'Camera 3 Motion Detected', time: '3h ago', type: 'alert', read: true },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const modes = [
    { id: 'normal', name: 'Normal', icon: <Sparkles size={16} />, desc: 'Standard automation' },
    { id: 'movie', name: 'Movie Mode', icon: <Film size={16} />, desc: 'Dim lights & close blinds' },
    { id: 'sleep', name: 'Sleep Mode', icon: <Bed size={16} />, desc: 'Lock all doors & night lights' },
    { id: 'away', name: 'Away Mode', icon: <ShieldAlert size={16} />, desc: 'High security & cameras active' },
  ];

  return (
    <div className="w-full px-8 py-6 flex items-center justify-between bg-transparent z-30 relative transition-colors">
      
      {/* طبقة شفافة خلفية للإغلاق عند النقر في أي مكان خارج القوائم */}
      {(showModes || showNotifications) && (
        <div 
          className="fixed inset-0 z-40 bg-transparent" 
          onClick={() => {
            setShowModes(false);
            setShowNotifications(false);
          }}
        />
      )}

      <div className="flex items-center gap-4">
        <button 
          onClick={onBack} 
          className="p-3 bg-white dark:bg-[#0D1D2A] rounded-2xl shadow-sm hover:shadow-md transition-all border border-[#DEE2E6] dark:border-[#1F2B33] cursor-pointer"
        >
          <ChevronLeft size={24} className="text-[#343A40] dark:text-slate-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-[#212529] dark:text-white transition-colors">Home</h1>
          <p className="text-sm text-[#6C757D] dark:text-[#324D4E] flex items-center gap-1.5 mt-1 transition-colors">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            October Gardens, Giza
          </p>
        </div>
      </div>

      <div className="hidden md:flex items-center bg-white dark:bg-[#0D1D2A] px-5 py-3 rounded-full shadow-sm min-w-[320px] border border-[#DEE2E6] dark:border-[#1F2B33] transition-colors">
        <div className="w-4 h-4 rounded-full bg-[#E9ECEF] dark:bg-[#13222D] mr-3 animate-pulse"></div>
        <input 
          type="text" 
          placeholder="Camera 8..." 
          className="bg-transparent border-none outline-none text-sm flex-1 text-[#495057] dark:text-slate-200 placeholder-[#ADB5BD] dark:placeholder-[#324D4E]" 
        />
        <Search size={18} className="text-[#6C757D] dark:text-[#324D4E] cursor-pointer hover:text-[#212529] dark:hover:text-white transition-colors" />
      </div>

      <div className="flex items-center gap-4 relative">
        <div className="flex gap-2 items-center">
          
          {/* زرار الـ Grid (يفتح نافذة الأوضاع Modes ويقفل الإشعارات) */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowModes(!showModes);
                setShowNotifications(false);
              }}
              className="p-3 bg-white dark:bg-[#0D1D2A] rounded-full shadow-sm hover:bg-[#E9ECEF] dark:hover:bg-[#13222D] transition-colors border border-[#DEE2E6] dark:border-[#1F2B33] cursor-pointer flex items-center gap-2"
            >
              <Grid size={20} className="text-[#343A40] dark:text-slate-300" />
              {currentMode !== 'Normal' && (
                <span className="text-[10px] font-bold text-blue-500 bg-blue-50 dark:bg-[#13222D] px-2 py-0.5 rounded-full hidden sm:inline-block">
                  {currentMode}
                </span>
              )}
            </button>

            {/* نافذة الأوضاع المنبثقة */}
            <AnimatePresence>
              {showModes && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 sm:left-auto sm:right-0 mt-3 w-72 bg-white dark:bg-[#0D1D2A] rounded-[24px] shadow-2xl border border-[#DEE2E6] dark:border-[#1F2B33] p-4 z-50"
                >
                  <div className="pb-3 border-b border-[#DEE2E6] dark:border-[#1F2B33] mb-2">
                    <h3 className="font-bold text-[#212529] dark:text-white text-sm">System Modes</h3>
                    <p className="text-[11px] text-[#6C757D] dark:text-[#324D4E]">Select automation preset</p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    {modes.map(m => (
                      <button
                        key={m.id}
                        onClick={() => { setCurrentMode(m.name); setShowModes(false); }}
                        className={`w-full p-2.5 rounded-xl flex items-center gap-3 transition-all text-left cursor-pointer ${currentMode === m.name ? 'bg-blue-50 dark:bg-[#13222D] text-blue-600 dark:text-blue-400 font-semibold' : 'hover:bg-[#E9ECEF] dark:hover:bg-[#1F2B33]/50 text-[#495057] dark:text-slate-300'}`}
                      >
                        <div className="p-2 rounded-lg bg-white dark:bg-[#13222D] shadow-sm border border-[#DEE2E6] dark:border-[#2B353A]">
                          {m.icon}
                        </div>
                        <div>
                          <p className="text-xs text-[#212529] dark:text-white">{m.name}</p>
                          <p className="text-[10px] text-[#6C757D] dark:text-[#324D4E] font-normal">{m.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* زرار الإشعارات */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowModes(false);
              }}
              className="p-3 bg-white dark:bg-[#0D1D2A] rounded-full shadow-sm hover:bg-[#E9ECEF] dark:hover:bg-[#13222D] transition-colors relative border border-[#DEE2E6] dark:border-[#1F2B33] cursor-pointer"
            >
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-[#0D1D2A] animate-pulse"></span>
              )}
              <Bell size={20} className="text-[#343A40] dark:text-slate-300" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-80 bg-white dark:bg-[#0D1D2A] rounded-[24px] shadow-2xl border border-[#DEE2E6] dark:border-[#1F2B33] p-4 z-50 overflow-hidden"
                >
                  <div className="flex justify-between items-center pb-3 border-b border-[#DEE2E6] dark:border-[#1F2B33]">
                    <h3 className="font-bold text-[#212529] dark:text-white text-sm">Notifications</h3>
                    <button onClick={() => setNotifications(notifications.map(n => ({ ...n, read: true })))} className="text-[11px] text-blue-500 hover:underline">Mark all read</button>
                  </div>
                  <div className="py-2 flex flex-col gap-2 max-h-[250px] overflow-y-auto no-scrollbar">
                    {notifications.map(item => (
                      <div key={item.id} className={`p-3 rounded-2xl flex items-start gap-3 ${item.read ? 'opacity-60' : 'bg-[#E9ECEF] dark:bg-[#13222D]/50'}`}>
                        {item.type === 'alert' ? <AlertCircle size={16} className="text-amber-500 mt-0.5" /> : <CheckCircle2 size={16} className="text-emerald-500 mt-0.5" />}
                        <div>
                          <p className="text-xs font-semibold text-[#212529] dark:text-slate-200">{item.title}</p>
                          <p className="text-[10px] text-[#6C757D] dark:text-[#324D4E] mt-0.5">{item.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="h-8 w-[1px] bg-[#DEE2E6] dark:bg-[#1F2B33] mx-1"></div>

        <div className="flex items-center gap-3 bg-white dark:bg-[#0D1D2A] py-2 px-3 rounded-full shadow-sm ml-2 cursor-pointer border border-[#DEE2E6] dark:border-[#1F2B33]">
          <div className="w-8 h-8 bg-[#212529] dark:bg-slate-100 rounded-full flex items-center justify-center text-white dark:text-slate-900 text-sm font-bold">AS</div>
          <span className="text-sm font-semibold text-[#343A40] dark:text-slate-200 mr-1">Anas S.</span>
        </div>
      </div>
    </div>
  );
}

export default Header;