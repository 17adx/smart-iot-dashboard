import React, { useState } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { Camera, Lock, Unlock, Droplets, SlidersHorizontal, Plus, Trash2, X, Pin } from 'lucide-react';

function Sidebar() {
  const [cameras, setCameras] = useState([
    { id: '1', name: 'Camera 3', status: true, pinned: true, img: 'bg-blue-100 dark:bg-blue-900/40 text-blue-500 dark:text-blue-400' },
    { id: '2', name: 'Camera 4', status: false, pinned: false, img: 'bg-[#E9ECEF] dark:bg-[#13222D] text-[#6C757D] dark:text-[#324D4E]' }
  ]);

  const [locks, setLocks] = useState([
    { id: '1', name: 'Front Door Lock', isLocked: true, pinned: true }
  ]);

  const [managingSection, setManagingSection] = useState(null);
  const [newDeviceName, setNewDeviceName] = useState('');

  const toggleCamera = (id) => {
    setCameras(cameras.map(cam => cam.id === id ? { ...cam, status: !cam.status } : cam));
  };

  const handleAddDevice = (type) => {
    if (!newDeviceName.trim()) return;
    if (type === 'cameras') {
      setCameras([...cameras, { id: String(Date.now()), name: newDeviceName, status: true, pinned: false, img: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-500' }]);
    } else {
      setLocks([...locks, { id: String(Date.now()), name: newDeviceName, isLocked: true, pinned: false }]);
    }
    setNewDeviceName('');
  };

  const handleDeleteDevice = (type, id) => {
    if (type === 'cameras') {
      setCameras(cameras.filter(c => c.id !== id));
    } else {
      setLocks(locks.filter(l => l.id !== id));
    }
  };

  const togglePin = (type, id) => {
    if (type === 'cameras') {
      setCameras(cameras.map(c => c.id === id ? { ...c, pinned: !c.pinned } : c));
    } else {
      setLocks(locks.map(l => l.id === id ? { ...l, pinned: !l.pinned } : l));
    }
  };

  // دالة إعادة الترتيب الآمنة للكاميرات (تمنع تخطي العناصر المثبتة في الـ State)
  const handleCameraReorder = (newOrder) => {
    const pinned = newOrder.filter(c => c.pinned);
    const unpinned = newOrder.filter(c => !c.pinned);
    setCameras([...pinned, ...unpinned]);
  };

  // دالة إعادة الترتيب الآمنة للأقفال
  const handleLockReorder = (newOrder) => {
    const pinned = newOrder.filter(l => l.pinned);
    const unpinned = newOrder.filter(l => !l.pinned);
    setLocks([...pinned, ...unpinned]);
  };

  const sortedCameras = [...cameras].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  const sortedLocks = [...locks].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <div className="p-8 flex flex-col gap-10 h-full overflow-y-auto pb-20 no-scrollbar transition-colors relative">
      
      {/* --- قسم الكاميرات --- */}
      <div>
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold flex items-center gap-2 text-[#212529] dark:text-white">
            Cameras <span className="text-[#6C757D] dark:text-[#324D4E] text-sm font-medium">{cameras.length}</span>
          </h2>
          <button 
            onClick={() => setManagingSection('cameras')}
            className="p-1.5 rounded-xl hover:bg-[#E9ECEF] dark:hover:bg-[#13222D] transition-colors text-[#6C757D] hover:text-[#212529] dark:hover:text-white cursor-pointer"
            title="Manage Cameras"
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>

        <Reorder.Group axis="y" values={sortedCameras} onReorder={handleCameraReorder} className="flex flex-col gap-4">
          {sortedCameras.map((cam) => (
            <Reorder.Item 
              key={cam.id} 
              value={cam}
              whileDrag={{ scale: 1.05, boxShadow: "0px 25px 30px rgba(0,0,0,0.3)", zIndex: 50 }}
              className="bg-white dark:bg-[#0D1D2A] p-4 rounded-[24px] flex items-center justify-between shadow-sm border border-[#DEE2E6] dark:border-[#1F2B33] relative cursor-grab active:cursor-grabbing select-none"
            >
              {cam.pinned && (
                <span className="absolute -top-2 left-4 bg-amber-400 text-slate-900 text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 z-10 pointer-events-none">
                  <Pin size={10} /> Pinned
                </span>
              )}
              <div className="flex items-center gap-4 pointer-events-none">
                <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center ${cam.img}`}>
                   <Camera size={24} />
                </div>
                <div>
                  <p className="font-semibold text-[#212529] dark:text-slate-100">{cam.name}</p>
                  <p className="text-xs text-[#6C757D] dark:text-[#324D4E] mt-1 font-medium">12 pm - 6 pm</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-[#6C757D] dark:text-[#324D4E] uppercase tracking-wider">{cam.status ? 'on' : 'off'}</span>
                <div 
                  onClick={() => toggleCamera(cam.id)}
                  className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors duration-300 ${cam.status ? 'bg-[#212529] dark:bg-blue-500' : 'bg-[#CED4DA] dark:bg-[#2B353A]'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${cam.status ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </div>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>

      {/* --- قسم الأقفال --- */}
      <div>
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold flex items-center gap-2 text-[#212529] dark:text-white">
            Locks <span className="text-[#6C757D] dark:text-[#324D4E] text-sm font-medium">{locks.length}</span>
          </h2>
          <button 
            onClick={() => setManagingSection('locks')}
            className="p-1.5 rounded-xl hover:bg-[#E9ECEF] dark:hover:bg-[#13222D] transition-colors text-[#6C757D] hover:text-[#212529] dark:hover:text-white cursor-pointer"
            title="Manage Locks"
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>
        
        <Reorder.Group axis="y" values={sortedLocks} onReorder={handleLockReorder} className="flex flex-col gap-4">
          {sortedLocks.map((lock) => (
            <Reorder.Item 
              key={lock.id} 
              value={lock}
              whileDrag={{ scale: 1.03, boxShadow: "0px 25px 30px rgba(0,0,0,0.15)", zIndex: 50 }}
              className="w-full bg-white dark:bg-[#0D1D2A] text-[#212529] dark:text-white p-5 rounded-[28px] flex flex-col justify-between relative overflow-hidden h-[180px] shadow-sm border border-[#DEE2E6] dark:border-[#1F2B33] cursor-grab active:cursor-grabbing select-none"
            >
               {lock.pinned && (
                 <span className="absolute top-3 right-5 bg-amber-400 text-slate-900 text-[9px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 z-20 pointer-events-none">
                   <Pin size={10} /> Pinned
                 </span>
               )}
               <div className="z-10 pointer-events-none">
                 <p className="font-semibold text-lg leading-tight text-[#212529] dark:text-white">{lock.name}</p>
                 <p className="text-xs text-[#6C757D] dark:text-[#324D4E] mt-2 font-medium">
                   {lock.isLocked ? '🔒 Locked' : '🔓 Unlocked'}
                 </p>
               </div>
               
               {/* زرارين التحكم (أقصى اليسار للفتح وأقصى اليمين للقفل) */}
               <div className="flex items-center justify-between gap-3 z-10 w-full mt-2">
                  
                  {/* زرار الفتح (Unlock) - أقصى اليسار */}
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLocks(locks.map(l => l.id === lock.id ? { ...l, isLocked: false } : l));
                    }}
                    className={`flex-1 py-2.5 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition-all shadow-sm cursor-pointer border ${
                      !lock.isLocked 
                        ? 'bg-emerald-500 text-white border-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.4)]' 
                        : 'bg-[#E9ECEF] dark:bg-[#13222D] text-[#6C757D] dark:text-slate-400 border-[#DEE2E6] dark:border-[#2B353A] hover:bg-emerald-50 hover:text-emerald-600'
                    }`}
                  >
                    <Unlock size={16} />
                    <span>Unlock</span>
                  </motion.button>

                  {/* زرار القفل (Lock) - أقصى اليمين */}
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLocks(locks.map(l => l.id === lock.id ? { ...l, isLocked: true } : l));
                    }}
                    className={`flex-1 py-2.5 px-4 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold transition-all shadow-sm cursor-pointer border ${
                      lock.isLocked 
                        ? 'bg-red-500 text-white border-red-600 shadow-[0_0_15px_rgba(239,68,68,0.4)]' 
                        : 'bg-[#E9ECEF] dark:bg-[#13222D] text-[#6C757D] dark:text-slate-400 border-[#DEE2E6] dark:border-[#2B353A] hover:bg-red-50 hover:text-red-600'
                    }`}
                  >
                    <Lock size={16} />
                    <span>Lock</span>
                  </motion.button>

               </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>

      {/* --- قسم الري --- */}
      <div>
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold flex items-center gap-2 text-[#212529] dark:text-white">Irrigation</h2>
        </div>
        <div className="bg-[#E9ECEF] dark:bg-[#0D1D2A] p-5 rounded-[24px] border border-[#DEE2E6] dark:border-[#1F2B33] flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white dark:bg-[#13222D] rounded-[20px] shadow-sm flex items-center justify-center text-green-600 border border-[#DEE2E6] dark:border-[#2B353A]">
              <Droplets size={24} />
            </div>
            <div>
              <p className="font-bold text-[#212529] dark:text-slate-100 text-sm">Garden Plots</p>
              <p className="text-[11px] text-green-600 dark:text-[#324D4E] mt-1 font-medium leading-relaxed max-w-[140px]">
                Guava, Lemon, Fig...
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- نافذة إدارة الأجهزة --- */}
      <AnimatePresence>
        {managingSection && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-[#0D1D2A] w-full max-w-sm rounded-[28px] p-6 shadow-2xl border border-[#DEE2E6] dark:border-[#1F2B33] flex flex-col gap-5"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-[#212529] dark:text-white capitalize">
                  Manage {managingSection}
                </h3>
                <button 
                  onClick={() => setManagingSection(null)}
                  className="p-2 rounded-full hover:bg-[#E9ECEF] dark:hover:bg-[#13222D] text-[#6C757D] dark:text-slate-300 hover:text-[#212529] transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder={`New ${managingSection === 'cameras' ? 'Camera' : 'Lock'} Name...`}
                  value={newDeviceName}
                  onChange={(e) => setNewDeviceName(e.target.value)}
                  className="flex-1 bg-[#F8F9FA] dark:bg-[#13222D] border border-[#CED4DA] dark:border-[#2B353A] px-4 py-2.5 rounded-2xl text-xs outline-none text-[#212529] dark:text-slate-200"
                />
                <button 
                  onClick={() => handleAddDevice(managingSection)}
                  className="bg-[#212529] dark:bg-blue-600 hover:bg-[#343A40] text-white p-2.5 rounded-2xl flex items-center justify-center transition-colors shadow-md cursor-pointer"
                >
                  <Plus size={18} />
                </button>
              </div>

              <div className="flex flex-col gap-2 max-h-[240px] overflow-y-auto no-scrollbar">
                {(managingSection === 'cameras' ? cameras : locks).map((item) => (
                  <div key={item.id} className="flex justify-between items-center bg-[#F8F9FA] dark:bg-[#13222D] p-3 rounded-2xl border border-transparent dark:border-[#2B353A]/50">
                    <span className="text-xs font-semibold text-[#343A40] dark:text-slate-200 truncate max-w-[140px]">{item.name}</span>
                    
                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={() => togglePin(managingSection, item.id)}
                        className={`p-1.5 rounded-xl transition-colors cursor-pointer ${item.pinned ? 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400' : 'text-[#6C757D] dark:text-[#324D4E] hover:bg-[#E9ECEF] dark:hover:bg-[#1F2B33]'}`}
                        title="Pin to top"
                      >
                        <Pin size={14} />
                      </button>

                      <button 
                        onClick={() => handleDeleteDevice(managingSection, item.id)}
                        className="text-red-400 hover:text-red-600 p-1.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors cursor-pointer"
                        title="Delete device"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setManagingSection(null)}
                className="w-full py-3 bg-[#212529] dark:bg-[#13222D] text-white rounded-2xl text-xs font-bold shadow-md hover:bg-[#343A40] dark:hover:bg-[#1F2B33] transition-colors cursor-pointer"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default Sidebar;