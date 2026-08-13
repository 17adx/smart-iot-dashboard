import React from 'react';

function ActivityPanel() {
  return (
    <div className="w-[340px] bg-white dark:bg-[#0D1D2A] rounded-[32px] shadow-sm border border-[#DEE2E6] dark:border-[#1F2B33] flex flex-col p-6 h-full overflow-y-auto no-scrollbar transition-colors">
      
      {/* العنوان برونق أرفع وأكثر أناقة */}
      <div className="mb-6">
        <h2 className="text-xl font-light text-[#6C757D] dark:text-[#324D4E] tracking-tight leading-tight">Smart Home</h2>
        <h2 className="text-2xl font-bold text-[#212529] dark:text-white tracking-tight leading-tight">Security System</h2>
      </div>

      {/* الأعضاء (Members) */}
      <div className="mb-6 pb-6 border-b border-[#DEE2E6] dark:border-[#1F2B33]">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6C757D] dark:text-[#324D4E]">Active Users</h3>
          <span className="text-[11px] font-medium text-blue-600 bg-blue-50 dark:bg-[#13222D] px-2 py-0.5 rounded-full">4 Online</span>
        </div>
        <div className="flex -space-x-2.5 items-center">
          <div className="w-9 h-9 rounded-full bg-purple-100 dark:bg-purple-900/50 border-2 border-white dark:border-[#0D1D2A] flex items-center justify-center text-purple-700 dark:text-purple-300 font-bold text-xs shadow-sm">A</div>
          <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/50 border-2 border-white dark:border-[#0D1D2A] flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold text-xs shadow-sm">Gb</div>
          <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900/50 border-2 border-white dark:border-[#0D1D2A] flex items-center justify-center text-emerald-700 dark:text-emerald-300 font-bold text-xs shadow-sm">M</div>
          <div className="w-9 h-9 rounded-full bg-[#E9ECEF] dark:bg-[#13222D] border-2 border-white dark:border-[#0D1D2A] flex items-center justify-center text-[#495057] dark:text-slate-300 font-semibold text-[11px] shadow-sm">+3</div>
        </div>
      </div>

      {/* النشاطات والسجل الزمني (Log) */}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6C757D] dark:text-[#324D4E]">Audit Log</h3>
          <span className="text-[11px] font-mono text-[#6C757D] dark:text-[#324D4E]">Today</span>
        </div>

        {/* شريط الأيام المصغر */}
        <div className="flex justify-between items-center mb-6 bg-[#F8F9FA] dark:bg-[#13222D] p-2.5 rounded-2xl border border-[#DEE2E6] dark:border-[#1F2B33]">
          {['11\nMon', '12\nTue', '13\nWed', '14\nThu', '15\nFri', '16\nSat', '17\nSun'].map((day, i) => (
            <div key={i} className={`flex flex-col items-center gap-0.5 transition-colors ${i === 3 ? 'text-blue-600 dark:text-blue-400 font-bold scale-105' : 'text-[#6C757D] dark:text-[#324D4E] font-medium'}`}>
              <span className="text-xs">{day.split('\n')[0]}</span>
              <span className="text-[9px] uppercase">{day.split('\n')[1]}</span>
            </div>
          ))}
        </div>

        {/* التايم لاين والأحداث */}
        <div className="flex flex-col gap-4 relative before:absolute before:left-[27px] before:top-3 before:bottom-3 before:w-[1.5px] before:bg-[#DEE2E6] dark:before:bg-[#1F2B33]">
          
          {/* الحدث الأول: الباب الخلفي */}
          <div className="flex gap-4 relative z-10 items-start">
            <div className="text-[11px] font-mono text-[#6C757D] dark:text-[#324D4E] mt-2.5 w-10 text-right leading-tight">
              07:00<span className="block text-[9px]">AM</span>
            </div>
            <div className="flex-1 bg-purple-50/70 dark:bg-purple-950/30 p-3.5 rounded-[20px] border border-purple-100 dark:border-purple-900/40 relative shadow-sm">
              <div className="absolute -left-[21px] top-4 w-2.5 h-2.5 bg-purple-500 rounded-full border-2 border-white dark:border-[#0D1D2A] shadow-sm"></div>
              <div className="flex justify-between items-center mb-1">
                <h4 className="font-semibold text-[#212529] dark:text-white text-xs tracking-tight">Backyard Lock</h4>
                <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 bg-purple-100/50 dark:bg-purple-900/40 px-1.5 py-0.5 rounded">Secured</span>
              </div>
              <p className="text-[11px] text-[#495057] dark:text-slate-400 font-light">Back door was automatically locked.</p>
            </div>
          </div>

          {/* الحدث الثاني: كاميرا المطبخ */}
          <div className="flex gap-4 relative z-10 items-start">
            <div className="text-[11px] font-mono text-[#6C757D] dark:text-[#324D4E] mt-2.5 w-10 text-right leading-tight">
              08:15<span className="block text-[9px]">AM</span>
            </div>
            <div className="flex-1 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 rounded-[20px] border border-emerald-100 dark:border-emerald-900/40 relative shadow-sm">
              <div className="absolute -left-[21px] top-4 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white dark:border-[#0D1D2A] shadow-sm"></div>
              <div className="flex justify-between items-center mb-1">
                <h4 className="font-semibold text-[#212529] dark:text-white text-xs tracking-tight">Kitchen Cam 2</h4>
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-100/50 dark:bg-emerald-900/40 px-1.5 py-0.5 rounded">Motion</span>
              </div>
              <p className="text-[11px] text-[#495057] dark:text-slate-400 font-light">Movement detected, feed active.</p>
            </div>
          </div>

          {/* الحدث الثالث: نظام الري */}
          <div className="flex gap-4 relative z-10 items-start">
            <div className="text-[11px] font-mono text-[#6C757D] dark:text-[#324D4E] mt-2.5 w-10 text-right leading-tight">
              09:30<span className="block text-[9px]">AM</span>
            </div>
            <div className="flex-1 bg-blue-50/70 dark:bg-blue-950/30 p-3.5 rounded-[20px] border border-blue-100 dark:border-blue-900/40 relative shadow-sm">
              <div className="absolute -left-[21px] top-4 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-white dark:border-[#0D1D2A] shadow-sm"></div>
              <div className="flex justify-between items-center mb-1">
                <h4 className="font-semibold text-[#212529] dark:text-white text-xs tracking-tight">Garden Irrigation</h4>
                <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 bg-blue-100/50 dark:bg-blue-900/40 px-1.5 py-0.5 rounded">Watering</span>
              </div>
              <p className="text-[11px] text-[#495057] dark:text-slate-400 font-light">Guava & Lemon plots irrigated.</p>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default ActivityPanel;