import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { ShieldCheck, Wifi, HelpCircle, LogOut, Moon, Sun, X, ChevronRight, Layers, Plus, Trash2, Edit3, Check, GripVertical, Home, Building2, Factory, Map, SlidersHorizontal, Activity } from 'lucide-react';
import Login from './components/auth/Login';
import Hub from './components/hub/Hub';
import DashboardLayout from './components/dashboard/DashboardLayout';

function TypewriterPromo({ messages }) {
  const [currentMsgIndex, setCurrentMsgIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(80);

  useEffect(() => {
    const fullText = messages[currentMsgIndex];
    let timer;

    if (!isDeleting) {
      if (currentText.length < fullText.length) {
        timer = setTimeout(() => {
          setCurrentText(fullText.substring(0, currentText.length + 1));
        }, typingSpeed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
          setTypingSpeed(40);
        }, 2500);
      }
    } else {
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(fullText.substring(0, currentText.length - 1));
        }, typingSpeed);
      } else {
        setIsDeleting(false);
        setTypingSpeed(80);
        setCurrentMsgIndex((prev) => (prev + 1) % messages.length);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentMsgIndex, messages, typingSpeed]);

  return (
    <div className="bg-[#E9ECEF] dark:bg-[#0D1D2A] text-[#212529] dark:text-slate-100 px-5 py-2 rounded-full shadow-lg flex items-center gap-3 border border-[#DEE2E6] dark:border-[#1F2B33] backdrop-blur-md min-w-[340px]">
      <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-950/60 flex items-center justify-center border border-green-300 dark:border-green-800 shrink-0">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
      </div>
      <span className="text-xs font-semibold tracking-wide flex-1 min-h-[18px] flex items-center">
        {currentText}
        <span className="inline-block w-1.5 h-3 bg-[#212529] dark:bg-white ml-0.5 animate-pulse"></span>
      </span>
      <ChevronRight size={16} className="text-[#6C757D] dark:text-[#324D4E] shrink-0" />
    </div>
  );
}

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showHelpModal, setShowHelpModal] = useState(false);

  const [activeZone, setActiveZone] = useState('exterior');

  const [iotSystems, setIotSystems] = useState([
    { id: 'home', name: 'Smart Home', iconType: 'home', active: true, accent: 'text-blue-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
    { id: 'office', name: 'Smart Office', iconType: 'office', active: false, accent: 'text-orange-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
    { id: 'company', name: 'Smart Company', iconType: 'company', active: false, accent: 'text-purple-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
    { id: 'city', name: 'Smart City', iconType: 'city', active: false, accent: 'text-emerald-500 bg-[#E9ECEF] dark:bg-[#13222D]' }
  ]);

  const [showSystemsModal, setShowSystemsModal] = useState(false);
  const [newSysName, setNewSysName] = useState('');
  const [newSysDesc, setNewSysDesc] = useState('');
  const [selectedIconType, setSelectedIconType] = useState('home');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const promoMessages = [
    "Available for new projects & collaborations",
    "Unlock the future of smart living with SmartLife IoT systems.",
    "Advanced AI security protocols keeping your home safe 24/7.",
    "Seamless integration for Home, Office, and Smart City."
  ];

  const availableIcons = [
    { type: 'home', label: 'Home', accent: 'text-blue-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
    { type: 'office', label: 'Office', accent: 'text-orange-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
    { type: 'company', label: 'Company', accent: 'text-purple-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
    { type: 'city', label: 'City', accent: 'text-emerald-500 bg-[#E9ECEF] dark:bg-[#13222D]' },
  ];

  const handleAddSystem = () => {
    if (!newSysName.trim()) return;
    const chosenIcon = availableIcons.find(i => i.type === selectedIconType) || availableIcons[0];
    const newSys = {
      id: String(Date.now()),
      name: newSysName,
      desc: newSysDesc || 'Custom IoT system environment dashboard.',
      iconType: selectedIconType,
      active: true,
      accent: chosenIcon.accent
    };
    setIotSystems([...iotSystems, newSys]);
    setNewSysName('');
    setNewSysDesc('');
    setSelectedIconType('home');
  };

  const handleDeleteSystem = (id) => {
    setIotSystems(iotSystems.filter(s => s.id !== id));
  };

  const handleUpdateSystem = (id) => {
    if (!editText.trim()) return;
    setIotSystems(iotSystems.map(s => s.id === id ? { ...s, name: editText } : s));
    setEditingId(null);
    setEditText('');
  };

  // دوال لفتح الـ Drawers عبر تفعيل أزرار الـ DashboardLayout الخفية
  const openSidebarDrawer = () => {
    document.getElementById('open-sidebar')?.click();
  };

  const openActivityDrawer = () => {
    document.getElementById('open-activity')?.click();
  };

  return (
    <div className={`h-screen overflow-hidden flex flex-col items-center justify-between p-3 lg:p-4 font-sans relative transition-colors duration-500 ${isDarkMode ? 'dark bg-[#061826] text-slate-100' : 'bg-[#F8F9FA] text-[#495057]'}`}>
      
      {/* --- الشريط العلوي --- */}
      <div className="w-full max-w-[1400px] px-4 py-2 flex items-center justify-between z-50 shrink-0">
        <div className="flex items-center gap-6">
          <button onClick={() => setShowHelpModal(true)} className="flex items-center gap-2 text-[#6C757D] dark:text-[#324D4E] hover:text-[#212529] dark:hover:text-white transition-colors cursor-pointer">
            <HelpCircle size={18} />
            <span className="text-sm font-medium">Help</span>
          </button>
          
          <AnimatePresence>
            {currentView !== 'login' && (
              <motion.button 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                onClick={() => setCurrentView('login')}
                className="flex items-center gap-2 text-red-400 hover:text-red-500 transition-colors cursor-pointer"
              >
                <LogOut size={18} />
                <span className="text-sm font-medium">Logout</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 hidden sm:block">
          <AnimatePresence mode="wait">
            {currentView === 'login' ? (
              <motion.div key="logo" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-2xl font-black text-[#212529] dark:text-white tracking-widest uppercase">
                Smart<span className="text-blue-500">Life</span>
              </motion.div>
            ) : (
              <motion.div key="island" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-[#0D1D2A] dark:bg-[#0D1D2A] backdrop-blur-md text-white px-5 py-1.5 rounded-full shadow-2xl flex items-center gap-4 text-xs font-medium tracking-wide border border-[#1F2B33]">
                <div className="flex items-center gap-2"><ShieldCheck size={14} className="text-green-400" /><span>System Secured</span></div>
                <div className="w-[1px] h-3 bg-[#1F2B33]"></div>
                <div className="flex items-center gap-2"><Wifi size={14} className="text-blue-400" /><span>Syncing</span></div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-2 bg-[#E9ECEF] dark:bg-[#0D1D2A] p-1 rounded-full shadow-sm border border-[#DEE2E6] dark:border-[#1F2B33] backdrop-blur-md">
          <button onClick={() => setIsDarkMode(true)} className={`p-1.5 rounded-full transition-all cursor-pointer ${isDarkMode ? 'bg-[#305252] text-white shadow-sm' : 'text-[#6C757D] hover:text-[#212529]'}`}><Moon size={16} /></button>
          <button onClick={() => setIsDarkMode(false)} className={`p-1.5 rounded-full transition-all cursor-pointer ${!isDarkMode ? 'bg-white text-[#212529] shadow-sm' : 'text-[#324D4E] hover:text-white'}`}><Sun size={16} /></button>
        </div>
      </div>

      {/* --- الكونتينر الرئيسي --- */}
      <div className="w-full max-w-[1400px] flex-1 my-1 rounded-[32px] lg:rounded-[40px] shadow-2xl flex overflow-hidden relative z-10 border-[4px] lg:border-[6px] bg-clip-padding bg-white dark:bg-[#0D1D2A] border-[#DEE2E6] dark:border-[#1F2B33]">
        <AnimatePresence mode="wait">
          {currentView === 'login' && (
            <motion.div key="login" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.3 }} className="w-full h-full flex items-center justify-center bg-[#F8F9FA] dark:bg-[#0D1D2A]">
              <Login onLogin={() => setCurrentView('hub')} />
            </motion.div>
          )}

          {currentView === 'hub' && (
            <motion.div key="hub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="w-full h-full bg-[#F8F9FA] dark:bg-[#061826] overflow-y-auto no-scrollbar">
              <Hub systems={iotSystems} onSelect={() => setCurrentView('dashboard')} />
            </motion.div>
          )}

          {currentView === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }} transition={{ duration: 0.3 }} className="w-full h-full flex overflow-hidden">
              <DashboardLayout onBack={() => setCurrentView('hub')} activeZone={activeZone} setActiveZone={setActiveZone} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- الشريط السفلي مع الـ Dynamic Island والأزرار الجانبية في الشاشات الصغيرة --- */}
      <div className="h-12 shrink-0 flex items-center justify-center z-20 my-1 px-4 w-full">
        <AnimatePresence mode="wait">
          {currentView === 'login' && (
            <motion.div key="promo" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15, scale: 0.95 }} transition={{ duration: 0.5, ease: "easeInOut" }}>
              <TypewriterPromo messages={promoMessages} />
            </motion.div>
          )}

          {currentView === 'hub' && (
            <motion.div key="systems-control-bar" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} transition={{ duration: 0.5, ease: "easeInOut" }}>
              <button
                onClick={() => setShowSystemsModal(true)}
                className="bg-[#E9ECEF] dark:bg-[#0D1D2A] text-[#212529] dark:text-slate-100 px-6 py-2 rounded-full shadow-lg flex items-center gap-3 border border-[#DEE2E6] dark:border-[#1F2B33] backdrop-blur-md cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-[#305252]/40 flex items-center justify-center border border-blue-300 dark:border-[#305252] shrink-0 text-blue-600 dark:text-blue-400">
                  <Layers size={13} />
                </div>
                <span className="text-xs font-semibold tracking-wide">
                  Manage IoT Systems ({iotSystems.length})
                </span>
              </button>
            </motion.div>
          )}

          {/* Dynamic Island مع زرار Controls عاليمين والـ Activity عالشمال في الشاشات الصغيرة والمتوسطة */}
          {currentView === 'dashboard' && (
            <motion.div key="dynamic-island-container" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} transition={{ duration: 0.5, ease: "easeInOut" }} className="flex items-center gap-2 max-w-full overflow-hidden">
              
              {/* زرار Controls (يظهر في الموبايل والتابلت على يسار الجزيرة) */}
              <button 
                onClick={openSidebarDrawer}
                className="lg:hidden p-2.5 bg-[#E9ECEF] dark:bg-[#0D1D2A] text-[#212529] dark:text-white rounded-full shadow-md border border-[#DEE2E6] dark:border-[#1F2B33] flex items-center justify-center shrink-0 cursor-pointer"
                title="Controls Sidebar"
              >
                <SlidersHorizontal size={16} />
              </button>

              {/* الـ Dynamic Island المتجاوبة والمقاومة للتكسير في الشاشات الصغيرة */}
              <div className="bg-[#E9ECEF] dark:bg-[#0D1D2A] text-[#212529] dark:text-slate-100 px-3 py-1.5 rounded-full shadow-2xl flex items-center gap-1.5 border border-[#DEE2E6] dark:border-[#1F2B33] backdrop-blur-md overflow-x-auto no-scrollbar max-w-[70vw] sm:max-w-none">
                {[
                  { id: 'exterior', label: 'Overview' },
                  { id: 'ground', label: 'Ground' },
                  { id: 'first', label: 'First' },
                  { id: 'garage', label: 'Garage' },
                  { id: 'garden', label: 'Garden' },
                  { id: 'roof', label: 'Roof' }
                ].map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => setActiveZone(zone.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${activeZone === zone.id ? 'bg-[#212529] dark:bg-blue-600 text-white shadow-md' : 'text-[#6C757D] dark:text-[#324D4E] hover:text-[#212529] dark:hover:text-white'}`}
                  >
                    {zone.label}
                  </button>
                ))}
              </div>

              {/* زرار Activity (يظهر في الموبايل والتابلت على يمين الجزيرة) */}
              <button 
                onClick={openActivityDrawer}
                className="lg:hidden p-2.5 bg-[#E9ECEF] dark:bg-[#0D1D2A] text-[#212529] dark:text-white rounded-full shadow-md border border-[#DEE2E6] dark:border-[#1F2B33] flex items-center justify-center shrink-0 cursor-pointer"
                title="System Activity"
              >
                <Activity size={16} />
              </button>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- شريط الحقوق --- */}
      <footer className="w-full text-center py-1 text-[11px] text-[#6C757D] dark:text-[#324D4E] font-medium tracking-wide z-10 shrink-0">
        © {new Date().getFullYear()} SmartLife IoT Systems. All rights reserved. Designed by Anas S.
      </footer>

      {/* --- نافذة إدارة الأنظمة --- */}
      <AnimatePresence>
        {showSystemsModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-white dark:bg-[#0D1D2A] w-full max-w-md rounded-[32px] p-6 shadow-2xl border border-[#DEE2E6] dark:border-[#1F2B33] flex flex-col gap-4">
              <div className="flex justify-between items-center pb-3 border-b border-[#DEE2E6] dark:border-[#1F2B33]">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-2xl bg-blue-50 dark:bg-[#13222D] text-blue-500"><Layers size={20} /></div>
                  <div>
                    <h3 className="font-bold text-[#212529] dark:text-white text-base">IoT Systems Management</h3>
                    <p className="text-[10px] text-[#ADB5BD]">Drag to reorder systems, edit, or add with icons</p>
                  </div>
                </div>
                <button onClick={() => setShowSystemsModal(false)} className="p-2 rounded-full hover:bg-[#E9ECEF] dark:hover:bg-[#13222D] text-[#6C757D] dark:text-slate-300 cursor-pointer"><X size={18} /></button>
              </div>

              <div className="flex flex-col gap-2.5">
                <input 
                  type="text"
                  placeholder="System Name (e.g. Smart Farm)..."
                  value={newSysName}
                  onChange={(e) => setNewSysName(e.target.value)}
                  className="w-full bg-[#F8F9FA] dark:bg-[#13222D] border border-[#CED4DA] dark:border-[#2B353A] px-4 py-2.5 rounded-2xl text-xs outline-none text-[#212529] dark:text-slate-200"
                />
                <input 
                  type="text"
                  placeholder="Short Description..."
                  value={newSysDesc}
                  onChange={(e) => setNewSysDesc(e.target.value)}
                  className="w-full bg-[#F8F9FA] dark:bg-[#13222D] border border-[#CED4DA] dark:border-[#2B353A] px-4 py-2.5 rounded-2xl text-xs outline-none text-[#212529] dark:text-slate-200"
                />
                
                <div>
                  <label className="text-[10px] font-bold text-[#6C757D] dark:text-[#324D4E] uppercase tracking-wider mb-1 block">Choose Standard Icon</label>
                  <div className="flex gap-2">
                    {availableIcons.map(icon => (
                      <button
                        key={icon.type}
                        onClick={() => setSelectedIconType(icon.type)}
                        className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 border transition-all cursor-pointer ${selectedIconType === icon.type ? 'border-blue-500 bg-blue-50 dark:bg-[#13222D] text-blue-600 dark:text-blue-400' : 'border-[#CED4DA] dark:border-[#2B353A] text-[#6C757D] dark:text-slate-400'}`}
                      >
                        {icon.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleAddSystem}
                  className="w-full mt-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-2xl text-xs font-bold shadow-md transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Plus size={16} /> Add System
                </button>
              </div>

              <Reorder.Group axis="y" values={iotSystems} onReorder={setIotSystems} className="flex flex-col gap-2 max-h-[180px] overflow-y-auto no-scrollbar mt-1">
                {iotSystems.map((sys) => (
                  <Reorder.Item 
                    key={sys.id} 
                    value={sys}
                    whileDrag={{ scale: 1.02, boxShadow: "0px 15px 25px rgba(0,0,0,0.3)", zIndex: 50 }}
                    className="flex justify-between items-center bg-[#E9ECEF]/60 dark:bg-[#13222D] p-3 rounded-2xl cursor-grab active:cursor-grabbing select-none border border-transparent dark:border-[#2B353A]"
                  >
                    <div className="flex items-center gap-3 flex-1 pointer-events-none">
                      <GripVertical size={16} className="text-[#ADB5BD] dark:text-[#324D4E] shrink-0" />
                      {editingId === sys.id ? (
                        <div className="flex items-center gap-1 flex-1 pointer-events-auto">
                          <input 
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="bg-white dark:bg-[#1F2B33] border border-[#CED4DA] dark:border-[#373E40] px-2.5 py-1 rounded-xl text-xs text-[#212529] dark:text-slate-100 flex-1 outline-none"
                          />
                          <button onClick={() => handleUpdateSystem(sys.id)} className="text-green-500 p-1 hover:bg-green-50 rounded-lg cursor-pointer"><Check size={14} /></button>
                        </div>
                      ) : (
                        <span className="text-xs font-semibold text-[#343A40] dark:text-slate-200">{sys.name}</span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      {editingId !== sys.id && (
                        <button onClick={() => { setEditingId(sys.id); setEditText(sys.name); }} className="text-[#6C757D] dark:text-slate-400 hover:text-blue-500 p-1.5 rounded-xl hover:bg-blue-50 dark:hover:bg-[#1F2B33] transition-colors cursor-pointer" title="Edit"><Edit3 size={14} /></button>
                      )}
                      <button onClick={() => handleDeleteSystem(sys.id)} className="text-red-400 hover:text-red-600 p-1.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer" title="Delete"><Trash2 size={14} /></button>
                    </div>
                  </Reorder.Item>
                ))}
              </Reorder.Group>

              <div className="pt-2 border-t border-[#DEE2E6] dark:border-[#1F2B33]">
                <button onClick={() => setShowSystemsModal(false)} className="w-full py-3 bg-[#343A40] dark:bg-[#13222D] text-white rounded-2xl text-xs font-bold shadow-md hover:bg-[#212529] dark:hover:bg-[#1F2B33]/80 transition-colors cursor-pointer">
                  Done
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- نافذة المساعدة --- */}
      <AnimatePresence>
        {showHelpModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-white dark:bg-[#0D1D2A] w-full max-w-md rounded-[32px] p-6 shadow-2xl border border-[#DEE2E6] dark:border-[#1F2B33] flex flex-col gap-4">
              <div className="flex justify-between items-center pb-3 border-b border-[#DEE2E6] dark:border-[#1F2B33]">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-2xl bg-blue-50 dark:bg-[#13222D] text-blue-500"><HelpCircle size={20} /></div>
                  <h3 className="font-bold text-[#212529] dark:text-white text-base">Help & Support</h3>
                </div>
                <button onClick={() => setShowHelpModal(false)} className="p-2 rounded-full hover:bg-[#E9ECEF] dark:hover:bg-[#13222D] text-[#6C757D] dark:text-slate-300 cursor-pointer"><X size={18} /></button>
              </div>
              <div className="flex flex-col gap-3 text-xs text-[#495057] dark:text-slate-300 leading-relaxed">
                <p className="font-semibold text-[#212529] dark:text-white">Welcome to SmartLife Dashboard v2.0</p>
                <p>• <strong className="text-[#343A40] dark:text-slate-200">Login:</strong> Use any credentials to test the prototype environment.</p>
                <p>• <strong className="text-[#343A40] dark:text-slate-200">Smart Hub:</strong> Smart Home is fully functional and ready to launch. Office, Company, and City systems are currently locked.</p>
              </div>
              <div className="pt-2 border-t border-[#DEE2E6] dark:border-[#1F2B33]">
                <button onClick={() => setShowHelpModal(false)} className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-bold shadow-md transition-colors cursor-pointer">
                  Got it, Thanks!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

App.defaultProps = {
  systems: []
};

export default App;