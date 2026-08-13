import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Activity, X } from 'lucide-react';
import Sidebar from './Sidebar';
import Header from './Header';
import ActivityPanel from './ActivityPanel';
import InteractiveArea from './InteractiveArea';

function DashboardLayout({ onBack, activeZone, setActiveZone }) {
  const [showSidebarDrawer, setShowSidebarDrawer] = useState(false);
  const [showActivityDrawer, setShowActivityDrawer] = useState(false);

  return (
    <div className="w-full h-full flex flex-col bg-[#F8F9FA] dark:bg-[#061826] relative transition-colors overflow-hidden">
      
      {/* الهيدر العلوي */}
      <Header onBack={onBack} />

      {/* مساحة العمل الرئيسية */}
      <div className="flex-1 px-4 sm:px-8 pb-4 pt-0 overflow-hidden flex gap-6 relative">
         
         {/* Sidebar للشاشات الكبيرة */}
         <div className="hidden lg:flex w-[340px] bg-[#E9ECEF]/50 dark:bg-[#0D1D2A] border border-[#DEE2E6] dark:border-[#1F2B33] rounded-[32px] flex-shrink-0 h-full backdrop-blur-sm z-10 overflow-hidden">
           <Sidebar />
         </div>

         {/* المجسم التفاعلي */}
         <InteractiveArea activeZone={activeZone} setActiveZone={setActiveZone} />

         {/* Activity Panel للشاشات الكبيرة */}
         <div className="hidden lg:flex flex-shrink-0 h-full overflow-hidden">
           <ActivityPanel />
         </div>

      </div>

      {/* ========================================================= */}
      {/* --- القوائم الجانبية (Drawers) مع Blur قوي وطبقة علوية z-50 --- */}
      {/* ========================================================= */}

      {/* 1. قائمة التحكم والـ Sidebar المنبثقة من اليسار */}
      <AnimatePresence>
        {showSidebarDrawer && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            {/* خلفية معتمة مع Blur حقيقي لكل ما خلفها */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSidebarDrawer(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-md"
            />
            
            {/* جسم القائمة */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-[320px] sm:w-[360px] h-full bg-white dark:bg-[#061826] shadow-2xl flex flex-col border-r border-[#DEE2E6] dark:border-[#1F2B33] z-10"
            >
              <div className="flex justify-between items-center p-4 border-b border-[#DEE2E6] dark:border-[#1F2B33]">
                <h3 className="font-bold text-base text-[#212529] dark:text-white">Smart Controls</h3>
                <button 
                  onClick={() => setShowSidebarDrawer(false)}
                  className="p-2 rounded-full hover:bg-[#E9ECEF] dark:hover:bg-[#13222D] text-[#6C757D] dark:text-slate-300 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <Sidebar />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. قائمة النشاطات والـ Activity Panel المنبثقة من اليمين */}
      <AnimatePresence>
        {showActivityDrawer && (
          <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
            {/* خلفية معتمة مع Blur حقيقي لكل ما خلفها */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowActivityDrawer(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-md"
            />
            
            {/* جسم القائمة */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-[320px] sm:w-[360px] h-full bg-white dark:bg-[#061826] shadow-2xl flex flex-col border-l border-[#DEE2E6] dark:border-[#1F2B33] z-10"
            >
              <div className="flex justify-between items-center p-4 border-b border-[#DEE2E6] dark:border-[#1F2B33]">
                <h3 className="font-bold text-base text-[#212529] dark:text-white">System Activity</h3>
                <button 
                  onClick={() => setShowActivityDrawer(false)}
                  className="p-2 rounded-full hover:bg-[#E9ECEF] dark:hover:bg-[#13222D] text-[#6C757D] dark:text-slate-300 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-2">
                <ActivityPanel />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* تصدير دوال الفتح لإتاحتها في الشريط السفلي عند الحاجة */}
      {/* (سنقوم بتمرير التحكم في فتح الـ Drawers عبر الـ props أو استخدام Custom Event أو وضع الأزرار مباشرة في شريط الـ App) */}
      <div className="hidden" id="drawer-controllers">
        <button id="open-sidebar" onClick={() => setShowSidebarDrawer(true)} />
        <button id="open-activity" onClick={() => setShowActivityDrawer(true)} />
      </div>

    </div>
  );
}

export default DashboardLayout;